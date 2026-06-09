# Affiliate Radar Data Model

## User Model

Fields:
- name: String, required
- email: String, required, unique
- password: String, required, hashed
- role: String enum ["admin", "user"], default "user"
- plan: String enum ["free", "premium"], default "free"
- premiumUntil: Date, optional
- isActive: Boolean, default true
- createdAt
- updatedAt

## Product Model

Fields:
- productId: String, required, unique
- researchDate: Date, default current date
- productName: String, required
- normalizedProductName: String, required
- category: String, required

- viralPotential: Number, required, min 1, max 10
- sellingReason: String, required
- competition: String, required
- adFeasibilityScore: Number, required, min 1, max 100

- targetAudience: String, required
- firstThreeSecondHook: String, required

- imagePrompt1: String, required
- videoPrompt1: String, required
- imagePrompt2: String, optional
- videoPrompt2: String, optional
- imagePrompt3: String, optional
- videoPrompt3: String, optional

- shortCaption: String, required
- overlayTextIdeas: String, optional
- imageUrl: String, optional

- source: String, default "hermes-agent"

- createdAt
- updatedAt

## Duplicate Product Rule
Duplicate products must not be rejected.

Every submitted product from Hermes AI Agent must be stored as a new Product document.
