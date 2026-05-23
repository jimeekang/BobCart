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

## BabCart Visual Tokens

Implementation source: `UI design/babcart-ui-ux-fresh-peach.png`,
`UI design/babcart-ui-ux-full-onboarding.png`,
`UI design/babcart-ui-ux-full-core-flow.png`,
`UI design/babcart-ui-ux-full-support-trust.png`.

### Colors

- `background`: `#FFFDF9`
- `surface`: `#FFFFFF`
- `surfaceWarm`: `#FBF3EC`
- `peachCanvas`: `#F6DCC8`
- `peachTint`: `#FBE8D8`
- `orange`: `#EF8736`
- `orangeDark`: `#D9671F`
- `brown`: `#653B2F`
- `brownDark`: `#201713`
- `text`: `#211A17`
- `textMuted`: `#8D7E76`
- `border`: `#EED9CA`
- `borderStrong`: `#EF8736`
- `successGold`: `#F6C45B`

### Layout

- Mobile screen background is warm white.
- Horizontal screen padding is `24`.
- Top bars are `44` high with back chevron, short title, and empty right spacer.
- Main H1 uses `30` size, `800` weight, tight line height.
- Primary CTAs are bottom-aligned, `56` high, orange fill, white bold text.
- Dark CTAs use `brownDark` fill.
- Cards use white or warm fill, `18` radius, `1` warm border, and sparse shadows.
- Choice chips use pill radius; selected state uses peach tint and orange border.
- Bottom tabs are inset pill bars with Home, Plan, Cart, Saved.

### Screen Handoff

- Auth gate: bowl mark, BabCart title, short budget/store/week copy, Apple/Google/email actions, terms/privacy microcopy.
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
