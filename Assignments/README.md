# CampusStore

CampusStore is a campus catalogue for stationery, snacks, study gear and hostel supplies. Search shows a preview of the typed query. Categories open a live two-column product list, and ADD displays the product name in a placeholder alert.

## Run the live catalogue

1. Create a Supabase development project. Enable the Data API and expose the public schema for the catalogue.
2. Run the SQL files under database in numeric order. The last script checks the catalogue grants and policies. To demonstrate a manual insert, insert Lecture Stationery with the name and image from the seed file in Table Editor before running the batch seed. The seed skips categories that already exist.
3. Copy .env.example to .env and use the project URL and publishable key. Install dependencies with npm ci and run npm start.

Table exposure makes the endpoint reachable, grants determine which operations the caller may attempt, and RLS restricts which rows an allowed operation sees. The anon and authenticated roles get SELECT on the catalogue tables. A database password and service-role key grant broader access and belong outside the Expo client.

## Navigation and structure

- src/app holds the Home and Explore tabs and the dynamic category route.
- src/components holds typed reusable cards. The product card delegates ADD through its callback.
- src/types holds catalogue models. App IDs are strings for navigation, and prices are numbers.
- utils/supabase.ts configures the client.
- database holds the schema, seed, queries, read policies and verification SQL. A category can have many products. The foreign key prevents deletion while it has products.

The catalogue uses temporary HTTPS raster placeholders. If a device cannot reach the image host, names, pack sizes and prices still render.

## Verification cases

- Clear a typed query, open a category and use Back to return to Home. Confirm Explore is still reachable.
- Open /category/999 and verify the distinct not-found state. Insert a category with no products to check the empty state. Open a seeded three-product category and check the last card keeps its column width.
- Press ADD on two products and check the alert names. Change a price in Supabase and reopen the category to verify the new price.
- In Postman, set apikey to your publishable key. Test GET /rest/v1/category, GET /rest/v1/products, GET /rest/v1/products?category_id=eq.<id>, and GET /rest/v1/products?price=lt.100&order=price.asc. Use IDs obtained from the preceding GET requests.
- On the development project, attempt PATCH /rest/v1/products?id=eq.<id> with Content-Type application/json and the existing price as the payload. Expect a permission denial. Re-read the product and verify its price is unchanged. Redact credentials from request and response evidence.

## Local verification

Each tag from assignment-1 to assignment-10 passed TypeScript compilation. The database scripts ran in a temporary PostgreSQL-compatible PGlite instance. The resulting catalogue had five categories and fifteen products, with three products in each category. Both anon and authenticated roles could read the catalogue. An anon price update and an authenticated delete were denied. This run used an isolated database and did not exercise Supabase Data API or Postman.

## Live catalogue screenshots

Captured in Expo Web using the seeded Supabase catalogue.

- [Home and live categories](screenshots/campusstore-home.jpg)
- [Lecture Stationery product grid](screenshots/campusstore-products.jpg)

### Backend milestone evidence

| Assignment | Screenshots |
| --- | --- |
| 6. Schema | [Table columns](screenshots/06-tables.jpg) · [Constraints](screenshots/06-constraints.jpg) |
| 7. Seed data | [Products per category](screenshots/07-catalogue-counts.jpg) · [Prices and pack sizes](screenshots/07-product-prices.jpg) |
| 8. Access | [Read policies](screenshots/08-policies.jpg) · [Read and update privileges](screenshots/08-privileges.jpg) |
| 9. Categories | [Live categories](screenshots/campusstore-home.jpg) · [Search preview](screenshots/09-search-preview.jpg) |
| 10. Products | [Lecture Stationery](screenshots/campusstore-products.jpg) · [Library Study Gear](screenshots/10-second-category.jpg) |

App screenshots show the final implementation running against the seeded Supabase project.

### Assignment 5 local catalogue

Captured from the tagged assignment-5 build. [Home](screenshots/05-local-home.jpg) · [Product grid](screenshots/05-local-products.jpg).

## Demo videos

These 33-second MP4s show captioned steps captured from the running app and live Supabase. The Assignment 5 video uses the tagged local build. Assignments 9 and 10 show the live version of the app on main.

| Assignment | Demo |
| --- | --- |
| 5. Local catalogue | [Home, product grid, and invalid category](demos/assignment-05.mp4) |
| 6. Schema | [Table columns, constraints, and RLS](demos/assignment-06.mp4) |
| 7. Seed data | [Seed counts, filtering, and table join](demos/assignment-07.mp4) |
| 8. Access | [Read policies and denied update privileges](demos/assignment-08.mp4) |
| 9. Categories | [Live category load, search preview, and clear](demos/assignment-09.mp4) |
| 10. Products | [Live product grids and invalid category](demos/assignment-10.mp4) |
