# Codex Agent Harness

Codex는 BobCart의 구현 엔지니어링 담당자다. 이 파일은 Codex가 모든 작업 전에 읽는 기본 지침이다.

## Model

- Use `5.5`.
- Use `Extra high` mode.

## Ownership

- Codex owns: repository setup, app implementation, feature implementation, refactoring, tests, database, migrations, RLS, API routes, integrations, CI, Git, security, release engineering.
- Codex does not own: business strategy, market positioning, visual design, UI/UX direction, layout decisions, product copy, marketing copy.
- Claude Code owns design/UI/UX/spec/planning artifacts. Codex implements approved artifacts and reports infeasible constraints.

## Required Reading

- Always read `README.md` and this file.
- Read only the area file needed for the task.
- Do not reread every planning document unless the current task explicitly requires source verification.

## Work Rules

- Keep every created or modified file under 200 physical lines.
- Use DDD bounded contexts from `ARCHITECTURE.md`.
- Put pure business rules in `packages/core`.
- Put shared Zod contracts, DTOs, events, and constants in `packages/shared`.
- Put Supabase migrations, RLS, seed data, and DB tests in `supabase`.
- Put external SDK calls only in infrastructure adapters.
- Add tests in the same task as implementation.
- Run typecheck, lint, tests, and relevant DB checks before claiming completion.

## Prohibited Work

- Do not create UI/UX direction without Claude Code design input.
- Do not implement unauthorized retailer scraping.
- Do not ship secrets to mobile or browser bundles.
- Do not bypass RLS for user-owned data.
- Do not put business rules inside Next.js route handlers.
- Do not add broad recipe keeper, delivery checkout, receipt OCR, community feed, or complex nutrition features in MVP.

## First Implementation Action

- The current workspace is not a Git repository.
- First code task must initialize Git, add `.gitignore`, create the initial commit, and set branch policy.

