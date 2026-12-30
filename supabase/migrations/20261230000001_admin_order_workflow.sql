-- Migration 005: staff order workflow (no messaging).
-- Roles: app_metadata.role in ('staff', 'admin'). Safe to re-run.
begin;

-- Order statuses
alter table public.orders drop constraint if exists orders_status_check;
alter table public.orders
  add constraint orders_status_check check (status in (
    'pending', 'confirmed', 'under_review', 'awaiting_response',
    'available', 'preparing', 'ready_for_pickup', 'completed', 'cancelled'
  ));

alter table public.order_items
  add column if not exists available boolean not null default true;

-- One substitution proposal per order item
create table if not exists public.order_substitutions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  order_item_id uuid not null unique
    references public.order_items (id) on delete cascade,
  replacement_product_id text not null
    check (char_length(replacement_product_id) between 1 and 200),
  replacement_name text not null
    check (char_length(replacement_name) between 1 and 200),
  unit_price numeric(10, 2) not null check (unit_price >= 0),
  response text not null default 'pending'
    check (response in ('pending', 'accepted', 'rejected', 'deferred')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_order_substitutions_order_id
  on public.order_substitutions (order_id);

-- Read access
alter table public.order_substitutions enable row level security;

drop policy if exists orders_select_staff on public.orders;
create policy orders_select_staff on public.orders
  for select to authenticated
  using (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') in ('staff', 'admin'));

drop policy if exists order_items_select_staff on public.order_items;
create policy order_items_select_staff on public.order_items
  for select to authenticated
  using (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') in ('staff', 'admin'));

drop policy if exists order_substitutions_select_staff on public.order_substitutions;
create policy order_substitutions_select_staff on public.order_substitutions
  for select to authenticated
  using (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') in ('staff', 'admin'));

drop policy if exists order_substitutions_select_own on public.order_substitutions;
create policy order_substitutions_select_own on public.order_substitutions
  for select to authenticated
  using (exists (
    select 1 from public.orders o
    where o.id = order_substitutions.order_id and o.user_id = auth.uid()
  ));

revoke insert, update, delete on public.order_substitutions from anon, authenticated;
grant select on public.order_substitutions to authenticated;

-- Internal: lock an open order and return its id
create or replace function public.lock_open_order(p_order_number text)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_oid uuid;
  v_status text;
begin
  select id, status into v_oid, v_status
    from public.orders where order_number = p_order_number
     for update;
  if not found then
    raise exception 'Order not found: %', p_order_number;
  end if;
  if v_status in ('completed', 'cancelled') then
    raise exception 'Order is % and cannot be changed', v_status;
  end if;
  return v_oid;
end;
$$;

-- Internal: total counts available items only; unstick answered orders
create or replace function public.refresh_order(p_oid uuid)
returns void
language sql
security definer
set search_path = pg_catalog, public
as $$
  update public.orders o
     set subtotal = s.total,
         total = s.total,
         status = case
           when o.status = 'awaiting_response' and not exists (
             select 1 from public.order_substitutions
             where order_id = p_oid and response = 'pending'
           ) then 'under_review'
           else o.status
         end
    from (
      select coalesce(sum(subtotal) filter (where available), 0) as total
      from public.order_items where order_id = p_oid
    ) s
   where o.id = p_oid;
$$;

revoke execute on function public.lock_open_order(text) from public, anon, authenticated;
revoke execute on function public.refresh_order(uuid) from public, anon, authenticated;

-- Staff: set status
create or replace function public.admin_set_order_status(p_order_number text, p_status text)
returns text
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') not in ('staff', 'admin') then
    raise exception 'Staff role required' using errcode = '42501';
  end if;
  if p_status is null or p_status not in ('pending', 'under_review', 'awaiting_response',
      'preparing', 'ready_for_pickup', 'completed', 'cancelled') then
    raise exception 'Unknown status: %', p_status;
  end if;

  update public.orders set status = p_status where order_number = p_order_number;
  if not found then
    raise exception 'Order not found: %', p_order_number;
  end if;
  return p_status;
end;
$$;

-- Staff: flag an item unavailable
create or replace function public.admin_mark_item_unavailable(p_order_number text, p_order_item uuid)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_oid uuid;
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') not in ('staff', 'admin') then
    raise exception 'Staff role required' using errcode = '42501';
  end if;
  v_oid := public.lock_open_order(p_order_number);

  update public.order_items set available = false
   where id = p_order_item and order_id = v_oid;
  if not found then
    raise exception 'Order item not found';
  end if;

  update public.orders set status = 'under_review'
   where id = v_oid and status = 'pending';
  perform public.refresh_order(v_oid);
end;
$$;

-- Staff: remove an item
create or replace function public.admin_remove_order_item(p_order_number text, p_order_item uuid)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_oid uuid;
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') not in ('staff', 'admin') then
    raise exception 'Staff role required' using errcode = '42501';
  end if;
  v_oid := public.lock_open_order(p_order_number);

  delete from public.order_items where id = p_order_item and order_id = v_oid;
  if not found then
    raise exception 'Order item not found';
  end if;
  if not exists (select 1 from public.order_items where order_id = v_oid) then
    raise exception 'Cannot remove the last item; cancel the order instead';
  end if;
  perform public.refresh_order(v_oid);
end;
$$;

-- Staff: propose a substitute
drop function if exists public.admin_propose_substitution(text, uuid, text, text);

create or replace function public.admin_propose_substitution(
  p_order_number text,
  p_order_item uuid,
  p_replacement_product_id text
)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_oid uuid;
  v_prod record;
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') not in ('staff', 'admin') then
    raise exception 'Staff role required' using errcode = '42501';
  end if;
  v_oid := public.lock_open_order(p_order_number);

  update public.order_items set available = false
   where id = p_order_item and order_id = v_oid;
  if not found then
    raise exception 'Order item not found';
  end if;

  select name, price into v_prod
    from public.products
   where id = p_replacement_product_id and is_active;
  if not found then
    raise exception 'Replacement product % is not available', p_replacement_product_id;
  end if;

  insert into public.order_substitutions
    (order_id, order_item_id, replacement_product_id, replacement_name, unit_price)
  values
    (v_oid, p_order_item, p_replacement_product_id, v_prod.name, v_prod.price)
  on conflict (order_item_id) do update
    set replacement_product_id = excluded.replacement_product_id,
        replacement_name = excluded.replacement_name,
        unit_price = excluded.unit_price,
        response = 'pending',
        updated_at = now();

  update public.orders set status = 'awaiting_response' where id = v_oid;
  perform public.refresh_order(v_oid);
end;
$$;

-- Customer (or staff): answer a proposal
create or replace function public.respond_order_substitution(
  p_order_number text,
  p_order_item uuid,
  p_response text
)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_oid uuid;
  v_sub record;
  v_prod record;
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') not in ('staff', 'admin')
     and not exists (
       select 1 from public.orders
       where order_number = p_order_number and user_id = auth.uid()
     )
  then
    raise exception 'Not authorized for this order' using errcode = '42501';
  end if;
  if p_response is null or p_response not in ('accepted', 'rejected', 'deferred') then
    raise exception 'Unknown response: %', p_response;
  end if;
  v_oid := public.lock_open_order(p_order_number);

  -- The item must belong to this order
  select * into v_sub from public.order_substitutions
   where order_item_id = p_order_item and order_id = v_oid;
  if not found then
    raise exception 'No substitution proposal found for this item';
  end if;
  if v_sub.response <> 'pending' then
    raise exception 'This proposal already has a response (%)', v_sub.response;
  end if;

  update public.order_substitutions
     set response = p_response, updated_at = now()
   where id = v_sub.id;

  if p_response = 'accepted' then
    select images -> 0 ->> 'src' as hero into v_prod
      from public.products
     where id = v_sub.replacement_product_id and is_active;
    if not found then
      raise exception 'Replacement product is no longer available';
    end if;

    -- Charge the price the customer was offered
    update public.order_items
       set product_id = v_sub.replacement_product_id,
           product_name = v_sub.replacement_name,
           product_image = v_prod.hero,
           unit_price = v_sub.unit_price,
           subtotal = v_sub.unit_price * quantity,
           available = true
     where id = p_order_item;
  end if;

  perform public.refresh_order(v_oid);
end;
$$;

revoke execute on function public.admin_set_order_status(text, text) from public, anon;
revoke execute on function public.admin_mark_item_unavailable(text, uuid) from public, anon;
revoke execute on function public.admin_remove_order_item(text, uuid) from public, anon;
revoke execute on function public.admin_propose_substitution(text, uuid, text) from public, anon;
revoke execute on function public.respond_order_substitution(text, uuid, text) from public, anon;

grant execute on function public.admin_set_order_status(text, text) to authenticated;
grant execute on function public.admin_mark_item_unavailable(text, uuid) to authenticated;
grant execute on function public.admin_remove_order_item(text, uuid) to authenticated;
grant execute on function public.admin_propose_substitution(text, uuid, text) to authenticated;
grant execute on function public.respond_order_substitution(text, uuid, text) to authenticated;

commit;