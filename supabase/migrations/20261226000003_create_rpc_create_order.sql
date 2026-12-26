-- Migration 003: public.create_order() — the sole customer write path for orders.
--
-- Hardened per the plan:
--   * SECURITY DEFINER + restricted search_path (pg_catalog, public); all
--     permanent-table references are schema-qualified to defeat search-path
--     hijacking; temp tables are explicitly qualified with pg_temp.
--   * EXECUTE granted to `authenticated` only; revoked from PUBLIC and anon.
--   * Validates customer fields (name, phone, optional email + notes trimmed
--     and stored as NULL when empty), JSON shape, per-item quantities;
--     collapses duplicate product ids and enforces the cap on the SUMMED
--     quantity.
--     Quantities are kept numeric through aggregation and cast to int only
--     after the cap is validated.
--   * Server-side price lookup (availability = product exists and is_active).
--   * Collision-resistant order number; retry targets ONLY the order_number
--     unique constraint and re-raises any other unique violation.
--   * Atomic: order + items in one transaction; any failure rolls back.

create or replace function public.create_order(
  p_customer_name text,
  p_customer_phone text,
  p_customer_email text default null,
  p_notes text default null,
  p_items jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_user uuid;
  v_max_qty constant int := 100;
  v_name text;
  v_phone text;
  v_email text;
  v_notes text;
  v_item jsonb;
  v_pid text;
  v_qty_num numeric;
  v_agg record;
  v_prod record;
  v_subtotal numeric(10, 2) := 0;
  v_id uuid;
  v_order_number text;
  v_con text;
  v_attempts int := 0;
begin
  -- 1. Authentication guard.
  v_user := auth.uid();
  if v_user is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;

  -- 2. Customer fields.
  v_name := trim(coalesce(p_customer_name, ''));
  v_phone := trim(coalesce(p_customer_phone, ''));
  if length(v_name) not between 1 and 100 then
    raise exception 'customer_name must be 1-100 characters';
  end if;
  if length(v_phone) not between 7 and 20 then
    raise exception 'customer_phone must be 7-20 characters';
  end if;
  -- Optional email: trimmed; empty becomes NULL; format sanity-checked.
  v_email := trim(coalesce(p_customer_email, ''));
  if length(v_email) > 320 then
    raise exception 'customer_email must be at most 320 characters';
  end if;
  if v_email <> '' and position('@' in v_email) not between 2 and length(v_email) - 1 then
    raise exception 'customer_email must be a valid address';
  end if;
  -- Optional notes: trimmed; empty becomes NULL.
  v_notes := trim(coalesce(p_notes, ''));
  if length(v_notes) > 2000 then
    raise exception 'notes must be at most 2000 characters';
  end if;

  -- 3. JSON structure: non-empty array of {product_id, quantity}.
  if p_items is null
     or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) = 0
  then
    raise exception 'p_items must be a non-empty JSON array';
  end if;

  -- 4. Per-element validation + raw accumulation. Quantities are kept NUMERIC;
  --    the integer cast is deferred until after the aggregate cap is validated.
  drop table if exists pg_temp.tmp_create_order_raw;

  create temporary table tmp_create_order_raw (
    product_id text,
    qty numeric
  ) on commit drop;

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    v_pid := v_item->>'product_id';
    if v_pid is null or length(v_pid) = 0 then
      raise exception 'Each item requires a non-empty product_id';
    end if;

    if jsonb_typeof(v_item->'quantity') is distinct from 'number' then
      raise exception 'quantity must be a number for %', v_pid;
    end if;

    v_qty_num := (v_item->'quantity')::numeric;
    -- must be a positive whole number (value stays numeric here).
    if v_qty_num < 1 or v_qty_num <> round(v_qty_num) then
      raise exception 'quantity must be a positive whole number for %', v_pid;
    end if;

    insert into pg_temp.tmp_create_order_raw (product_id, qty)
    values (v_pid, v_qty_num);
  end loop;

  -- 5. Collapse duplicates; enforce the cap on the SUMMED (numeric) quantity.
  for v_agg in
    select product_id, sum(qty) as total_qty
    from pg_temp.tmp_create_order_raw
    group by product_id
    having sum(qty) > v_max_qty
  loop
    raise exception 'Quantity % for product % exceeds maximum %',
      v_agg.total_qty, v_agg.product_id, v_max_qty;
  end loop;

  -- 6. Availability + server-side pricing (existence + is_active only, no stock).
  drop table if exists pg_temp.tmp_create_order_lines;
  create temporary table tmp_create_order_lines (
    product_id text,
    product_name text,
    product_image text,
    unit_price numeric(10, 2),
    quantity int,
    line_subtotal numeric(10, 2)
  ) on commit drop;

  for v_agg in
    select product_id, sum(qty) as total_qty
    from pg_temp.tmp_create_order_raw
    group by product_id
  loop
    select p.name as name,
           p.price as price,
           p.images -> 0 ->> 'src' as hero
      into v_prod
    from public.products p
    where p.id = v_agg.product_id
      and p.is_active = true
    limit 1;

    if v_prod.name is null then
      raise exception 'Product % is not available', v_agg.product_id;
    end if;

    -- total_qty was already validated to be <= v_max_qty in step 5, so the
    -- integer cast here is safe. NULL-safe hero: product with no first image -> NULL.
    insert into pg_temp.tmp_create_order_lines
    values (
      v_agg.product_id,
      v_prod.name,
      v_prod.hero,
      v_prod.price,
      v_agg.total_qty::int,
      v_prod.price * v_agg.total_qty
    );

    v_subtotal := v_subtotal + (v_prod.price * v_agg.total_qty);
  end loop;

  -- 7. Insert the order with a collision-resistant number; retry ONLY on the
  --    order_number unique constraint, re-raising any other unique violation.
  loop
    v_order_number := 'ORD-'
      || to_char(now(), 'YYYYMMDD')
      || '-'
      || upper(substr(md5(gen_random_uuid()::text || now()::text), 1, 8));

    begin
      insert into public.orders
        (user_id, order_number, customer_name, customer_phone, customer_email, notes, subtotal, total, status)
      values
        (v_user, v_order_number, v_name, v_phone, nullif(v_email, ''), nullif(v_notes, ''), v_subtotal, v_subtotal, 'pending')
      returning id into v_id;
      exit;
    exception when unique_violation then
      get stacked diagnostics v_con = constraint_name;

      if v_con is distinct from 'orders_order_number_key' then
        raise;
      end if;
      v_attempts := v_attempts + 1;
      if v_attempts > 4 then
        raise exception 'Could not allocate a unique order number';
      end if;
      -- order_number collision: loop continues and regenerates.
    end;
  end loop;

  -- 8. Insert the item lines atomically with the order.
  insert into public.order_items
    (order_id, product_id, product_name, product_image, unit_price, quantity, subtotal)
  select v_id, product_id, product_name, product_image, unit_price, quantity, line_subtotal
  from pg_temp.tmp_create_order_lines;

  -- Cleanup: both temp tables are declared `on commit drop`, so they are removed
  -- automatically on commit/abort; no explicit drop is required.

  return jsonb_build_object(
    'id', v_id,
    'order_number', v_order_number,
    'status', 'pending',
    'total', v_subtotal
  );
end;
$$;

-- Execution: customer-facing RPC granted to authenticated only.
-- (service_role intentionally not granted; it is not needed for customer checkout.)
revoke execute on function public.create_order(text, text, text, text, jsonb) from public;
revoke execute on function public.create_order(text, text, text, text, jsonb) from anon;
grant execute on function public.create_order(text, text, text, text, jsonb) to authenticated;
