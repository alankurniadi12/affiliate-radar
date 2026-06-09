# Affiliate Radar Development Tasks

## Phase 1: Backend Foundation
- Initialize server project
- Install dependencies
- Setup Express app
- Setup MongoDB connection
- Setup dotenv
- Setup global error middleware
- Create AppError utility
- Create health check endpoint

## Phase 2: User Auth
- Create User model
- Create auth service
- Create login endpoint
- Create public registration endpoint for default `user` accounts
- Create JWT auth middleware
- Create role middleware
- Create seed admin script

## Phase 3: Product Backend
- Create Product model
- Create productId generator
- Create normalizedProductName helper
- Create GET /api/products
- Create GET /api/products/:id

## Phase 4: Internal Agent API
- Create agent API key middleware
- Create POST /api/internal/products/bulk
- Validate bulk product payload
- Save all products
- Do not reject duplicate products
- Return inserted products and import summary

## Phase 5: Frontend Foundation
- Initialize client project
- Install Vue Router, Pinia, Axios, Tailwind
- Setup app layout
- Setup API service
- Setup auth store
- Setup protected routes

## Phase 6: Frontend Pages
- Login page
- Dashboard page
- Product detail page
- Product list item component
- Product filter component
- Prompt copy component

## Phase 7: Beginner-Friendly UX
- Convert main user-facing UI copy to simple Indonesian wording
- Change protected app surfaces from dark dashboard style to light, readable dashboard style
- Add dashboard summary counters for product decision support
- Add quick filters for common non-technical user goals
- Add representative icons to dashboard summary counters and quick filters
- Translate raw product scores into practical decision labels
- Improve product detail page sections so users know what to do with each product
- Make image and video prompt sections read as ready-to-copy AI generator prompts
- Remove low-value ad angle content from product detail, backend product schema, and internal agent import contract
- Improve loading, empty, and error states with clearer Indonesian text
- Keep related Markdown documentation updated with feature and UI changes

## Phase 8: Member Access UX
- Require registration or login before users can view the dashboard and product detail pages
- Add combined login/register screen with short website benefit copy
- Register new users with full name, email, password, and password confirmation
- Automatically log in newly registered users
- Show signed-in user's name in the app shell
- Keep full account settings page out of the current MVP

## Phase 9: Prompt Tutorial
- Add Tutorial as a main header navigation item
- Create a protected tutorial page with beginner-friendly Indonesian instructions
- Explain that image prompts require the original product image plus the copied image prompt in an AI image generator
- Explain that the generated image result is then used with the video prompt in an AI video generator

## Change Log
- 2026-05-28: Added representative icons to dashboard summary cards and quick filter buttons to reduce text-heavy UI and make the screen feel more energetic.
- 2026-05-28: Added beginner-friendly UX pass with light dashboard style, Indonesian copy, summary counters, quick filters, decision labels, and clearer product detail sections.
- 2026-05-28: Added product insight helper for translating viral score, ads score, competition, and sort values into user-facing recommendations.
- 2026-05-28: Added documentation rule requiring related Markdown files to be updated when API, data model, UI behavior, product requirements, or implementation rules change.
- 2026-05-28: Updated dashboard product results from card grid to compact list rows for easier scanning with 13 products.
- 2026-05-28: Added dashboard pagination with 10 products per page and a general footer for protected app pages.
- 2026-05-28: Moved product refresh/apply action into the filter card and disabled automatic fetching while editing filter fields.
- 2026-05-28: Restored automatic filter updates with debounce and changed the filter action button to Reset Filter.
- 2026-05-28: Fixed dashboard filter reactivity by replacing object v-model assignment with explicit filter update handling.
- 2026-05-28: Changed category and competition filters to case-insensitive partial matching.
- 2026-05-28: Replaced dashboard category input with fixed Indonesian online shop categories and category counts.
- 2026-05-28: Removed status and trend dashboard filters, and changed competition to fixed options: all, tinggi, sedang, rendah.
- 2026-05-28: Removed product status and trend surfaces from frontend, backend API, product schema, and docs.
- 2026-05-28: Added category and competition badges to product list rows and product detail headers.
- 2026-05-28: Added relative time badges to product list rows to show when each product was added.
- 2026-06-09: Improved product detail prompt sections with clearer AI image/video generator copy guidance and visible "Salin prompt" actions.
- 2026-06-09: Removed the "Cara menjual atau angle iklan" box from product detail and removed `adAngle` from the product schema and internal agent import contract.
- 2026-06-09: Added public member registration, immediate post-registration login, authenticated product API access, protected frontend routes, and a combined login/register screen with introductory copy.
- 2026-06-09: Added a protected Tutorial page and header navigation item explaining the image prompt to AI image generator to video prompt workflow in simple Indonesian.
