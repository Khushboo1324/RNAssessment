begin;

grant usage on schema public to anon, authenticated;
revoke all privileges on public.category, public.products from public, anon, authenticated;
grant select on public.category, public.products to anon, authenticated;

create policy catalogue_category_read on public.category
  for select to anon, authenticated using (true);

create policy catalogue_product_read on public.products
  for select to anon, authenticated using (true);

commit;
