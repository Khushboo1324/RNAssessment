begin;

create table public.category (
  id bigint generated always as identity primary key,
  name text not null unique,
  image text not null check (image like 'https://%'),
  created_at timestamptz not null default now()
);

create table public.products (
  id bigint generated always as identity primary key,
  category_id bigint not null references public.category(id) on delete restrict,
  name text not null,
  image text not null check (image like 'https://%'),
  quantity text not null,
  price numeric(10, 2) not null check (price >= 0),
  unique (category_id, name)
);

alter table public.category enable row level security;
alter table public.products enable row level security;
revoke all privileges on public.category, public.products from public, anon, authenticated;

commit;
