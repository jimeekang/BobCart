# Architecture Harness

BobCart uses Domain-Driven Design with vertical slices. Context boundaries are implementation contracts, not suggestions.

## Required Root Layout

- `apps/mobile`: Expo React Native app.
- `apps/web`: deferred Phase 2 surface for landing, admin, and web account screens. During the mobile MVP, create only server/API routes here if mobile secrets, webhooks, or cron jobs require a server layer.
- `packages/core`: pure TypeScript domain/application logic.
- `packages/shared`: Zod contracts, DTOs, domain events, constants, shared-kernel.
- `supabase`: migrations, RLS policies, seed data, DB tests.
- `.github/workflows`: CI, checks, release automation.

## Bounded Contexts

- `auth`: login, session, account state, delete account.
- `onboarding`: budget, stores, cuisine, restrictions, cooking setup, location preference.
- `location`: suburb/postcode search, current-location resolution, retailer store/deal region mapping.
- `deals`: weekly deal ingestion, normalization, matching, sync logs, admin review.
- `meal-planning`: AI generation, recipe context, budget rules, prompt versioning.
- `shopping-list`: meal-plan conversion, store split, pantry exclusion, price edits, checked state.
- `substitution`: cheaper, available, restriction-safe, and deal-backed ingredient swaps.
- `billing`: feature gates, RevenueCat entitlement, webhook sync, paywall mock.
- `notifications`: email and push preference interfaces.
- `feedback`: ratings, reasons, comments, wrong-deal reports.
- `analytics`: PostHog events and Sentry capture adapters.

## Dependency Direction

- `presentation -> application -> domain`
- `application -> ports`
- `infrastructure -> ports`
- `domain -> shared-kernel`

## Forbidden Dependencies

- `domain` must not import React, Expo, Next.js, Supabase, RevenueCat, Resend, PostHog, Sentry, filesystem, or network SDKs.
- One context must not import another context internal path.
- API route handlers must not contain business rules.
- `packages/shared` must not become a dumping ground for feature-specific models.

## Public API Rule

- Every context exposes allowed exports through `index.ts`.
- Cross-context communication uses public exports, shared contracts, or domain events.
- ESLint import-boundary rules must enforce this before feature implementation starts.

## Shared Kernel

- Allowed: `MoneyAud`, `DateRange`, `Postcode`, `RetailerCode`, `Result`, `DomainError`, `EntityId`.
- Forbidden: `Recipe`, `Deal`, `Subscription`, `MealPlan`, `ShoppingList`.
