-- Migration 001: products table, RLS, table-level grants, updated_at trigger
--
-- Availability model: a product is available to order iff is_active = true.
-- There is intentionally NO stock/quantity column (the source Product type has none).

create table if not exists public.products (
  id text primary key,
  name text not null,
  description text not null,
  price numeric(10, 2) not null check (price >= 0),
  badge text not null default '',
  category text not null,
  brand text not null,
  "type" text not null,
  art text not null,
  subcategory text null,
  pack_type text null,
  images jsonb not null default '[]'::jsonb,
  pack_label text null,
  tagline text null,
  long_description text null,
  details jsonb not null default '[]'::jsonb,
  seo jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category on public.products (category);
create index if not exists idx_products_brand on public.products (brand);
create index if not exists idx_products_is_active on public.products (is_active);

-- RLS: public read of active products only (anon + authenticated).
alter table public.products enable row level security;

create policy "products_select_active"
  on public.products
  for select
  to anon, authenticated
  using (is_active = true);

-- Table-level grants: customers get read-only; they hold no write privilege.
-- (RLS already denies writes; this makes the deny explicit and testable.)
revoke insert, update, delete on public.products from anon, authenticated;
grant select on public.products to anon, authenticated;

-- shared updated_at trigger function (defined here; used by 001 and 002)
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger trg_products_set_updated_at
  before update on public.products
  for each row
  execute function public.set_updated_at();
