# Security And Privacy Harness

Security is a release blocker for BobCart.

## Secret Rules

- `SUPABASE_SERVICE_ROLE_KEY` is server-only.
- `CRON_SECRET` is server-only.
- Deals provider keys are server-only.
- RevenueCat webhook secrets are server-only.
- Resend keys are server-only.
- No secret may appear in mobile bundles, browser bundles, committed files, screenshots, logs, or analytics payloads.

## Auth Rules

- Supabase Auth is the identity provider.
- Magic link or OTP is MVP auth.
- Apple and Google login can be added after base auth is stable.
- Admin routes require authenticated admin authorization.
- Webhooks require signature verification.

## RLS Rules

- RLS is enabled in the first migration for every user-owned table.
- Cross-user reads are denied.
- Cross-user writes are denied.
- Public master tables are client read-only.
- Server/admin tables deny client access.

## Location Privacy

- Store suburb, postcode, selected retailer store, and deal region.
- Do not store persistent GPS coordinates in MVP.
- Do not store exact address in MVP.
- Current location is used only to resolve region during the request.

## Claims And Compliance

- Do not claim real-time price.
- Do not claim lowest price.
- Do not claim guaranteed savings.
- Do not claim checkout price or stock availability.
- Do not claim allergy safety, religious certification, or medical advice.
- Release checklist includes OAIC privacy, ACCC savings claims, retailer data rights, Spam Act email consent, App Store privacy labels, and Google Play data safety.

## Logging Rules

- Redact emails, tokens, provider keys, raw payloads, and precise location.
- Log request id, user id hash, endpoint, status, and redacted error metadata.
- Sentry captures stack traces without secrets.

