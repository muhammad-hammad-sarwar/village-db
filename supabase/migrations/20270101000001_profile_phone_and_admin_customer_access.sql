begin;

revoke update on public.profiles from authenticated;
grant update (full_name, phone) on public.profiles to authenticated;

create or replace function public.enforce_product_request_insert()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  new.user_id := auth.uid();
  if new.user_id is null then
    raise exception 'Authenticated user required' using errcode = '42501';
  end if;

  new.customer_email := auth.jwt() ->> 'email';
  new.customer_phone := coalesce(
    (select p.phone from public.profiles p where p.id = new.user_id),
    auth.jwt() ->> 'phone'
  );

  if new.customer_email is null then
    raise exception 'Account has no email claim; request cannot be recorded';
  end if;

  new.status := 'submitted';
  new.staff_notes := null;
  new.catalog_product_id := null;
  return new;
end;
$$;

drop policy if exists orders_select_staff on public.orders;
create policy orders_select_staff on public.orders
  for select to authenticated
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '')
      in ('staff', 'admin', 'owner')
  );

drop policy if exists order_items_select_staff on public.order_items;
create policy order_items_select_staff on public.order_items
  for select to authenticated
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '')
      in ('staff', 'admin', 'owner')
  );

drop policy if exists order_substitutions_select_staff
  on public.order_substitutions;
create policy order_substitutions_select_staff
  on public.order_substitutions
  for select to authenticated
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '')
      in ('staff', 'admin', 'owner')
  );

commit;
