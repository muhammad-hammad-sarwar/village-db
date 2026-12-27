-- Run after the product seed. The sizes "20 oz" were exported as "2E+1 oz".
update public.products
set id = replace(id, '-2e-1-oz', '-20-oz'),
    description = replace(description, '2E+1 oz', '20 oz'),
    details = replace(details::text, '2E+1 oz', '20 oz')::jsonb
where id like '%-2e-1-oz';
