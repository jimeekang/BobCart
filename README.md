# BobCart Harness Index

이 디렉터리는 BobCart 구현 전에 에이전트가 필요한 지침만 읽도록 분리한 실행 하네스다.

## File Routing

- Claude Code는 `CLAUDE.md`와 `DESIGN.md`만 기본으로 읽는다.
- Codex는 `AGENTS.md`와 현재 작업 영역 파일만 읽는다.
- 아키텍처 변경 작업은 `ARCHITECTURE.md`를 추가로 읽는다.
- 모바일 구현 작업은 `FRONTEND.md`를 추가로 읽는다. 웹 화면 작업은 모바일 MVP 이후 Phase 2에서만 진행한다.
- API/서버 구현 작업은 `BACKEND.md`를 추가로 읽는다.
- Supabase 작업은 `DATABASE.md`와 `SECURITY.md`를 추가로 읽는다.
- 테스트/QA 작업은 `TESTING.md`를 추가로 읽는다.
- AI meal plan, weekly deals, substitution 작업은 `AI_DEALS.md`를 추가로 읽는다.
- Git, CI, 배포, 베타 빌드 작업은 `RELEASE.md`를 추가로 읽는다.

## Global Rules

- 모든 새 MD 파일과 코드 파일은 200 physical lines 이하로 유지한다.
- 200줄을 넘는 파일은 기능 단위로 쪼갠 뒤 작업한다.
- 모호한 지시어를 금지한다: `TBD`, `TODO`, `적절히`, `나중에`, `가능하면`, `기타`.
- 가격, 할인, 알러지, 종교, 건강 관련 표현은 확정 문장으로 구현하지 않는다.
- 무허가 scraping, private API reverse engineering, retailer account automation은 구현하지 않는다.
- 디자인과 UI/UX 판단은 Claude Code 산출물을 따른다.
- 구현, 테스트, DB, Git, 보안, CI, 릴리스는 Codex가 담당한다.

## Required Model Settings

- Claude Code: `Opus 4.7`, mode `high`.
- Codex: `GPT-5.5`, reasoning `extra high`.

## Source Documents

- 앱 계획: `Plan-MD/BobCart_App_Build_Plan_KR.md`
- 시장조사: `Plan-MD/BobCart_Competitor_Market_Research_Australia_KR.md`

## Mobile emulator

Install dependencies first:

```sh
npm install
```

Run on the iOS Simulator:

```sh
npm run mobile:ios
```

Run on the Android Emulator:

```sh
npm run mobile:android

```

Run on the both Emulators:

```sh
npm run mobile:start
i
a

```


- iOS requires Xcode and an installed iOS Simulator runtime. 

- Android requires Android Studio and an available Android Emulator.
