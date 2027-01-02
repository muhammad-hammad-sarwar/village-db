-- Bulk order requests. Pickup only.
-- Writes go only through create_bulk_request(); staff update status and notes.

create table public.bulk_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  full_name text not null check (char_length(trim(full_name)) between 1 and 120),
  phone text not null check (phone ~ '^\+[1-9][0-9]{9,14}$'),
  email text not null,
  organization text check (char_length(organization) <= 120),
  notes text check (char_length(notes) <= 2000),
  status text not null default 'new'
    check (status in ('new','contacted','quoted','confirmed','fulfilled','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.bulk_request_items (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.bulk_requests (id) on delete cascade,
  position int not null check (position between 1 and 50),
  product_name text not null check (char_length(trim(product_name)) between 1 and 120),
  category text not null check (char_length(trim(category)) between 1 and 60),
  quantity int not null check (quantity between 1 and 100000),
  unit text not null check (char_length(trim(unit)) between 1 and 30),
  unique (request_id, position)
);

create table public.bulk_request_staff_notes (
  request_id uuid primary key references public.bulk_requests (id) on delete cascade,
  notes text check (char_length(notes) <= 2000),
  updated_at timestamptz not null default now()
);

create index idx_bulk_requests_user_created
  on public.bulk_requests (user_id, created_at desc);

create trigger trg_bulk_requests_updated_at
  before update on public.bulk_requests
  for each row execute function public.set_updated_at();
create trigger trg_bulk_notes_updated_at
  before update on public.bulk_request_staff_notes
  for each row execute function public.set_updated_at();

alter table public.bulk_requests enable row level security;
alter table public.bulk_request_items enable row level security;
alter table public.bulk_request_staff_notes enable row level security;

create policy bulk_requests_select on public.bulk_requests
  for select to authenticated
  using (auth.uid() = user_id or public.is_staff_role());
create policy bulk_requests_update_staff on public.bulk_requests
  for update to authenticated
  using (public.is_staff_role()) with check (public.is_staff_role());
create policy bulk_items_select on public.bulk_request_items
  for select to authenticated
  using (exists (select 1 from public.bulk_requests r where r.id = request_id));
create policy bulk_notes_staff on public.bulk_request_staff_notes
  for all to authenticated
  using (public.is_staff_role()) with check (public.is_staff_role());

revoke all on public.bulk_requests, public.bulk_request_items,
  public.bulk_request_staff_notes from public, anon, authenticated;
grant select on public.bulk_requests, public.bulk_request_items to authenticated;
grant update (status) on public.bulk_requests to authenticated;
grant select, insert, update on public.bulk_request_staff_notes to authenticated;

create function public.create_bulk_request(p_customer jsonb, p_items jsonb)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_user_id uuid := auth.uid();
  v_email text;
  v_id uuid;
begin
  if v_user_id is null then
    raise exception 'Sign in required' using errcode = '42501';
  end if;

  select email into v_email from auth.users
  where id = v_user_id and email_confirmed_at is not null;
  if v_email is null then
    raise exception 'Confirm your email first' using errcode = 'PT403';
  end if;

  if coalesce(jsonb_typeof(p_items), '') <> 'array'
     or jsonb_array_length(p_items) not between 1 and 50 then
    raise exception 'Add between 1 and 50 products' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtext('bulk_request:' || v_user_id::text));

  if (select count(*) from public.bulk_requests
      where user_id = v_user_id
        and created_at > now() - interval '24 hours') >= 3 then
    raise exception 'Bulk request limit reached' using errcode = 'PT429';
  end if;

  insert into public.bulk_requests (user_id, full_name, phone, email, organization, notes)
  values (
    v_user_id,
    trim(p_customer ->> 'fullName'),
    p_customer ->> 'phone',
    v_email,
    nullif(trim(p_customer ->> 'organization'), ''),
    nullif(trim(p_customer ->> 'notes'), '')
  )
  returning id into v_id;

  insert into public.bulk_request_items
    (request_id, position, product_name, category, quantity, unit)
  select v_id, t.n, trim(t.item ->> 'name'), trim(t.item ->> 'category'),
         (t.item ->> 'quantity')::int, trim(t.item ->> 'unit')
  from jsonb_array_elements(p_items) with ordinality as t(item, n);

  return v_id;
end;
$$;

revoke all on function public.create_bulk_request(jsonb, jsonb) from public, anon;
grant execute on function public.create_bulk_request(jsonb, jsonb) to authenticated;
