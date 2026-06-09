# Affiliate Radar API Specification

## Auth

### POST /api/auth/login

Request:
{
  "email": "admin@example.com",
  "password": "your_password"
}

Response:
{
  "token": "jwt_token",
  "user": {
    "id": "...",
    "name": "Admin",
    "email": "admin@example.com",
    "role": "admin",
    "plan": "free"
  }
}

---

### POST /api/auth/register

Request:
{
  "name": "User Name",
  "email": "user@example.com",
  "password": "your_password"
}

Response:
{
  "token": "jwt_token",
  "user": {
    "id": "...",
    "name": "User Name",
    "email": "user@example.com",
    "role": "user",
    "plan": "free"
  }
}

Rules:
- New users are active immediately.
- New users receive the default `user` role.
- No admin approval or email verification is required in the MVP.

---

### GET /api/auth/me

Headers:
Authorization: Bearer token

Response:
{
  "user": {}
}

---

## Products

### GET /api/products

Headers:
Authorization: Bearer token

Query params:
- search
- category
- competition: empty, tinggi, sedang, or rendah
- sort

Sort options:
- latest
- viral
- adsScore

Response:
{
  "data": [],
  "meta": {
    "total": 0,
    "page": 1,
    "limit": 20,
    "categoryCounts": [
      {
        "category": "Dapur",
        "total": 5
      }
    ]
  }
}

---

### GET /api/products/:id

Headers:
Authorization: Bearer token

Response:
{
  "data": {}
}

## Internal Agent API

### POST /api/internal/products/bulk

Headers:
x-agent-api-key: AGENT_API_KEY

Request:
{
  "products": [
    {
      "researchDate": "2026-05-24",
      "productName": "Mini Vacuum Cleaner",
      "category": "Gadget Rumah Tangga",
      "viralPotential": 8,
      "sellingReason": "...",
      "competition": "Sedang",
      "adFeasibilityScore": 85,
      "targetAudience": "...",
      "firstThreeSecondHook": "...",
      "imagePrompt1": "...",
      "videoPrompt1": "...",
      "imagePrompt2": "...",
      "videoPrompt2": "...",
      "imagePrompt3": "...",
      "videoPrompt3": "...",
      "shortCaption": "...",
      "overlayTextIdeas": "..."
    }
  ]
}

Response:
{
  "message": "Products imported successfully",
  "inserted": 5,
  "data": []
}

Rules:
- Do not reject duplicate product names.
- Generate productId in backend.
- Generate normalizedProductName in backend.
