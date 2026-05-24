# Week 2 Auth Preferences Implementation Checklist

> **Status date:** 2026-05-24  
> **Scope checked:** current `main` worktree, local tests, and Supabase project `nnjvjxktxbwaguphcsea`.

**Goal:** Build Supabase email OTP auth plus profile and onboarding preference save/load for the Expo mobile MVP. Email OTP remains available, and a local-only test login was added so app flows can be tested without Supabase email send limits.

**Status legend:** `[x]` means implemented and verified in this review. `[ ]` means the exact checklist item is still incomplete, even if part of it exists.

---

## Implemented Outside The Original Plan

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
- [ ] Add SQL RLS tests proving cross-user reads/writes fail and owner reads/writes pass.
  - Completed: SQL test file checks owner read visibility, cross-user update, and cross-user insert failure.
  - Missing: owner write behavior is not proven by the SQL test file.
- [x] Verify against BobCart Supabase project `nnjvjxktxbwaguphcsea` with metadata query and migration list.
  - Evidence: Supabase MCP migration list returned `20260524004855 week_2_auth_preferences` and `20260524005310 tighten_week_2_table_grants`.

## Task 3: Mobile Supabase Auth Infrastructure

- [x] Add `@supabase/supabase-js` and `react-native-url-polyfill`; keep service/secret keys out of the app.
  - Evidence: `apps/mobile/package.json` and public env-only `supabase.ts`.
- [x] Create `apps/mobile/src/config/supabase.ts` using `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
  - Evidence: `resolveSupabasePublicConfig` prefers publishable key and keeps legacy anon fallback only for compatibility.
- [x] Configure `AsyncStorage`, `autoRefreshToken`, `persistSession`, `detectSessionInUrl: false`, and `processLock`.
  - Evidence: `apps/mobile/src/config/supabase.ts`.
- [x] Implement `AuthProvider` with `signInWithOtp`, `signOut`, `refreshSession`, and `onAuthStateChange`.
  - Evidence: `AuthProvider.tsx`.
- [ ] Add tests using a fake auth client for loading, signed-out, signed-in, and error states.
  - Completed: repository/callback tests cover OTP send, null session, signed-in session mapping, and deep-link handling.
  - Missing: `AuthProvider` state-level tests for loading, signed-out, signed-in, and error UI states.

## Task 4: Preference Repository and UI Flow

- [ ] Implement Supabase-backed `ProfileRepository` and `PreferenceRepository` adapters outside domain code.
  - Completed: `SupabasePreferenceRepository` and local-test `LocalProfileRepository`.
  - Missing: `SupabaseProfileRepository` for real Supabase sessions.
  - Later path: implement `apps/mobile/src/features/auth/supabase-profile-repository.ts` using the active Supabase JWT so RLS enforces `(select auth.uid()) = id`.
- [ ] Build a preference form that supports budget, meal count, household, preferred stores, suburb/postcode, deal preferences, and location permission denial.
  - Completed: budget, meal count, preferred stores, suburb/postcode, deal preferences, and location permission denial.
  - Missing: household UI. The current signed-in route also opens `MainAppScreen`, so `PreferenceScreen` is not part of the primary navigation flow.
- [x] Reuse the approved UI language.
  - Evidence: warm canvas/card/chip/CTA design language is centralized in tokens and global style modules. The `UI design` folder currently contains the HTML handoff file, not PNG files.
- [x] Centralize every color/font/radius/spacing value in `apps/mobile/src/styles/tokens.ts` or `global.ts`.
  - Evidence: style values are defined in `tokens.ts` and composed through global style modules.
- [ ] Preserve state on edits and show loading, empty, error, success, retry states.
  - Completed: local edit state plus loading, empty, error, and saved states.
  - Missing: explicit retry action/state for failed preference load/save.

## Task 5: Verification

- [x] Run `npm run typecheck`.
- [x] Run `npm run lint`.
- [x] Run `npm test`.
- [x] Run `npm run format:check`.
- [x] Run Supabase metadata/RLS checks via MCP.
  - Evidence: migration list, RLS-enabled/policy-count query, grant query, and anon grant count query ran against `nnjvjxktxbwaguphcsea`.
- [x] Inspect changed file line counts with `wc -l` and keep each created/modified file below 200 lines.

## Open Items And Resolution Plan

1. **Supabase profile adapter is still missing.**
   - Cause: current app testing intentionally uses local test login to avoid Supabase email OTP send limits, and that local user has no Supabase JWT.
   - Resolution: add `SupabaseProfileRepository` after real auth sessions are stable. It should query/update `public.profiles` through the logged-in Supabase client, never with service role keys in mobile.

2. **Remote RLS behavior is not fully covered by the SQL test.**
   - Cause: the SQL test validates owner read and cross-user denial, but not owner insert/update/delete as `authenticated`.
   - Resolution: expand `supabase/tests/week_2_auth_preferences_rls.sql` with owner insert/update/delete assertions inside a rollback transaction, then add a repeatable command for Supabase CLI or MCP execution.

3. **AuthProvider state tests are missing.**
   - Cause: current tests stop at repository and callback boundaries, and no React Native component testing harness is configured.
   - Resolution: either add `@testing-library/react-native` with Vitest setup or extract the auth state transition logic into a pure reducer and test loading/signed-out/signed-in/error transitions there.

4. **Preference form is not the signed-in entry flow and lacks household UI.**
   - Cause: the latest product need prioritized a local test login and main app tabs so screens can be built without Supabase email limits.
   - Resolution: add a setup/settings entry point from `MainAppScreen`, wire `PreferenceScreen` into navigation, and add household controls using the existing `OptionChips` pattern.

5. **Preference retry state is missing.**
   - Cause: save/load errors render message text, but no explicit retry control is shown after failure.
   - Resolution: add a retry pressable that calls the same `load` or `save` command depending on the failed operation, and add tests around the state transition.
