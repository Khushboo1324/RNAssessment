select grantee, table_name, privilege_type
from information_schema.role_table_grants
where table_schema = 'public' and table_name in ('category', 'products')
  and grantee in ('anon', 'authenticated')
order by grantee, table_name, privilege_type;

select tablename, policyname, roles, cmd, qual
from pg_policies
where schemaname = 'public' and tablename in ('category', 'products')
order by tablename;

select relname, relrowsecurity
from pg_class
where oid in ('public.category'::regclass, 'public.products'::regclass);
