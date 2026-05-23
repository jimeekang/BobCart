# Testing Harness

Codex must add tests with every implementation task. Passing UI manually is not enough.

## CI Gates

- TypeScript check.
- ESLint.
- Format check.
- Import-boundary check.
- Unit tests.
- API tests.
- Supabase migration tests.
- RLS tests.
- Build smoke checks for mobile first. Add server/API smoke checks once server routes are introduced, and web smoke checks only after the web phase starts.

## Unit Tests

- `MoneyAud`, `DateRange`, `Postcode`, `RetailerCode`, `Result`, `DomainError`.
- Onboarding value objects.
- Budget and meal-count constraints.
- Restriction label mapping.
- Substitution scoring.
- Deal matching priority.
- Shopping list total recalculation.

## Application Tests

- Auth sign-in, sign-out, refresh session.
- Preference save and load.
- Location search and region resolve.
- Deal sync queue selection.
- Meal plan generation fallback.
- Shopping list creation from meal plan.
- Price edit updates totals.
- Pantry exclusion updates totals.
- Checked item state persists.

## API Tests

- Every endpoint rejects invalid input.
- Protected endpoints reject unauthorized calls.
- Cron rejects missing or invalid `CRON_SECRET`.
- Webhook rejects invalid signature.
- Admin routes reject non-admin callers.
- Success responses match shared DTO schemas.

## Database Tests

- RLS denies cross-user access.
- Public read-only tables reject client writes.
- Server-only tables reject client reads.
- Expired deals are hidden from current deal queries.
- Low-confidence unapproved matches do not appear as primary badges.

## Manual Release Tests

- iOS simulator smoke test.
- Android emulator smoke test.
- Server/API preview smoke test once server routes are introduced.
- Supabase connection smoke test.
- EAS build smoke test.
- TestFlight install check.
- Google Play Internal Testing install check.
