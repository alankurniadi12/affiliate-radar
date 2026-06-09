# Affiliate Radar Technical Specification

## Stack

### Frontend
- Vue 3
- Vite
- Tailwind CSS
- Vue Router
- Pinia
- Axios

### Backend
- Node.js
- Express.js
- MongoDB local
- Mongoose
- JWT authentication
- bcrypt

## Project Structure

affiliate-radar/
├── client/
└── server/

## Backend Requirements
- Use ES Modules
- Use layered architecture:
  - routes
  - controllers
  - services
  - models
  - middlewares
  - utils
- Use global error middleware
- Use AppError utility for operational errors
- Use dotenv for environment variables
- Provide login and register endpoints under `/api/auth`.
- Registration creates active users with the default `user` role and returns a JWT session immediately.
- Product list and product detail API routes require authenticated users.

## Frontend Requirements
- Light, beginner-friendly dashboard design
- Responsive layout
- Clean component structure
- API calls must be separated in service files
- Auth state handled by Pinia
- Protected routes for dashboard pages
- Visiting dashboard or product detail without a session redirects users to the login/register screen.
- The login/register screen should include short Indonesian copy explaining what users are registering for.
- New users register with full name, email, password, and password confirmation, then enter the dashboard automatically.
- The app shell should show the signed-in user's name and a clear logout action; full account settings are deferred.
- The app shell should include Tutorial as a main navigation item for authenticated users.
- The tutorial page should use simple Indonesian wording and explain the image-to-video prompt workflow step by step.
- User-facing copy should use simple Indonesian wording.
- Product scoring should be translated into decision labels through shared frontend helpers.
- Dashboard should provide quick filters for common user intent: beginner-friendly, high-potential, ad-ready, and newest.
- Empty, loading, and error states should explain what is happening in human-readable Indonesian.
- Product detail pages should avoid low-value text-only sections and prioritize immediately usable buyer, hook, caption, image prompt, and video prompt content.
- Prompt cards may include short helper text and visible copy labels so non-technical users understand that prompt text is meant to be copied into AI generator tools.

## Frontend UX Helpers
- `client/src/utils/product-insights.js` maps backend product scores and competition values into user-facing labels.
- Sort values remain API-compatible (`latest`, `viral`, `adsScore`) while the UI displays friendly labels.
- Competition values remain API-compatible (`tinggi`, `sedang`, `rendah`) while the UI explains the practical meaning of each option.

## Development Ports
- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- MongoDB: mongodb://127.0.0.1:27017/affiliate-radar

## Environment Variables

Server .env:

PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/affiliate-radar
JWT_SECRET=change_this_secret
AGENT_API_KEY=change_this_agent_key
JWT_EXPIRES_IN=7d
