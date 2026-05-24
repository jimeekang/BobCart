# Design Handoff Harness

This file defines how design and UI/UX work reaches implementation.

## Owner

- Claude Code owns design and UI/UX.
- Codex owns implementation of approved design specs.

## Design Spec Must Include

- Screen or flow name.
- User goal.
- Entry point and exit point.
- Required data fields.
- Required actions.
- Loading state.
- Empty state.
- Error state.
- Success state.
- Disabled state.
- Accessibility requirements.
- Copy strings.
- Analytics events.

## Design Must Respect Product Truth

- Prices are estimates.
- Deals are reference information from approved or admin-reviewed sources.
- Checkout price is not guaranteed.
- Stock is not guaranteed.
- Allergy and religion labels are warnings, not certifications.
- Nutrition is estimate-only.
- Location can be denied.
- Suburb/postcode fallback must exist.

## Codex Implementation Rules

- Implement the spec without changing visual direction.
- Raise a blocker when a spec requires impossible data, unsafe claims, or unsupported platform behavior.
- Use typed DTOs and application use cases for data access.
- Add frontend tests for every state listed in the design spec.
- Do not add marketing copy inside implementation without Claude Code handoff.

## Required UI Surfaces

- Auth gate.
- Onboarding.
- Location setup.
- Meal plan generation.
- Meal plan result.
- Shopping list.
- Deal detail.
- Substitution action.
- Feedback.
- Paywall mock.
- Privacy and terms access.

## BobCart Visual Tokens

Implementation source: `UI design/BobCart Mobile App _standalone_.html`.
Code source of truth: `apps/mobile/src/styles/tokens.ts` and `global.ts`.
Typeface: Plus Jakarta Sans (weights 500/600/700/800).

### Colors

- `bg`: `#FFFFFF`
- `bgSoft`: `#FAF7F1`
- `cardWarm`: `#F7F3EB`
- `chip`: `#F2EDE3`
- `ink` / `cocoa`: `#1F1410`
- `inkMuted`: `#6B5C53`
- `inkFaint`: `#A4948B`
- `orange`: `#F18A3C`
- `orangeDeep`: `#E07330`
- `orangeSoft`: `#FFEEDD`
- `green`: `#6F8C5C`
- `greenSoft`: `#EFF4E8`
- `line`: `#ECE5DA`
- `lineStrong`: `#DDD3C4`

### Layout

- Mobile screen background is pure white; warm cream (`bgSoft`) for insets.
- Horizontal screen padding is `24`.
- Top bars are `44` high; brand mark is a `32` orange square with white `B`.
- Hero title uses `32` size, `700` weight, `-1.2` letter-spacing; accent word in `orange`.
- Primary CTAs are `60` high, `18` radius; dark CTAs use `cocoa` fill, orange CTAs use `orange`.
- Cards use white fill, `22` radius, `1` `line` border, soft shadow
  (`0 1px 2px rgba(40,20,10,0.04), 0 6px 18px rgba(40,20,10,0.05)`).
- Dark feature panel uses `cocoa` fill, `22` radius, white title + 65%-opacity body.
- Choice chips use pill radius; selected state uses `orangeSoft` fill and `orange` border.
- Tags use `orangeSoft` fill, `orangeDeep` text, `6` radius, `10` size.
- Bottom nav is an inset white pill bar (`22` radius) with Home, Plan, Cart, Saved.

### Font Handoff (Codex)

- Screen, flow, or component: app-wide typography.
- What Codex must implement: load Plus Jakarta Sans so `fontFamily` tokens resolve.
  1. `npm i @expo-google-fonts/plus-jakarta-sans` in `apps/mobile` (expo-font already present).
  2. In `app/_layout.tsx`, call `useFonts` with `PlusJakartaSans_500Medium`,
     `_600SemiBold`, `_700Bold`, `_800ExtraBold`; hold render until `loaded`.
- Why: `tokens.ts` already names these families; until loaded, RN falls back to the
  system sans-serif (safe, no crash) but does not show the brand typeface.
- States: render nothing (or splash) until fonts load; no error state needed.
- Accessibility: respect OS Dynamic Type scaling; do not disable font scaling.

### Screen Handoff

- Auth gate: `BobCart · beta` eyebrow, hero bowl illustration, `Plan meals. Shop smarter.` hero, dark `Built for real grocery runs` panel, email OTP card (primary dark CTA), secondary Apple/Google actions, terms/privacy microcopy.
- Onboarding: 11 setup steps, progress bar, step count, selectable cards/chips, location permission fallback to suburb/postcode.
- Home: app/location header, large `What are we cooking this week?` headline, search, budget chips, dark generation panel, recent plan, weekly deal cards.
- Generation: circular orange progress, checklist stages, retry/fallback state.
- Meal plan: estimated total hero, recipe cards, regenerate/save actions, recipe detail with ingredients.
- Smart cart: grouped store cards, editable estimated totals, active deal badges only, pantry exclusion.
- Deal detail: source, valid date, last updated time, region, confidence, report and keep-match actions.
- Substitution: cheaper options, savings copy, restriction check.
- Support: saved plans, share card, feedback, paywall mock, notification prefs, trust and safety.

### Product Truth Copy Rules

- Prices use estimated language.
- Deals are reference information from approved or admin-reviewed sources.
- Low-confidence matches use `Similar` or `비슷한 상품`.
- Allergy and diet labels are warnings, not certifications.
- Location denial never blocks onboarding; postcode fallback is required.
