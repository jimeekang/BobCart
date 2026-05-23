# Frontend Harness

This file governs implementation of `apps/mobile` first. Frontend surfaces in `apps/web` are deferred until the mobile MVP is working and validated.

## Ownership Boundary

- Claude Code owns visual direction, layout, component styling, UX copy, and screen specs.
- Codex owns implementation, state handling, data binding, validation, error handling, accessibility wiring, and tests.
- Current delivery priority is mobile. Do not build landing pages, web account screens, or web admin UI during the mobile MVP phase unless the plan is explicitly updated.

## Required Mobile Flows

- Auth gate and Supabase session restore.
- Budget onboarding: A$30, A$50, A$70, A$100, custom.
- Meal count selection: 3, 5, 7, 10.
- Household type: solo, couple, share house.
- Preferred stores: Coles, Woolworths, Aldi, Asian grocer.
- Cuisine/taste: Korean, Japanese, Thai, Chinese, Vietnamese, spicy, mild, high protein, vegetarian.
- Cooking setup: microwave only, one pan, air fryer, full kitchen.
- Location: permission request, denial path, suburb/postcode search, saved shopping area.
- Meal plan result, saved plan history, shopping list, deal detail, substitution action, feedback.

## State Requirements

- Every async screen implements loading, empty, error, success, and retry states.
- Every form validates before submit and preserves state on back navigation.
- Location permission denial must not block onboarding.
- AI failure must produce retryable state, not app crash.
- Expired deals must not display as current badges.

## Data Display Rules

- Price displays use AUD formatting.
- Units use metric.
- Price and deal data must show estimated/source/date/confidence where available.
- Low-confidence deal matches show `비슷한 상품`.
- Restriction labels show `contains`, `likely_contains`, or `needs_check`.
- Never show checkout price guarantee, stock guarantee, medical advice, or allergy-safe guarantee.

## Implementation Rules

- UI code calls application use cases or typed API clients.
- UI code does not query deal tables directly when a public contract exists.
- Hooks do not contain domain rules.
- Components stay below 200 lines; split stateful containers from presentational components when needed.
- Use Claude Code design specs for layout and styling.

## Frontend Tests

- Test form validation and persistence.
- Test loading, empty, error, success, retry states.
- Test location denied fallback.
- Test shopping list price edit and pantry exclusion.
- Test deal badge rendering for exact, low-confidence, expired, and missing-region cases.
