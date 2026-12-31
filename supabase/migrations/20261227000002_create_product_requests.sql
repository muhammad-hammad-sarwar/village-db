-- Migration 005: product_requests — customer requests for products that are
-- not in the catalogue, managed by staff.
--
-- Security model (three layers):
--   1. Column-level grants decide which columns each actor may write:
--        * customers: INSERT on (product_name, description, customer_email,
--          customer_phone) only
--        * staff: UPDATE on (status, staff_notes, catalog_product_id) only
--      No table-level INSERT/UPDATE, no DELETE anywhere.
--   2. A SECURITY DEFINER BEFORE INSERT trigger rewrites identity and
--      admin fields from trusted sources, so even the four client-writable
--      columns cannot carry forged values (hardened like create_order:
--      postgres-owned, restricted search_path, schema-qualified refs).
--   3. RLS policies scope rows: customers read their own; staff (trusted
--      app_metadata.role claim, embedded in the signed JWT — user_metadata
--      is NOT) read all and perform the three admin updates.

create table if not exists public.product_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  product_name text not null check (char_length(trim(product_name)) between 1 and 120),
  description text not null check (char_length(trim(description)) between 1 and 2000),
  customer_email text not null,
  customer_phone text,
  status text not null default 'submitted'
    check (status in ('submitted', 'under_review', 'added_to_catalog', 'not_planned')),
  staff_notes text,
  catalog_product_id text references public.products (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_product_requests_user_created
  on public.product_requests (user_id, created_at desc);
create index if not exists idx_product_requests_status
  on public.product_requests (status);
create index if not exists idx_product_requests_catalog
  on public.product_requests (catalog_product_id);

-- Trusted admin check: app_metadata is app-managed and embedded in the JWT;
-- user_metadata is user-editable and deliberately NOT used.
create or replace function public.is_staff_role()
returns boolean
language sql
stable
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '')
         in ('staff', 'admin', 'owner');
$$;

-- The database, not the client, supplies identity and admin fields.
-- SECURITY DEFINER (postgres-owned, restricted search_path) so the trigger
-- can write columns the caller has no privilege on.
create or replace function public.enforce_product_request_insert()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_email text;
  v_phone text;
begin
  new.user_id := auth.uid();
  if new.user_id is null then
    raise exception 'Authenticated user required' using errcode = '42501';
  end if;

  -- Contact snapshots must match the account's trusted claims, not client input.
  v_email := auth.jwt() ->> 'email';
  if v_email is null then
    raise exception 'Account has no email claim; request cannot be recorded';
  end if;
  new.customer_email := v_email;
  new.customer_phone := auth.jwt() ->> 'phone';

  -- Admin-controlled fields are initialized server-side.
  new.status := 'submitted';
  new.staff_notes := null;
  new.catalog_product_id := null;
  return new;
end;
$$;

create trigger trg_product_requests_enforce_insert
  before insert on public.product_requests
  for each row
  execute function public.enforce_product_request_insert();

-- Dedicated SECURITY DEFINER updated_at trigger: staff hold UPDATE grants on
-- only (status, staff_notes, catalog_product_id), so an invoker-context
-- trigger could not write updated_at. The shared public.set_updated_at()
-- from migration 001 is intentionally left untouched.
create or replace function public.set_product_requests_updated_at()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger trg_product_requests_set_updated_at
  before update on public.product_requests
  for each row
  execute function public.set_product_requests_updated_at();

alter table public.product_requests enable row level security;

create policy product_requests_insert_authenticated
  on public.product_requests
  for insert
  to authenticated
  with check (auth.uid() is not null);

create policy product_requests_select_own
  on public.product_requests
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy product_requests_select_staff
  on public.product_requests
  for select
  to authenticated
  using (public.is_staff_role());

create policy product_requests_update_staff
  on public.product_requests
  for update
  to authenticated
  using (public.is_staff_role())
  with check (public.is_staff_role());

-- No DELETE policy for any role.

-- ---------------------------------------------------------------------------
-- Grants: column-level. No table-level INSERT/UPDATE for authenticated.
-- ---------------------------------------------------------------------------
revoke all on public.product_requests from anon, public;
revoke insert, update, delete on public.product_requests from authenticated;

-- Customers + staff (all `authenticated`) may read; row scoping is by RLS.
grant select on public.product_requests to authenticated;

-- Customers may write ONLY these four columns; user_id/status/staff_notes/
-- catalog_product_id are not writable by them, and the insert trigger
-- re-asserts trusted values regardless.
grant insert (product_name, description, customer_email, customer_phone)
  on public.product_requests to authenticated;

-- Admin-controlled fields; the UPDATE policy above confines this to staff.
grant update (status, staff_notes, catalog_product_id)
  on public.product_requests to authenticated;

-- ---------------------------------------------------------------------------
-- Aggregate views. SECURITY INVOKER so base-table RLS still applies as the
-- querying role — no RLS bypass: staff see DB-wide aggregates, a customer's
-- query yields only aggregates over their own rows. The wishlist view
-- exposes aggregate counts only (no user_id, no PII) and is joined against
-- products, whose RLS (products_select_active) restricts it to active
-- products.
-- ---------------------------------------------------------------------------
create view public.product_request_stats
with (security_invoker = true)
as
select
  count(*)::bigint as total,
  count(*) filter (where status = 'submitted')::bigint as submitted,
  count(*) filter (where status = 'under_review')::bigint as under_review,
  count(*) filter (where status = 'added_to_catalog')::bigint as added_to_catalog,
  count(*) filter (where status = 'not_planned')::bigint as not_planned
from public.product_requests;

create view public.product_wishlist_saves
with (security_invoker = true)
as
select p.id as product_id,
       p.name as product,
       p.category,
       count(*)::int as saves
from public.wishlists w
join public.products p on p.id = w.product_id
group by p.id, p.name, p.category;

grant select on public.product_request_stats to authenticated;
grant select on public.product_wishlist_saves to authenticated;
