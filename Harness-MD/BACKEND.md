# Backend Harness

This file governs server-only API routes, cron endpoints, webhooks, server adapters, and server-only jobs that the mobile app needs. User-facing web app, landing, and admin UI work is deferred until after the mobile MVP.

## API Ownership

- Next.js route handlers validate input, authenticate, map request context, call application use cases, and return typed responses.
- Business rules live in `packages/core`.
- Request and response schemas live in `packages/shared/contracts`.
- External SDK calls live in infrastructure adapters.
- If Next.js is used during the mobile MVP, treat it as an API layer only, not as a web product surface.

## Required Endpoints

- `POST /api/meal-plans/generate`
- `POST /api/meal-plans/regenerate`
- `POST /api/shopping-lists/reprice`
- `POST /api/shopping-lists/match-deals`
- `GET /api/locations/search`
- `POST /api/deals/resolve-region`
- `GET /api/deals/current`
- `GET /api/cron/deals-sync`
- `POST /api/admin/deals/import`
- `POST /api/admin/deals/review`
- `POST /api/share-cards/create`
- `POST /api/feedback`
- `POST /api/revenuecat/webhook`
- `POST /api/email/waitlist`
- `POST /api/admin/import-recipes`

## Auth And Secrets

- `SUPABASE_SERVICE_ROLE_KEY` is server-only.
- `CRON_SECRET` protects cron routes.
- RevenueCat webhook secret validates webhook requests.
- Resend key is server-only.
- Deals provider keys are server-only.
- Admin routes require admin authorization plus endpoint-specific validation.

## Route Rules

- All inputs use Zod validation.
- All responses use typed DTOs.
- All errors return stable machine-readable error codes.
- Do not leak raw provider payloads to clients.
- Do not expose service role errors directly.
- Log failed provider calls with request id and redacted metadata.

## Cron Rules

- Vercel Cron runs in UTC.
- Deal business windows are computed in `Australia/Sydney`.
- Preview deployments use test regions and must not call production provider feeds.
- Production sync reads `deal_sync_targets`, batches work, writes `deal_sync_runs`, and returns a summary.

## Backend Tests

- Validate unauthorized access for every protected route.
- Validate bad input for every route.
- Validate webhook signature failures.
- Validate cron without `CRON_SECRET` returns 401.
- Validate route handlers call use cases rather than embedding business rules.
