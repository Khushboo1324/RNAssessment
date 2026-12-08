begin;

insert into public.category (name, image) values
  ('Lecture Stationery', 'https://placehold.co/480x320/EAE4FA/33236B/png?text=Stationery'),
  ('Library Study Gear', 'https://placehold.co/480x320/EAE4FA/33236B/png?text=Study+Gear'),
  ('Hostel Essentials', 'https://placehold.co/480x320/EAE4FA/33236B/png?text=Hostel'),
  ('Between-Class Snacks', 'https://placehold.co/480x320/EAE4FA/33236B/png?text=Snacks'),
  ('Bottles and Mugs', 'https://placehold.co/480x320/EAE4FA/33236B/png?text=Bottles')
on conflict (name) do nothing;

insert into public.products (category_id, name, quantity, price, image)
select category.id, seed.name, seed.quantity, seed.price,
  'https://placehold.co/480x320/EAE4FA/33236B/png?text=' || replace(seed.name, ' ', '+')
from (values
  ('Lecture Stationery', 'Grid Notebook', '120 pages', 65.00),
  ('Lecture Stationery', 'Blue Gel Pens', 'pack of 3', 45.00),
  ('Lecture Stationery', 'Pastel Highlighters', 'pack of 4', 99.00),
  ('Library Study Gear', 'Revision Flashcards', '50 cards', 75.00),
  ('Library Study Gear', 'Clip-on Reading Light', '1 light', 199.00),
  ('Library Study Gear', 'Reusable Page Flags', '80 flags', 49.00),
  ('Hostel Essentials', 'Laundry Mesh Bag', '1 bag', 129.00),
  ('Hostel Essentials', 'Foldable Hangers', 'pack of 3', 155.00),
  ('Hostel Essentials', 'Desk Cable Clips', 'pack of 5', 89.00),
  ('Between-Class Snacks', 'Roasted Chana', '100 g', 35.00),
  ('Between-Class Snacks', 'Banana Chips', '80 g', 55.00),
  ('Between-Class Snacks', 'Peanut Chikki', 'pack of 4', 40.00),
  ('Bottles and Mugs', 'Steel Water Bottle', '750 ml', 349.00),
  ('Bottles and Mugs', 'Travel Mug', '350 ml', 229.00),
  ('Bottles and Mugs', 'Flask Brush', '1 brush', 79.00)
) as seed(category_name, name, quantity, price)
join public.category on category.name = seed.category_name
on conflict (category_id, name) do nothing;

commit;
