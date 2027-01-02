-- Contact email typed in the form. `email` stays the verified account email.
alter table public.bulk_requests
  add column contact_email text check (char_length(contact_email) <= 254);

create or replace function public.create_bulk_request(p_customer jsonb, p_items jsonb)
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

  insert into public.bulk_requests (user_id, full_name, phone, email, contact_email, organization, notes)
  values (
    v_user_id,
    trim(p_customer ->> 'fullName'),
    p_customer ->> 'phone',
    v_email,
    nullif(lower(trim(p_customer ->> 'email')), ''),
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
