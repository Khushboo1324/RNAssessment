export type Product = { id: string; categoryId: string; name: string; image: string; quantity: string; price: number };

export const products: Product[] = [
  { id: "1", categoryId: "1", name: "Grid Notebook", quantity: "120 pages", price: 65.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Grid+Notebook" },
  { id: "2", categoryId: "1", name: "Blue Gel Pens", quantity: "pack of 3", price: 45.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Blue+Gel+Pens" },
  { id: "3", categoryId: "1", name: "Pastel Highlighters", quantity: "pack of 4", price: 99.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Pastel+Highlighters" },
  { id: "4", categoryId: "2", name: "Revision Flashcards", quantity: "50 cards", price: 75.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Revision+Flashcards" },
  { id: "5", categoryId: "2", name: "Clip-on Reading Light", quantity: "1 light", price: 199.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Clip-on+Reading+Light" },
  { id: "6", categoryId: "2", name: "Reusable Page Flags", quantity: "80 flags", price: 49.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Reusable+Page+Flags" },
  { id: "7", categoryId: "3", name: "Laundry Mesh Bag", quantity: "1 bag", price: 129.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Laundry+Mesh+Bag" },
  { id: "8", categoryId: "3", name: "Foldable Hangers", quantity: "pack of 3", price: 155.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Foldable+Hangers" },
  { id: "9", categoryId: "3", name: "Desk Cable Clips", quantity: "pack of 5", price: 89.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Desk+Cable+Clips" },
  { id: "10", categoryId: "4", name: "Roasted Chana", quantity: "100 g", price: 35.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Roasted+Chana" },
  { id: "11", categoryId: "4", name: "Banana Chips", quantity: "80 g", price: 55.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Banana+Chips" },
  { id: "12", categoryId: "4", name: "Peanut Chikki", quantity: "pack of 4", price: 40.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Peanut+Chikki" },
  { id: "13", categoryId: "5", name: "Steel Water Bottle", quantity: "750 ml", price: 349.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Steel+Water+Bottle" },
  { id: "14", categoryId: "5", name: "Travel Mug", quantity: "350 ml", price: 229.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Travel+Mug" },
  { id: "15", categoryId: "5", name: "Flask Brush", quantity: "1 brush", price: 79.00, image: "https://placehold.co/480x320/EAE4FA/33236B/png?text=Flask+Brush" },
];
