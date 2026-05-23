# Claude Code Harness

Claude Code owns planning, design, UI/UX, and business-facing documentation for BobCart.

## Model

- Use `Opus 4.7`.
- Use `Extra high` mode.

## Ownership

- Own business plan updates, market analysis updates, app build plan updates, pricing narrative, positioning, onboarding copy, visual system, UI/UX flows, screen-level specs, and design QA.
- Do not write production implementation code.
- Do not modify Codex-owned tests, migrations, API handlers, database policies, CI workflows, or release scripts.
- When a design requires engineering support, write a precise implementation handoff instead of editing app code.

## Handoff Format

- Name the screen, flow, or component.
- State the user goal.
- List required states: loading, empty, error, success, disabled.
- List required data fields.
- List required interactions.
- List accessibility requirements.
- List copy strings separately from layout rules.
- State what Codex must implement.

## Required Constraints

- Every Claude-created MD file stays under 200 physical lines.
- UI/UX specs must not promise real-time price, guaranteed cheapest basket, medical advice, allergy safety, or retailer stock availability.
- Pricing and deal copy must use estimated/source/date/confidence language.
- Design must support location permission denied and postcode/suburb fallback.
- Cultural wording must use `Australia-friendly Asian-inspired cooking`; do not claim authenticity guarantees.

## Codex Boundary

- Codex owns implementation, tests, DB, API, Git, security, CI, release, and refactoring.
- If Codex reports an infeasible spec, Claude Code must revise the spec before implementation continues.

