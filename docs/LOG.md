# Affiliate Radar Activity Log

## 2026-06-09
- Prepared repository for GitHub upload with root `.gitignore`, project README, and safer admin seed password handling.
- Added a protected Tutorial page with simple Indonesian instructions for using product images, image prompts, generated image results, and video prompts.
- Added Tutorial as a main header navigation item.
- Added public member registration so anyone can create an active `user` account without admin approval.
- Added immediate login after registration and protected dashboard/product frontend routes.
- Protected product list and product detail API routes with JWT authentication.
- Reworked the login page into a combined login/register screen with short Indonesian copy explaining Affiliate Radar's value.
- Added signed-in user name display to the app shell and kept full account settings out of the current MVP.
- Improved product detail prompt sections so image and video prompt copy clearly explains that users can paste the text into AI image or video generator tools.
- Updated prompt copy buttons to show a visible "Salin prompt" label in addition to the copy icon.
- Removed the "Cara menjual atau angle iklan" box from product detail to keep the page focused on selling reason, target buyer, hooks, captions, and ready-to-copy prompts.
- Removed `adAngle` from the product schema, internal agent required payload fields, normalized import payload, API spec, and data model docs.
- Updated related documentation in `docs/PRD.md`, `docs/TECH_SPEC.md`, `docs/API_SPEC.md`, `docs/DATA_MODEL.md`, `docs/TASKS.md`, and `docs/LOG.md`.
- Verified frontend production build with `npm run build`.

## 2026-05-28
- Reviewed dashboard UX for non-technical Shopee Affiliate users.
- Changed protected app UI from dark technical dashboard style to a lighter, more readable interface.
- Updated user-facing copy to simpler Indonesian wording.
- Added dashboard summary counters for total products, beginner-friendly products, high-potential products, and ad-ready products.
- Added quick filters for beginner-friendly products, high sales potential, ad-ready products, and newest products.
- Added product insight labels for viral score, ads score, competition, and sort options.
- Improved product list rows with decision-oriented labels and clearer "Lihat detail" action.
- Improved product detail page sections so users can more easily understand selling reason, hook, caption, target buyer, image prompts, and video prompts.
- Improved loading, empty, and error states with clearer Indonesian messages.
- Added representative icons to dashboard summary cards and quick filter buttons.
- Updated related documentation in `docs/PRD.md`, `docs/TECH_SPEC.md`, `docs/TASKS.md`, and `docs/CODING_RULES.md`.
- Verified frontend production build with `npm run build`.
- Verified local API login and product list endpoint returned product data.

## Working Agreement
- Update related Markdown documentation whenever API behavior, data models, product requirements, UI behavior, implementation rules, or notable project decisions change.
- Use this log to capture high-level activity summaries so future work can resume quickly.
