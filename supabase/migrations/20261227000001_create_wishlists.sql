-- Migration 004: wishlists — per-customer saved products.
--
-- Conventions followed (see migration 001):
--   * products.id is TEXT (slugs), so product_id is a text FK.
--   * user_id defaults to auth.uid(); the client never supplies it.
--   * Grants are column-narrow: insert on product_id only. RLS scopes every
--     row to its owner; there is no UPDATE policy (default-deny) and no
--     anon access. Deleted products cascade away (ON DELETE CASCADE).

create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  product_id text not null references public.products (id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint wishlists_user_product_key unique (user_id, product_id)
);

create index if not exists idx_wishlists_user_id on public.wishlists (user_id);
create index if not exists idx_wishlists_product_id on public.wishlists (product_id);

-- RLS: authenticated customers see/touch only their own rows.
alter table public.wishlists enable row level security;

create policy wishlists_select_own
  on public.wishlists
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy wishlists_insert_own
  on public.wishlists
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy wishlists_delete_own
  on public.wishlists
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- Staff read access so aggregate analytics (e.g. the product_wishlist_saves
-- view in migration 005, SECURITY INVOKER) can see demand across customers.
-- The check is inlined here (self-contained): the shared public.is_staff_role()
-- helper ships in migration 005. The view itself exposes only per-product
-- save counts (no user identity), so this does not leak a customer's list.
create policy wishlists_select_staff
  on public.wishlists
  for select
  to authenticated
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '')
      in ('staff', 'admin', 'owner')
  );

-- No UPDATE policy: modifications of existing entries are not supported.

-- ---------------------------------------------------------------------------
-- Grants: explicit, column-narrow.
-- ---------------------------------------------------------------------------

-- Remove all privileges from anonymous and public roles.
revoke all on public.wishlists from anon, public;

-- Reset authenticated privileges before granting the minimum required.
revoke all on public.wishlists from authenticated;

-- Customers can read only their own rows through RLS.
grant select on public.wishlists to authenticated;

-- Customers can insert only product_id.
-- user_id is supplied by its auth.uid() default.
grant insert (product_id) on public.wishlists to authenticated;

-- Customers can remove their own wishlist entries through RLS.
grant delete on public.wishlists to authenticated;
-- No UPDATE permission or UPDATE policy exists.