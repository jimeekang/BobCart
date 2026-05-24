# Week 2 Auth Preferences Implementation Checklist

> **Status date:** 2026-05-24  
> **Scope checked:** current `main` worktree, local tests, and Supabase project `nnjvjxktxbwaguphcsea`.

**Goal:** Build Supabase email/password auth plus profile and onboarding preference save/load for the Expo mobile MVP. Email OTP/deep-link auth was replaced in the visible mobile UI for now because emulator deep links and Supabase email limits slowed testing. A later signup confirmation step will use send-code email after Custom SMTP is configured.

**Status legend:** `[x]` means implemented and verified in this review. `[ ]` means the exact checklist item is still incomplete, even if part of it exists.

---

## Implemented Outside The Original Plan

- [x] Switched the visible Supabase auth UI from email OTP to email + password.
  - Evidence: `EmailPasswordAuthCard`, `AuthProvider.signInWithPassword`, `AuthProvider.signUpWithEmailPassword`, and `SupabaseAuthRepository`.
  - Current scope: users can sign up or sign in with email/password. If Supabase email confirmation is enabled, the app shows a confirmation-required message.
  - Later scope: add a code entry screen and call Supabase `verifyOtp` for signup email confirmation once Custom SMTP is connected.

- [x] Added local-only test login to bypass Supabase email limits during development.
  - Evidence: `LocalTestAuthRepository`, `TestCredentialsSignInCard`, and `local-test-auth-repository.test.ts`.
  - Test credentials: `test@bobcart.local` / `BobCart123!`.
  - Guardrail: disabled in production because `localTestAuthEnabled` requires non-production and `EXPO_PUBLIC_ENABLE_TEST_LOGIN !== 'false'`.
- [x] Added authenticated main app tabs after login.
  - Evidence: `MainAppScreen`, `HomeTabContent`, `PlanTabContent`, `CartTabContent`, `SavedTabContent`, and `main-app-content.test.ts`.
  - Current flow: signed-in users go to the main app tabs, not directly to the onboarding preference form.
- [x] Split auth UI and main app styles into global style modules under `apps/mobile/src/styles`.
  - Evidence: `global.ts` composes `global-foundation`, `global-controls`, `global-feature`, `global-auth`, and `global-app`.
- [x] Added local-test profile settings/edit flow.
  - Evidence: `ProfileSettingsScreen`, `LocalProfileRepository`, `profile-persistence.test.ts`, and `local-profile-repository.test.ts`.
  - Current scope: edits use the current local test login user id `11111111-1111-4111-8111-111111111111` and persist to device storage.
  - Later Supabase scope: add `SupabaseProfileRepository` against `public.profiles` and keep using the same core `ProfileRepository`, `refreshProfile`, and `updateProfile` use cases with the active Supabase session user id.

## Task 1: Contracts and Core Rules

- [x] Write tests for onboarding payload validation, location-denial fallback, and profile ownership DTO parsing.
  - Evidence: `auth-preferences.test.ts` covers profile/preference DTO parsing; `onboarding.test.ts` covers denied location postcode fallback.
- [x] Add Zod schemas for `UserProfile`, `PreferenceRecord`, `UserStorePreference`, and save/load payloads.
  - Evidence: `loadOnboardingPreferencesPayloadSchema`, `loadUserProfilePayloadSchema`, `updateUserProfilePayloadSchema`, and existing profile/preference record schemas in `packages/shared/src/contracts/auth.ts`.
- [x] Add core `ProfileRepository` and `PreferenceRepository` ports with use cases: `savePreferences`, `loadPreferences`, `refreshProfile`.
  - Evidence: `ProfileRepository`, `refreshProfile`, `updateProfile`, `PreferenceRepository`, `saveOnboardingPreferences`, and `loadOnboardingPreferences`.
  - Ownership guardrail: profile update derives the owner from `AuthSession.userId`; UI callers do not provide an arbitrary target user id.
- [x] Run targeted core/shared tests.
  - Evidence from this review: targeted auth/profile/onboarding/shared tests passed.
- [x] Export implemented artifacts through package public `index.ts` files.
  - Evidence: `packages/core/src/index.ts` and `packages/shared/src/index.ts`.

## Task 2: Supabase Schema and RLS

- [x] Create timestamped Week 2 SQL migrations.
  - Evidence: `20260524004855_week_2_auth_preferences.sql` and `20260524005310_tighten_week_2_table_grants.sql`.
- [x] Define `profiles`, `user_preferences`, and `user_store_preferences`.
  - Evidence: migration creates all three tables with owner references.
- [x] Add explicit `grant select, insert, update, delete` for `authenticated` and `service_role`; do not grant user-owned tables to `anon`.
  - Evidence: migration grants only authenticated/service_role and revokes anon; Supabase metadata query returned `anon_grant_count = 0`.
- [x] Enable RLS on all three tables and add authenticated owner policies.
  - Evidence: Supabase metadata query returned RLS enabled and 4 policies for each table.
- [x] Add profile creation trigger after `auth.users` insert with `security definer` and fixed `search_path`.
  - Evidence: `private.handle_new_user_profile()` is `security definer` with `set search_path = public, auth`.
- [x] Add SQL RLS tests proving cross-user reads/writes fail and owner reads/writes pass.
  - Evidence: `supabase/tests/week_2_auth_preferences_rls.sql` checks owner read/update/insert/delete behavior plus cross-user update and insert denial.
- [x] Verify against BobCart Supabase project `nnjvjxktxbwaguphcsea` with metadata query and migration list.
  - Evidence: Supabase MCP migration list returned `20260524004855 week_2_auth_preferences` and `20260524005310 tighten_week_2_table_grants`.

## Task 3: Mobile Supabase Auth Infrastructure

- [x] Add Supabase public client packages and `react-native-url-polyfill`; keep service/secret keys out of the app.
  - Evidence: `apps/mobile/package.json` uses `@supabase/auth-js` and `@supabase/postgrest-js` so iOS Hermes avoids the `@supabase/supabase-js` tracing bundle issue.
- [x] Create `apps/mobile/src/config/supabase.ts` using `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
  - Evidence: `resolveSupabasePublicConfig` prefers publishable key and keeps legacy anon fallback only for compatibility.
- [x] Configure `AsyncStorage`, `autoRefreshToken`, `persistSession`, `detectSessionInUrl: false`, and `processLock`.
  - Evidence: `apps/mobile/src/config/supabase.ts`.
- [x] Implement `AuthProvider` with `signInWithPassword`, `signUpWithEmailPassword`, `signOut`, `refreshSession`, and `onAuthStateChange`.
  - Evidence: `AuthProvider.tsx`.
- [x] Keep OTP/magic-link support out of the visible UI during current emulator testing.
  - Cause: mobile deep links require redirect allowlist and email-send quota is limited.
  - Resolution: use email/password now; add send-code email confirmation after SMTP is configured and Auth email templates are updated.
- [x] Add tests using a fake auth client for loading, signed-out, signed-in, and error states.
  - Evidence: repository/callback tests cover OTP send, null session, signed-in session mapping, and deep-link handling; `auth-provider-state.test.ts` covers loading, signed-out, signed-in, and error state mapping.

## Task 4: Preference Repository and UI Flow

- [x] Implement Supabase-backed `ProfileRepository` and `PreferenceRepository` adapters outside domain code.
  - Evidence: `SupabasePreferenceRepository`, `SupabaseProfileRepository`, `LocalProfileRepository`, and `LocalPreferenceRepository`.
  - Current routing: local test login stores profile/preferences in device storage; Supabase login uses the same core ports against `public.profiles` and `public.user_preferences`.
- [x] Build a preference form that supports budget, meal count, household, preferred stores, suburb/postcode, deal preferences, and location permission denial.
  - Evidence: `PreferenceFormFields` covers budget, meal count, household, stores, suburb/postcode, and deals; `PreferenceScreen` keeps the location permission denial path.
  - Main app entry: `MainAppScreen` opens `PreferenceScreen` from the top-bar preferences action and returns to the active tab.
- [x] Reuse the approved UI language.
  - Evidence: warm canvas/card/chip/CTA design language is centralized in tokens and global style modules. The `UI design` folder currently contains the HTML handoff file, not PNG files.
- [x] Centralize every color/font/radius/spacing value in `apps/mobile/src/styles/tokens.ts` or `global.ts`.
  - Evidence: style values are defined in `tokens.ts` and composed through global style modules.
- [x] Preserve state on edits and show loading, empty, error, success, retry states.
  - Evidence: `PreferenceScreen` preserves local edit state, renders loading/empty/error/saved states, and retries the failed load or save operation.

## Task 5: Verification

- [x] Run `npm run typecheck`.
- [x] Run `npm run lint`.
- [x] Run `npm test`.
- [x] Run `npm run format:check`.
- [x] Run Supabase metadata/RLS checks via MCP.
  - Evidence: migration list, RLS-enabled/policy-count query, grant query, and anon grant count query ran against `nnjvjxktxbwaguphcsea`.
- [x] Inspect changed file line counts with `wc -l` and keep each created/modified file below 200 lines.

## Open Items And Resolution Plan

1. **Remote SQL RLS test execution still needs a repeatable command.**
   - Cause: the SQL file is complete, but this repo does not yet define a single npm script for running Supabase SQL tests against local or remote databases.
   - Resolution: add a `supabase:test:db` script after the local Supabase CLI workflow is finalized, then run `week_2_auth_preferences_rls.sql` in CI.

2. **Full React Native component tests remain limited to pure state and repository boundaries.**
   - Cause: the repo does not currently configure `@testing-library/react-native`.
   - Resolution: add that test harness when screen-level interaction tests become necessary. Current coverage validates the state/repository/navigation logic without adding a new dependency.
