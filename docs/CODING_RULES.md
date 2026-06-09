# Affiliate Radar Coding Rules

## General
- Write clean, readable, maintainable code.
- Do not put business logic inside routes.
- Use controller-service pattern.
- Use async/await.
- Use ES Modules import/export.
- Keep files small and focused.
- Always update related Markdown documentation when changing API behavior, data models, product requirements, UI behavior, or implementation rules.

## Backend
- routes only define endpoints and middlewares
- controllers handle req/res/next
- services contain business logic
- models contain Mongoose schemas
- middlewares handle auth, roles, errors, and agent API key
- use AppError for operational errors
- always pass errors to next(err)
- never expose password fields in API responses

## Frontend
- keep API calls inside services folder
- use Pinia for auth state
- use Vue Router guards for protected pages
- use reusable components:
  - ProductCard
  - ProductFilter
  - PromptBox
- use Tailwind CSS
- use a light, beginner-friendly dashboard style
- avoid hardcoded API URLs except through environment variables

## UI Style
- Light background
- Clean cards and list rows
- Simple Indonesian wording for user-facing copy
- Decision-oriented labels for product scores and competition levels
- Quick filters for common non-technical user goals
- Copy buttons for prompts
- Responsive layout
