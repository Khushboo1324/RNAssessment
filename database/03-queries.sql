select * from public.category order by name;
select * from public.products order by name;

select * from public.products
where category_id = (select id from public.category where name = 'Lecture Stationery')
order by name;

select * from public.products where name ilike '%note%' order by name;
select * from public.products where price < 100 order by price, id;

select p.name as product, c.name as category
from public.products p join public.category c on c.id = p.category_id
order by c.name, p.name;

select c.name, count(p.id) as product_count
from public.category c left join public.products p on c.id = p.category_id
group by c.id, c.name order by c.name;

update public.products
set image = 'https://placehold.co/480x320/EAE4FA/33236B/png?text=Grid+Notebook+120'
where name = 'Grid Notebook'
  and category_id = (select id from public.category where name = 'Lecture Stationery')
returning id, name, image;
