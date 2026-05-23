# Release And Git Harness

This file governs Git, CI, build, and beta release engineering.

## Git Setup

- Current workspace is not a Git repository.
- First implementation task initializes Git.
- Create `.gitignore` before first commit.
- Commit initial harness and source documents separately from generated app code.

## Branches

- `main`: production stable.
- `develop`: beta integration.
- `feature/*`: feature work.
- `fix/*`: bug fixes.
- `release/*`: beta release stabilization.

## Commit Rules

- Commit one bounded task at a time.
- Include tests with implementation commits.
- Do not mix design docs, migrations, API changes, and unrelated refactors in one commit.
- Do not commit secrets or generated local cache files.

## CI Requirements

- Install dependencies.
- Typecheck.
- Lint.
- Format check.
- Import-boundary check.
- Unit tests.
- API tests.
- Supabase migration/RLS tests.
- Server/API build once server routes are introduced.
- Mobile build smoke check.

## Environment Files

- Commit `.env.example`.
- Do not commit `.env`, `.env.local`, `.env.production`, or provider key dumps.
- Vercel, Supabase, RevenueCat, Resend, PostHog, and Sentry credentials are configured through provider dashboards or secure CI secrets.

## Beta Release Checks

- Server/API preview passes smoke test once server routes are introduced.
- Supabase migrations apply cleanly.
- iOS simulator opens app.
- Android emulator opens app.
- EAS build succeeds.
- TestFlight install succeeds.
- Google Play Internal Testing install succeeds.
- Sentry receives test event.
- PostHog receives test event.

## Release Freeze

- Closed beta branch freezes after critical QA passes.
- Only `fix/*` branches merge during freeze.
- Every freeze fix includes a regression test or documented manual check.
