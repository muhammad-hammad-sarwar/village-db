-- Migration 002: orders + order_items, RLS, table-level grants, updated_at trigger
--
-- Customer access is SELECT-only on their own rows:
--   * RLS policies grant SELECT scoped to the owning user, and NO write policies exist.
--   * Table-level grants additionally revoke INSERT/UPDATE/DELETE so attempts produce
--     real permission errors (42501) rather than silent zero-row writes.
-- All customer order creation happens exclusively through public.create_order() (003),
-- which is SECURITY DEFINER and runs as the table owner, bypassing RLS.

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid null
    references auth.users (id) on delete set null,
  order_number text not null unique,
  customer_name text not null,
  customer_phone text not null,
  customer_email text null check (char_length(customer_email) <= 320),
  notes text null check (char_length(notes) <= 2000),
  subtotal numeric(10, 2) not null check (subtotal >= 0),
  total numeric(10, 2) not null check (total >= 0),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'ready_for_pickup', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null
    references public.orders (id) on delete cascade,
  product_id text null
    references public.products (id) on delete set null,
  product_name text not null,
  product_image text null,
  unit_price numeric(10, 2) not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0),
  subtotal numeric(10, 2) not null check (subtotal >= 0),
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_user_id on public.orders (user_id);
create index if not exists idx_orders_status on public.orders (status);
create index if not exists idx_order_items_order_id on public.order_items (order_id);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "orders_select_own"
  on public.orders
  for select
  to authenticated
  using (user_id = auth.uid());

create policy "order_items_select_own"
  on public.order_items
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.orders o
      where o.id = order_items.order_id
        and o.user_id = auth.uid()
    )
  );

-- Table-level grants: SELECT only for the owning customer; anon gets nothing on these.
-- service_role keeps its default privileges for admin/server use.
revoke insert, update, delete on public.orders from anon, authenticated;
revoke insert, update, delete on public.order_items from anon, authenticated;
grant select on public.orders, public.order_items to authenticated;

create trigger trg_orders_set_updated_at
  before update on public.orders
  for each row
  execute function public.set_updated_at();
