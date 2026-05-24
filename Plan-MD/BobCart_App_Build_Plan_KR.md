# BobCart 앱 설계 및 구축 실행 계획

작성일: 2026-05-23  
실행 시작 기준: 2026-05-25  
기준 시장: Australia  
문서 목적: BobCart 모바일 앱을 실제 구축하기 위한 기술 설계, 셋업 순서, 12주 실행 워크플로우 정리  
대상 IDE: VS Code  
주요 스택: React Native/Expo, Supabase, 모바일용 서버 API(필요 시 Vercel/Next.js Route Handlers), Resend, RevenueCat, Apple/Google In-App Purchase

---

## 1. 최종 구축 방향 요약

BobCart는 호주 20-30대를 위한 AI 장보기 절약 및 Asian-inspired meal planning 앱이다. 사용자는 예산, 식사 수, 선호 마트, 취향, 식단 제한을 입력하고, 앱은 현실적인 아시안 식단과 store-split shopping list를 생성한다.

### 모바일 우선 진행 원칙

현재 실행 순서는 모바일 앱을 먼저 완성하고, 웹앱은 모바일 MVP 검증 이후 별도 단계로 진행한다. 따라서 초기 12주 계획의 기준은 `apps/mobile`에서 iOS/Android 사용 흐름을 완성하는 것이다. 웹 랜딩페이지, 웹 계정 화면, 웹 admin dashboard는 지금 동시에 구현하지 않는다.

다만 AI 생성, 결제 webhook, 주간 할인 동기화처럼 secret key가 필요한 작업은 모바일 앱 안에 넣을 수 없으므로, 필요 시 "사용자용 웹앱"이 아니라 모바일 앱을 위한 server-only API로만 최소 구현한다.

### 추천 아키텍처

- Mobile app: React Native + Expo + TypeScript
- iOS/Android 빌드: Expo EAS Build + EAS Submit
- Backend/API: 모바일 앱이 호출하는 server-only API. 필요해지는 시점에 Vercel/Next.js Route Handlers 또는 Supabase Edge Functions 중 하나로 최소 구현
- Database/Auth/Storage: Supabase
- AI generation: 서버 API 안에서 OpenAI 또는 Vercel AI SDK 사용. API key는 모바일 앱에 포함하지 않음
- Weekly deals data: 사용자의 현재 위치 또는 suburb/postcode 검색값을 기준으로 Coles/Woolworths/ALDI의 위치별 주간 할인 데이터를 서버에서 자동 동기화하고 Supabase에 저장
- Email: Resend, 단 MVP에서는 waitlist/feedback/transactional email부터 시작
- Subscription: RevenueCat + Apple In-App Purchase + Google Play Billing
- Web/Landing/Admin: 모바일 MVP 이후 Phase 2로 보류
- Analytics: PostHog 추천, Firebase Analytics 대안
- Error monitoring: Sentry 추천

### 핵심 판단

모바일 앱 배포는 Expo EAS, TestFlight, Google Play Console을 사용한다. Vercel 또는 다른 서버 플랫폼은 모바일 앱을 배포하는 곳이 아니라, 모바일 앱이 직접 가질 수 없는 secret key 작업을 처리하는 API 계층으로만 사용한다. Landing page, admin dashboard, web account dashboard는 모바일 MVP가 실제로 작동하고 베타 피드백이 쌓인 뒤 별도 계획으로 넘어간다.

### 결제 추천

BobCart Plus처럼 앱 안에서 디지털 기능을 잠금 해제하는 구독은 Apple/Google 인앱결제가 가장 안전하다. Stripe를 모바일 앱 안에서 직접 붙여 디지털 구독을 판매하는 방식은 App Store 심사 리스크가 크다. 따라서 MVP 후 유료화는 RevenueCat으로 Apple/Google 구독을 묶고, Stripe는 웹 결제 또는 B2B/오프앱 상품이 생길 때만 검토한다.

---

## 2. MVP 범위

### 반드시 구축할 기능

1. Onboarding
   - 예산: A$30, A$50, A$70, A$100, custom
   - 식사 수: 3, 5, 7, 10
   - 인원/생활 형태: solo, couple, share house
   - 마트: Coles, Woolworths, Aldi, Asian grocer
   - 취향: Korean, Japanese, Thai, Chinese, Vietnamese, spicy, mild, high protein, vegetarian
   - 조리 환경: microwave only, one pan, air fryer, full kitchen

2. AI meal plan generation
   - 3-10개 메뉴 생성
   - 예상 총액, price per serve, 조리 시간 표시
   - 메뉴별 cuisine, spicy, protein, difficulty label 표시
   - 가격은 항상 estimated로 표시

3. Smart shopping list
   - 카테고리별 분류: protein, carbs, vegetables, sauces, pantry
   - 마트별 분류: Aldi, Coles/Woolworths, Asian grocer
   - 사용자가 가격 수정 가능
   - 이미 집에 있는 재료 제외 가능
   - 이번 주 Coles/Woolworths/ALDI 반값, 특가, 카탈로그 딜과 매칭되면 item badge 표시
   - 할인 출처, 유효 기간, 가격 갱신 시간을 함께 표시

4. Location-based weekly deals awareness
   - 사용자가 현재 위치 권한을 허용하거나 suburb/postcode를 검색
   - 위치를 nearby store 또는 retailer catalogue/deal region으로 변환
   - Coles, Woolworths, Aldi의 위치별 이번 주 카탈로그/스페셜 데이터를 앱 내부 표준 형식으로 저장
   - 재료와 실제 마트 상품을 매칭해서 `1/2 Price`, `Special`, `Special Buys`, `Super Saver` 같은 라벨 표시
   - 매칭 confidence가 낮은 경우 "비슷한 상품"으로 표시하고 사용자가 직접 확인하게 한다
   - 위치별 데이터가 아직 없으면 national/default 딜 또는 "지역 확인 필요" 상태로 낮춰 표시한다

5. Substitution engine
   - 비싼 재료를 더 싼 대체재로 변경
   - 호주 마트에서 구하기 어려운 재료를 대체
   - 식단 제한에 맞춰 pork, beef, seafood, egg, dairy, alcohol 등을 표시

6. Save and share
   - 생성된 meal plan 저장
   - share card 생성
   - feedback button 제공

7. Trust and safety UX
   - estimated price 고지
   - allergy/medical advice 아님 고지
   - 가격은 매장/지역/날짜에 따라 다를 수 있음 표시
   - 할인 정보는 checkout 가격 보장이 아니라 "이번 주 공개/허가된 딜 기준 참고 정보"로 표시

### MVP에서 제외할 기능

- 무허가 마트 사이트 스크래핑
- 수동 CSV를 주 데이터 파이프라인으로 운영하는 방식
- 실시간 최저가 보장
- checkout cart와 1:1 동기화되는 자동 구매/주문
- 영수증 OCR
- 정밀 칼로리/매크로 계산
- 커뮤니티 피드
- 복잡한 household budget settlement
- 첫 베타 단계 결제 실결제

---

## 3. 추천 폴더 구조

현재 프로젝트 루트는 `/Users/jimee/Desktop/Project/BabCart`이다. 앱 구축 시 아래 구조를 추천한다.

```text
BobCart/
  App build/
    BobCart_App_Build_Plan_KR.md
    BobCart_App_Build_Plan_KR.docx
  business-plan/
  data/
  final data/
  apps/
    mobile/
      app/
      src/
        components/
        design-system/
        domains/
          auth/
            presentation/
            infrastructure/
          onboarding/
            presentation/
            infrastructure/
          meal-planning/
            presentation/
            infrastructure/
          shopping-list/
            presentation/
            infrastructure/
          deals/
            presentation/
            infrastructure/
          location/
            presentation/
            infrastructure/
          billing/
            presentation/
            infrastructure/
          notifications/
            presentation/
            infrastructure/
          feedback/
            presentation/
            infrastructure/
          analytics/
            infrastructure/
        lib/
        screens/
        stores/
        styles/
        types/
      assets/
      app.config.ts
      eas.json
      package.json
    web/                  # Phase 2. 모바일 MVP 이후 landing/admin/web account용으로 확장
      app/
      src/
      package.json
  packages/
    core/
      src/
        shared-kernel/
        domains/
          auth/
            domain/
            application/
            ports/
          onboarding/
            domain/
            application/
            ports/
          meal-planning/
            domain/
            application/
            ports/
          shopping-list/
            domain/
            application/
            ports/
          deals/
            domain/
            application/
            ports/
          location/
            domain/
            application/
            ports/
          billing/
            domain/
            application/
            ports/
          notifications/
            domain/
            application/
            ports/
          feedback/
            domain/
            application/
            ports/
    shared/
      src/
        contracts/
        events/
        schemas/
        types/
        constants/
    data-import/
      src/
        deals/
        location/
  supabase/
    migrations/
    seed/
    functions/
  docs/
    product/
    engineering/
    legal/
```

### 구조 판단

- `apps/mobile`: 실제 iOS/Android 앱
- `apps/web`: Phase 2에서 다룰 landing/admin/web account 영역. 현재 모바일 MVP 단계에서는 사용자용 웹앱을 구현하지 않는다.
- `packages/core`: DDD 기준의 순수 business/domain logic. React Native, Next.js, Supabase, RevenueCat, Resend를 직접 import하지 않는다.
- `packages/shared`: 모바일 앱, 서버 API, 이후 웹앱이 같이 쓰는 API contract, event schema, type, constants
- `packages/data-import`: recipe import, location/deal region seed, weekly deals normalize 도구
- `supabase`: DB migration, seed data, RLS policy 관리
- `docs`: 제품/엔지니어링/법률 문서
- 기존 `business-plan`, `data`, `final data`는 레시피/사업 기획 원천 자료로 유지

### DDD 기반 모듈 설계

BobCart는 기능이 늘어날수록 결제, 회원가입, 알림, 할인 데이터, 식단 생성, 장바구니가 서로 얽히기 쉽다. 따라서 MVP부터 Domain-Driven Design과 vertical slice 구조를 같이 적용한다. 핵심 원칙은 "한 기능을 추가하거나 수정할 때 다른 기능의 내부 코드를 건드리지 않는 것"이다.

#### Bounded Context

각 기능은 bounded context로 묶는다. context 사이에는 내부 파일 import를 금지하고, 공개 API, contract, domain event로만 연결한다.

| Context | 책임 | 외부 의존성 예 |
|---|---|---|
| `auth` | 회원가입, 로그인, 세션, 계정 상태 | Supabase Auth |
| `onboarding` | 예산, 취향, 조리 환경, 선호 마트, 위치 설정 | Supabase profile/preferences |
| `location` | current location, suburb/postcode search, store/deal region resolve | geocoding provider, Supabase |
| `deals` | 위치별 weekly deals sync, 상품 매칭, badge 판단 | licensed provider, Vercel Cron, Supabase |
| `meal-planning` | AI meal plan 생성, budget rule, recipe context | Vercel AI/OpenAI, recipe repository |
| `shopping-list` | 장바구니 생성, store split, pantry exclusion, deal match 적용 | deals public contract |
| `billing` | paywall, entitlement, purchase restore, webhook sync | RevenueCat, Apple/Google IAP |
| `notifications` | push/email 알림 설정, weekly reminder, deal alert | Expo Notifications, Resend |
| `feedback` | rating, 신고, bug/quality feedback | Supabase, admin dashboard |
| `analytics` | event tracking, funnel, experiment event | PostHog/Firebase/Sentry |

#### 계층 구조

각 context는 가능하면 같은 계층 이름을 쓴다.

```text
domain/
  entities/
  value-objects/
  policies/
  events/
application/
  commands/
  queries/
  use-cases/
  dto/
ports/
  repositories.ts
  services.ts
infrastructure/
  supabase/
  revenuecat/
  resend/
  expo/
  provider-adapters/
presentation/
  screens/
  components/
  hooks/
  state/
```

역할:

- `domain`: 순수 규칙. React, Expo, Supabase, Vercel, RevenueCat을 import하지 않는다.
- `application`: use case orchestration. 예: `generateMealPlan`, `matchDealsForShoppingList`, `restorePurchase`.
- `ports`: domain/application이 필요로 하는 인터페이스. 예: `AuthRepository`, `PaymentGateway`, `NotificationSender`.
- `infrastructure`: ports 구현체. Supabase, RevenueCat, Resend, Expo Notifications 같은 외부 SDK는 여기서만 사용한다.
- `presentation`: 화면, hook, UI state. domain object를 직접 조작하지 않고 application use case를 호출한다.

#### 의존성 방향

```text
presentation -> application -> domain
infrastructure -> ports
application -> ports
domain -> shared-kernel only
```

금지 규칙:

- `domain`에서 Supabase client, React hook, Expo API, RevenueCat SDK import 금지
- 한 context의 `presentation`이 다른 context의 `infrastructure`를 직접 import 금지
- `shopping-list`가 `deals` DB table을 직접 조회하지 않고 `DealsReadModel` 또는 `/api/deals/current` contract를 사용
- `billing`이 `auth` 내부 profile update 함수를 직접 호출하지 않고 `EntitlementChanged` event 또는 public use case로 연결
- `notifications`가 `meal-planning` 내부 구현을 import하지 않고 `MealPlanGenerated`, `WeeklyPlanSaved` event를 구독

#### Public API와 내부 파일 규칙

각 context는 `index.ts`에서 외부로 공개할 것만 export한다. 다른 context는 내부 경로 import를 하지 않는다.

```text
packages/core/src/domains/billing/index.ts
  export type Entitlement
  export type BillingStatus
  export { canUsePlusFeature }
  export { createBillingUseCases }
```

허용:

```ts
import { canUsePlusFeature } from '@bobcart/core/domains/billing'
```

금지:

```ts
import { RevenueCatBillingGateway } from '@bobcart/mobile/domains/billing/infrastructure/revenuecat'
```

#### 기능 추가 절차

새 기능을 추가할 때는 아래 순서를 따른다.

1. context가 기존 bounded context에 속하는지, 새 context가 필요한지 결정한다.
2. domain model과 value object를 먼저 정의한다.
3. application use case와 port interface를 작성한다.
4. infrastructure adapter를 만든다.
5. presentation 화면/hook을 만든다.
6. 필요한 API contract와 event schema를 `packages/shared`에 추가한다.
7. 해당 context 테스트를 작성한다.
8. 다른 context를 수정해야 한다면 내부 import가 아니라 event, public contract, application use case로 연결한다.

#### 기능별 예시

회원가입/로그인:

```text
auth/domain: UserAccount, SessionStatus, AuthError
auth/application: signInWithPassword, signUpWithEmailPassword, signOut, refreshSession, deleteAccount
auth/ports: AuthProvider, ProfileRepository
auth/infrastructure: SupabaseAuthProvider
auth/presentation: LoginScreen, useSession, AuthGate
```

결제/구독:

```text
billing/domain: Entitlement, SubscriptionStatus, PaywallOffer
billing/application: loadOfferings, purchasePackage, restorePurchase, syncWebhookEntitlement
billing/ports: PaymentGateway, EntitlementRepository
billing/infrastructure: RevenueCatGateway, SupabaseEntitlementRepository
billing/presentation: PaywallScreen, RestorePurchaseButton, useEntitlement
```

알림:

```text
notifications/domain: NotificationPreference, NotificationTopic, ReminderSchedule
notifications/application: requestPushPermission, scheduleWeeklyReminder, sendBetaInviteEmail
notifications/ports: PushPermissionGateway, PushScheduler, EmailSender
notifications/infrastructure: ExpoPushGateway, ResendEmailSender
notifications/presentation: NotificationSettingsScreen, DealAlertToggle
```

위치 기반 할인:

```text
location/domain: SearchLocation, Postcode, StoreRegion
location/application: searchLocations, resolveDealRegions, saveStorePreference
deals/domain: Deal, DealWindow, DealBadge, DealMatchConfidence
deals/application: syncDealsForRegion, getCurrentDeals, matchDealsForShoppingList
deals/ports: DealsProvider, DealsRepository, ProductMatcher
deals/infrastructure: LicensedProviderAdapter, SupabaseDealsRepository
```

#### Shared Kernel 원칙

`shared-kernel`은 아주 작게 유지한다. 모든 context가 공통으로 써도 안전한 값만 둔다.

- `MoneyAud`
- `DateRange`
- `Postcode`
- `RetailerCode`
- `Result`
- `DomainError`
- `EntityId`

recipe, deal, subscription처럼 특정 기능 색깔이 강한 model은 shared-kernel에 넣지 않는다. 필요하면 해당 context의 public contract로 노출한다.

---

## 4. 기술 스택 상세 결정

### Architecture

| 영역 | 추천 |
|---|---|
| Architecture style | Domain-Driven Design + vertical slice modules |
| Module boundary | bounded context별 `domain/application/ports/infrastructure/presentation` 분리 |
| Shared business logic | `packages/core`의 순수 TypeScript domain/application layer |
| API contract | `packages/shared/contracts`에서 Zod schema와 DTO 관리 |
| Cross-domain communication | 직접 내부 import 대신 public API, application use case, domain event 사용 |
| Dependency rule | UI/infra는 domain을 알 수 있지만 domain은 UI/infra를 모름 |
| Test strategy | domain unit test, application use case test, adapter integration test를 context별로 분리 |

### Mobile

| 영역 | 추천 |
|---|---|
| Framework | React Native + Expo |
| Language | TypeScript |
| Navigation | Expo Router |
| Server state | TanStack Query |
| Local state | Zustand |
| Form/validation | React Hook Form + Zod |
| UI | Custom component system + lucide-react-native |
| Storage | Expo SecureStore, AsyncStorage |
| Build | EAS Build |
| Release | EAS Submit, TestFlight, Google Play Internal Testing |

### Backend/API

| 영역 | 추천 |
|---|---|
| Hosting | 모바일 MVP에서 서버 API가 필요해지는 시점에 Vercel 또는 Supabase Edge Functions 중 선택 |
| Web framework | 사용자용 웹앱은 Phase 2까지 보류. Next.js를 쓰더라도 MVP에서는 API route layer로만 사용 |
| API routes | Next.js Route Handlers 또는 Supabase Edge Functions |
| AI | Vercel AI SDK 또는 OpenAI SDK |
| Email | Resend |
| Webhook | RevenueCat, Stripe optional, Resend events optional |
| Admin | 웹 admin dashboard는 Phase 2. MVP에서는 DB seed, protected endpoint, 또는 수동 운영으로 최소화 |

### Database

| 영역 | 추천 |
|---|---|
| Database | Supabase Postgres |
| Auth | Supabase Auth |
| Security | Row Level Security from day 1 |
| File storage | Supabase Storage, share card image 저장 시 사용 |
| Migrations | Supabase CLI migration |
| Edge Functions | MVP에서는 필수 아님. Vercel API 우선 |

### Weekly Deals Data

| 영역 | 추천 |
|---|---|
| Upstream priority | 1) location-aware retailer/partner approved feed, 2) licensed grocery data provider with redistribution rights, 3) admin fallback import |
| Retailers | Coles, Woolworths, Aldi |
| Location input | current location permission 또는 suburb/postcode search |
| Store/region resolver | user location을 nearby store, postcode, catalogue/deal region으로 변환 |
| Sync runner | Vercel Cron + Next.js Route Handler + region batch sync |
| Storage | Supabase Postgres read-only public tables |
| Matching | ingredient dictionary + retailer product catalog + admin-approved aliases |
| User location | lat/lng는 일시적으로 region resolve에만 사용하고, 저장은 suburb/postcode/store preference 중심 |
| Display | item-level badge, deal source, valid until, last updated |
| Fallback | 자동 source 실패 지역만 admin import 또는 user report review로 보정 |
| Compliance | 무허가 scraping 금지, "guaranteed lowest price" 표현 금지 |

### Payments

| 상황 | 추천 |
|---|---|
| iOS/Android 디지털 구독 | RevenueCat + Apple/Google IAP |
| 웹에서 구독 판매 | RevenueCat Web Billing 또는 Stripe, 단 앱 심사 문구 주의 |
| physical goods, affiliate, coupons | Stripe 또는 외부 결제 가능 |
| MVP closed beta | 결제 없음, paywall mock으로 willingness-to-pay 측정 |

---

## 5. Supabase 데이터 모델 초안

### profiles

앱 사용자 기본 프로필. `auth.users`와 1:1 연결한다.

- id: uuid, primary key, references auth.users
- email: text
- country: text, default `AU`
- city_or_region: text, nullable
- home_postcode: text, nullable
- home_suburb: text, nullable
- created_at: timestamptz
- updated_at: timestamptz

### user_preferences

사용자의 기본 장보기/식단 설정.

- id: uuid
- user_id: uuid
- weekly_budget_aud: numeric
- household_type: text
- meals_per_week: integer
- preferred_stores: text[]
- deal_postcode: text, nullable
- deal_suburb: text, nullable
- allow_location_based_deals: boolean, default false
- deal_radius_km: numeric, default 10
- cuisine_preferences: text[]
- dietary_preferences: text[]
- cooking_setup: text[]
- spice_level: text
- created_at: timestamptz
- updated_at: timestamptz

### ingredients

재료 마스터 데이터.

- id: uuid
- canonical_name: text
- display_name_en: text
- display_name_ko: text
- category: text
- common_au_names: text[]
- pantry_likelihood: text
- restriction_flags: text[]
- created_at: timestamptz

### recipes

검수된 레시피 템플릿.

- id: uuid
- title: text
- cuisine_style: text
- base_servings: integer
- prep_time_minutes: integer
- cook_time_minutes: integer
- difficulty: text
- tags: text[]
- restriction_flags: text[]
- instructions: jsonb
- created_at: timestamptz

### recipe_ingredients

레시피와 재료 연결.

- id: uuid
- recipe_id: uuid
- ingredient_id: uuid
- quantity: numeric
- unit: text
- optional: boolean
- substitute_group: text

### price_observations

예상 가격 산정용 데이터. 실시간 최저가가 아니라 관측값이다.

- id: uuid
- ingredient_id: uuid
- store: text
- price_aud: numeric
- unit: text
- source: text
- observed_at: date
- confidence: text

### retailer_stores

Coles/Woolworths/ALDI의 실제 매장 또는 온라인 fulfilment 기준점을 저장한다. 위치별 카탈로그/스페셜이 다르기 때문에 `weekly_deals`를 단순 national 데이터로만 두지 않는다.

- id: uuid
- retailer: text, enum-like: `coles`, `woolworths`, `aldi`
- external_store_id: text, nullable
- store_name: text
- suburb: text
- postcode: text
- state: text
- latitude: numeric, nullable
- longitude: numeric, nullable
- online_region_code: text, nullable
- catalogue_region_code: text, nullable
- is_active: boolean
- source_type: text
- source_updated_at: timestamptz
- created_at: timestamptz
- updated_at: timestamptz

### deal_regions

사용자 위치를 retailer별 할인/카탈로그 지역으로 매핑하는 테이블. 같은 postcode라도 retailer마다 catalogue region 또는 fulfilment store가 다를 수 있으므로 별도 관리한다.

- id: uuid
- retailer: text
- region_code: text
- region_name: text, nullable
- state: text, nullable
- postcodes: text[]
- default_store_id: uuid, references retailer_stores, nullable
- valid_from: date, nullable
- valid_to: date, nullable
- is_active: boolean
- created_at: timestamptz
- updated_at: timestamptz

### user_store_preferences

사용자가 선택한 위치와 선호 매장을 저장한다. 정확한 주소는 MVP에서 저장하지 않고, 사용자가 선택한 suburb/postcode와 retailer별 store/region만 저장한다.

- id: uuid
- user_id: uuid
- retailer: text
- postcode: text
- suburb: text, nullable
- store_id: uuid, references retailer_stores, nullable
- deal_region_id: uuid, references deal_regions, nullable
- is_primary: boolean
- created_at: timestamptz
- updated_at: timestamptz

### deal_sync_targets

Cron이 매번 모든 postcode를 돌지 않도록 동기화 대상 지역 queue를 관리한다. 사용자가 검색한 지역, 주요 metro seed 지역, 최근 실패 지역을 우선순위로 둔다.

- id: uuid
- retailer: text
- deal_region_id: uuid, references deal_regions, nullable
- postcode: text, nullable
- priority: integer
- reason: text, 예: `active_user`, `metro_seed`, `recent_failure`, `admin_request`
- last_synced_at: timestamptz, nullable
- next_sync_after: timestamptz, nullable
- failure_count: integer, default 0
- is_active: boolean
- created_at: timestamptz
- updated_at: timestamptz

### retailer_products

Coles/Woolworths/ALDI 실제 상품 카탈로그를 표준화한 테이블. 같은 재료라도 브랜드, pack size, unit price가 다르므로 `ingredients`와 분리한다.

- id: uuid
- retailer: text, enum-like: `coles`, `woolworths`, `aldi`
- external_product_id: text, nullable
- product_name: text
- brand: text, nullable
- size_text: text, nullable
- unit_size: numeric, nullable
- unit: text, nullable
- category: text, nullable
- image_url: text, nullable
- product_url: text, nullable
- is_active: boolean
- created_at: timestamptz
- updated_at: timestamptz

### weekly_deals

이번 주 반값/특가/카탈로그 딜. 앱에서 직접 표시하는 핵심 데이터다.

- id: uuid
- retailer_product_id: uuid, references retailer_products
- retailer: text
- store_id: uuid, references retailer_stores, nullable
- deal_region_id: uuid, references deal_regions, nullable
- postcode: text, nullable
- suburb: text, nullable
- state: text, nullable
- deal_type: text, 예: `half_price`, `special`, `catalogue`, `super_saver`, `special_buys`, `down_down`
- deal_label: text, 예: `1/2 Price`, `Special`, `Special Buys`
- current_price_aud: numeric
- was_price_aud: numeric, nullable
- discount_percent: numeric, nullable
- unit_price_text: text, nullable
- valid_from: date
- valid_to: date
- region: text, nullable, legacy/display helper
- source_type: text, 예: `official_feed`, `partner_feed`, `licensed_provider`, `admin_fallback`
- source_url: text, nullable
- source_updated_at: timestamptz
- confidence: text, enum-like: `high`, `medium`, `low`
- status: text, enum-like: `active`, `expired`, `needs_review`, `rejected`
- raw_payload: jsonb, admin/debug only
- created_at: timestamptz
- updated_at: timestamptz

### ingredient_product_matches

BobCart 재료와 마트 상품을 연결하는 매칭 테이블. AI가 직접 가격을 단정하지 않도록 사람이 검수할 수 있는 구조를 둔다.

- id: uuid
- ingredient_id: uuid, references ingredients
- retailer_product_id: uuid, references retailer_products
- match_type: text, 예: `exact`, `substitute`, `brand_variant`, `size_variant`
- match_score: numeric
- approved: boolean
- notes: text, nullable
- created_at: timestamptz
- updated_at: timestamptz

### deal_sync_runs

주간 할인 데이터 수집/정규화 작업 로그.

- id: uuid
- retailer: text
- source_type: text
- sync_scope: text, 예: `national`, `postcode`, `store`, `deal_region`
- store_id: uuid, nullable
- deal_region_id: uuid, nullable
- postcode: text, nullable
- started_at: timestamptz
- finished_at: timestamptz, nullable
- status: text, 예: `success`, `partial`, `failed`
- inserted_count: integer
- updated_count: integer
- rejected_count: integer
- error_message: text, nullable
- metadata: jsonb
- raw_payload: jsonb, admin/debug only

### meal_plans

생성된 식단.

- id: uuid
- user_id: uuid
- weekly_budget_aud: numeric
- meals_count: integer
- estimated_total_aud: numeric
- price_confidence: text
- prompt_version: text
- generated_payload: jsonb
- created_at: timestamptz

### shopping_lists

식단 기반 장보기 리스트.

- id: uuid
- meal_plan_id: uuid
- user_id: uuid
- estimated_total_aud: numeric
- user_adjusted_total_aud: numeric
- created_at: timestamptz
- updated_at: timestamptz

### shopping_list_items

장바구니 item을 별도 테이블로 두면 각 재료별 할인 매칭, 체크 상태, 가격 수정, analytics가 훨씬 정확해진다. MVP에서 빠르게 시작해야 하면 `shopping_lists.items` jsonb로 시작할 수 있지만, 할인 표시 기능을 넣을 경우 이 테이블을 권장한다.

- id: uuid
- shopping_list_id: uuid, references shopping_lists
- user_id: uuid
- ingredient_id: uuid, nullable
- display_name: text
- quantity: numeric, nullable
- unit: text, nullable
- category: text
- preferred_retailer: text, nullable
- estimated_price_aud: numeric, nullable
- user_price_aud: numeric, nullable
- checked: boolean
- pantry_excluded: boolean
- best_deal_id: uuid, references weekly_deals, nullable
- deal_match_confidence: text, nullable
- deal_badge_snapshot: jsonb, nullable
- created_at: timestamptz
- updated_at: timestamptz

### feedback

AI 결과 품질 개선용 피드백.

- id: uuid
- user_id: uuid
- meal_plan_id: uuid
- rating: integer
- reason: text
- comment: text
- created_at: timestamptz

### subscriptions

RevenueCat entitlement 동기화 테이블.

- id: uuid
- user_id: uuid
- revenuecat_app_user_id: text
- entitlement: text
- status: text
- platform: text
- current_period_end: timestamptz
- updated_at: timestamptz

### RLS 원칙

- 사용자는 자기 `profiles`, `preferences`, `user_store_preferences`, `meal_plans`, `shopping_lists`, `feedback`, `subscriptions`만 읽고 수정할 수 있다.
- 사용자는 자기 `shopping_list_items`만 읽고 수정할 수 있다.
- `ingredients`, `recipes`, `price_observations`, `retailer_stores`, `deal_regions`, `retailer_products`, `weekly_deals`, `ingredient_product_matches`는 읽기 전용 공개 데이터로 운영하되, 쓰기는 service role 또는 admin만 허용한다.
- `deal_sync_targets`, `deal_sync_runs`는 admin/server 전용으로 운영한다.
- `deal_sync_runs.raw_payload`는 admin/server 전용으로 두고 모바일 클라이언트에는 노출하지 않는다.
- service role key는 절대 모바일 앱에 넣지 않는다.
- AI 생성 API, webhook, admin 작업은 Vercel server에서만 service role을 사용한다.

---

## 6. API 설계

### Mobile에서 직접 Supabase를 호출하는 영역

- 로그인/회원가입
- 사용자 프로필 조회
- 사용자 preference 저장
- 사용자가 선택한 suburb/postcode와 retailer store preference 저장
- 내 meal plan 목록 조회
- 내 shopping list 조회
- 현재 위치/선택 지역 기준 활성화된 weekly deals 조회
- feedback 저장

### Mobile에서 Vercel API를 호출하는 영역

AI, 결제 webhook, 이메일, 관리자 기능, 주간 할인 데이터 동기화처럼 secret key가 필요한 작업은 Vercel API를 통한다.

| Endpoint | Method | 목적 |
|---|---|---|
| `/api/meal-plans/generate` | POST | AI meal plan 생성 |
| `/api/meal-plans/regenerate` | POST | 조건 변경 후 재생성 |
| `/api/shopping-lists/reprice` | POST | 사용자 가격 수정 후 총액 재계산 |
| `/api/shopping-lists/match-deals` | POST | 장보기 리스트 item과 현재 weekly deals 매칭 |
| `/api/locations/search` | GET | suburb/postcode 검색과 후보 지역 반환 |
| `/api/deals/resolve-region` | POST | lat/lng 또는 postcode를 retailer별 store/deal region으로 변환 |
| `/api/deals/current` | GET | 사용자의 location/store/deal region 기준 현재 활성 딜 조회 |
| `/api/cron/deals-sync` | GET | Vercel Cron으로 active region batch 주간 할인 데이터 동기화 |
| `/api/admin/deals/import` | POST | 자동 source 실패 지역의 승인된 fallback import, admin only |
| `/api/admin/deals/review` | POST | 낮은 confidence 매칭 승인/거절 |
| `/api/share-cards/create` | POST | share card 이미지 생성/저장 |
| `/api/feedback` | POST | 피드백 저장 및 내부 알림 |
| `/api/revenuecat/webhook` | POST | 구독 상태 동기화 |
| `/api/email/waitlist` | POST | waitlist/베타 초대 이메일 |
| `/api/admin/import-recipes` | POST | 레시피 CSV import, admin only |

### AI generation 규칙

- 입력은 Zod schema로 검증한다.
- 출력은 JSON schema로 강제한다.
- 모든 생성 결과에 `estimated`, `confidence`, `disclaimer`를 포함한다.
- prompt_version을 저장해서 결과 품질을 추적한다.
- allergy, religion, diet 관련 문구는 확정 판정처럼 쓰지 않는다. `contains`, `likely contains`, `needs check`처럼 표시한다.
- weekly deals는 AI가 임의로 만들지 않는다. Supabase에 저장된 `weekly_deals`와 승인된 `ingredient_product_matches`만 context로 사용한다.

---

## 7. 주간 할인 데이터 연동 설계

### 현실 판단

Coles, Woolworths, Aldi 모두 소비자용 웹/앱에서 주간 스페셜과 카탈로그를 제공하지만, 위치/매장/우편번호에 따라 할인 품목과 가격이 달라질 수 있다. 따라서 BobCart는 national weekly deals 하나만 저장하는 방식으로는 충분하지 않다. 사용자의 현재 위치 또는 suburb/postcode 검색값을 기준으로 해당 retailer의 store/deal region을 찾고, 그 지역 기준의 active deal만 장바구니에 연결해야 한다.

동시에 안정적으로 외부 앱이 자유롭게 쓰는 공개 product/pricing API를 MVP 전제로 넣지 않는다. 특히 Woolworths 약관은 robot/spider/site retrieval 사용을 제한하고, ALDI legal notice도 automated access와 site data exploit을 제한한다. Coles도 웹사이트 콘텐츠 사용은 개인 목적 중심이고 별도 동의 없는 복제/재배포에 제약이 있다.

따라서 BobCart는 `무허가 scraper`나 앱 클라이언트 직접 수집을 제품 핵심 인프라로 만들지 않는다. 대신 서버에 자체 `Location-based Deals Adapter API`를 만들고, 이 API가 허가된 source를 retailer별 adapter로 연결한다. 수동 CSV는 주 데이터 방식이 아니라 자동 source 실패 지역을 보정하는 admin fallback으로만 둔다.

데이터 출처 우선순위:

1. Location-aware retailer/partner approved feed: 가장 안전하다. Coles/Woolworths/ALDI 또는 승인된 파트너로부터 postcode, store, catalogue region 기준 feed/API를 받는 방식이다.
2. Licensed grocery data provider: 위치별 가격/프로모션 데이터 재배포 권리가 계약서에 명시된 제3자 데이터 제공사를 사용한다.
3. Retailer affiliate/partner programme: 상품 deep link, 일부 프로모션, campaign feed를 받을 수 있으면 할인 표시와 제휴 수익을 함께 검토한다. 단, 전체 가격 API를 대체한다고 가정하지 않는다.
4. Admin fallback import: 자동 source가 실패한 postcode/region만 제한적으로 보정한다. 주간 전체 운영을 사람이 입력하는 방식으로 설계하지 않는다.
5. User-reported price/deal: 사용자가 딜 누락/오류를 신고하고 admin이 승인한다. 자동 공개 전 검수한다.

### 위치 기반 데이터 처리 원칙

- 사용자는 현재 위치 권한을 허용하거나 suburb/postcode를 검색한다.
- 모바일 앱은 정확한 주소를 저장하지 않는다. lat/lng는 `/api/deals/resolve-region` 호출에만 사용하고, 저장은 suburb/postcode/store preference 중심으로 한다.
- 서버는 location을 retailer별 `retailer_stores`와 `deal_regions`로 변환한다.
- 같은 postcode라도 retailer마다 store, delivery fulfilment region, catalogue region이 다를 수 있으므로 retailer별 mapping을 따로 저장한다.
- 앱은 사용자가 선택한 region 기준의 active deal만 보여준다.
- 위치별 source가 없으면 national/default deal을 낮은 우선순위로 보여주거나 "지역 확인 필요"로 표시한다.

### 동기화 주기

- Coles: 카탈로그/Top Specials는 보통 Wed-Tue 기준으로 보고, Super Specials는 Fri-Thu 기준으로 별도 갱신한다. local store 선택에 따라 weekly specials가 달라질 수 있으므로 store/deal region 기준 sync가 필요하다.
- Woolworths: 주간 specials는 보통 화요일 자정 또는 각 offer 조건 기준으로 종료된다. offer별 valid date를 저장한다.
- Aldi: catalogues와 Special Buys는 suburb/postcode 기반 catalogue와 Wednesday/Saturday drop을 고려한다.
- Vercel Cron은 production deployment에서만 실행되므로 preview에서는 제한된 test region과 admin fallback import로 테스트한다.
- Vercel Cron schedule은 UTC 기준으로 관리하고, 앱 내부에서는 Australia/Sydney timezone으로 valid window를 계산한다. AEST/AEDT 차이 때문에 "매일 06:00 Sydney time 실행 후 오늘이 sync 대상 요일인지 판단"하는 방식이 안전하다.
- Cron은 모든 호주 postcode를 매번 돌리지 않는다. 사용자 activity가 있는 active region, 주요 metro seed region, 최근 실패 region을 batch queue로 나눠 동기화한다.

### 데이터 처리 흐름

```text
User current location 또는 suburb/postcode search
  -> /api/deals/resolve-region
  -> retailer_stores / deal_regions 매핑
  -> /api/cron/deals-sync region batch
  -> approved location-aware source 또는 licensed provider 호출
  -> normalize retailer product fields
  -> upsert retailer_products
  -> upsert weekly_deals with store_id/deal_region_id/postcode/state
  -> match ingredient_product_matches
  -> flag low-confidence matches for admin review
  -> mobile reads active local deals from cached /api/deals/current
  -> shopping list item shows badge when best_deal_id exists
```

Fallback 흐름:

```text
자동 source 실패 또는 특정 region 누락
  -> deal_sync_runs에 failed/partial 기록
  -> admin dashboard에 region별 missing data queue 표시
  -> /api/admin/deals/import로 해당 region만 보정
  -> user report와 admin review로 confidence 보강
```

### 데이터베이스 연결 상세

Weekly deals 기능은 레시피/재료 DB 위에 상품/딜 레이어를 추가하는 구조로 만든다. `ingredients`는 "양파, 두부, 닭다리살" 같은 요리 재료이고, `retailer_products`는 "Coles Brown Onion 1kg", "Woolworths Macro Firm Tofu 450g", "ALDI Chicken Thigh Fillets 1kg" 같은 실제 판매 상품이다. 둘을 직접 합치면 같은 재료의 브랜드, 용량, 단위 가격, 지역별 판매 여부를 관리하기 어렵기 때문에 분리한다.

핵심 관계:

```text
user location / postcode
  -> retailer_stores / deal_regions
  -> weekly_deals
ingredients
  -> ingredient_product_matches
  -> retailer_products
  -> weekly_deals
  -> shopping_list_items.best_deal_id / deal_badge_snapshot
```

테이블 역할:

- `retailer_stores`: retailer별 매장, postcode, state, 좌표, online/catalogue region code를 저장한다.
- `deal_regions`: postcode/suburb를 retailer별 catalogue/deal region으로 묶는다.
- `user_store_preferences`: 사용자가 선택한 suburb/postcode와 retailer별 선호 store/region을 저장한다.
- `deal_sync_targets`: Cron이 동기화할 active region queue를 관리한다.
- `retailer_products`: retailer별 표준 상품 카탈로그. 외부 product id, 상품명, 브랜드, pack size, product URL, image URL을 저장한다.
- `weekly_deals`: 이번 주 활성 딜. 상품, retailer, deal type, current/was price, 유효 기간, store_id, deal_region_id, postcode/state, 출처, confidence를 저장한다.
- `ingredient_product_matches`: BobCart 재료와 retailer 상품의 매칭. exact/substitute/brand variant/size variant를 구분하고 admin 승인 상태를 둔다.
- `deal_sync_runs`: Vercel Cron 또는 admin fallback import 실행 로그. retailer, sync_scope, store_id, deal_region_id, postcode, 성공/실패, inserted/updated/rejected count, 오류 메시지, source metadata를 저장한다.
- `shopping_list_items`: 사용자의 장바구니 item. 매칭된 딜이 있으면 `best_deal_id`, `deal_match_confidence`, `deal_badge_snapshot`을 저장해서 나중에 딜이 만료되어도 사용자가 본 당시의 badge와 가격 근거를 audit할 수 있다.

`deal_badge_snapshot` 예시:

```json
{
  "retailer": "coles",
  "deal_type": "half_price",
  "deal_label": "1/2 Price",
  "product_name": "Example Product 500g",
  "postcode": "2000",
  "deal_region_code": "nsw-sydney-metro",
  "current_price_aud": 3.5,
  "was_price_aud": 7.0,
  "valid_to": "2026-06-16",
  "source_updated_at": "2026-06-10T00:00:00Z",
  "confidence": "high"
}
```

연동 규칙:

1. `/api/deals/resolve-region`이 사용자 lat/lng 또는 suburb/postcode를 retailer별 store/deal region으로 변환한다.
2. `/api/cron/deals-sync`가 active region batch를 읽고 허가된 location-aware feed 또는 licensed provider를 호출한다.
3. 상품명, 브랜드, pack size, retailer id를 정규화해서 `retailer_products`에 upsert한다.
4. store/region/postcode, 유효 기간, deal label을 정규화해서 `weekly_deals`에 upsert한다.
5. `ingredient_product_matches`에서 승인된 매칭만 앱 표시 후보로 사용한다.
6. `/api/shopping-lists/match-deals`가 사용자 장바구니의 `ingredient_id`, preferred stores, selected store/deal region, half-price only 설정을 기준으로 현재 활성 딜을 찾는다.
7. 가장 좋은 딜 1개를 `shopping_list_items.best_deal_id`에 저장하고, 화면 표시용 값은 `deal_badge_snapshot`에 함께 저장한다.
8. 딜이 만료되거나 confidence가 낮으면 badge를 숨기거나 "비슷한 상품" 또는 "지역 확인 필요"로 낮춰 표시한다.

이 구조의 목적은 "지금 가장 싼 가격 보장"이 아니라 "이번 주 확인 가능한 할인 후보를 장보기 리스트에 연결"하는 것이다. 따라서 checkout 가격, 재고, 지역별 가격 차이는 항상 사용자에게 확인시키는 UX가 필요하다.

### 장바구니 표시 UX

Shopping list item row에는 아래 정보를 표시한다.

- Badge: `1/2 Price`, `Special`, `Special Buys`, `Super Saver`
- Retailer label: Coles, Woolworths, Aldi
- Price: current price, was price가 있을 때만 saving 표시
- Valid until: `Ends Tue`, `Ends Sat`, 또는 날짜
- Location scope: selected postcode/suburb 또는 retailer store
- Confidence label: exact match면 일반 badge, 낮은 confidence면 `비슷한 상품`
- Disclosure: `가격/재고는 매장, 지역, checkout 시점에 따라 달라질 수 있음`

사용자가 item을 누르면 deal detail bottom sheet를 연다.

- 상품명, 브랜드, pack size
- 어느 재료와 매칭됐는지
- source, last updated
- 적용 위치: postcode/suburb/store/deal region
- "이 딜이 아니에요" 신고 버튼
- 대체재가 더 싸면 "이 상품으로 바꾸기" 버튼

### 매칭 로직

1. `shopping_list_items.ingredient_id`를 기준으로 승인된 `ingredient_product_matches`를 찾는다.
2. 현재 날짜와 사용자의 selected store/deal region/postcode에 맞는 `weekly_deals`만 가져온다.
3. 사용자의 preferred stores와 실제 nearby store를 우선한다.
4. store-level deal이 있으면 region-level보다 우선하고, region-level이 없으면 national/default deal을 낮은 우선순위로 둔다.
5. 여러 딜이 있으면 saving percent, current price, location specificity, match confidence 순으로 정렬한다.
6. exact match가 없으면 substitute match를 보여주되 "비슷한 상품"으로 표시한다.
7. allergy/diet restriction과 충돌할 수 있는 상품은 badge보다 warning을 우선한다.

### 앱 설정 추가

Onboarding 또는 Settings에 아래 항목을 추가한다.

- Preferred stores: Coles, Woolworths, Aldi, Asian grocer
- Location permission: 현재 위치로 주변 store/deal region 찾기
- Location search: suburb/postcode 검색으로 지역 선택
- Saved shopping area: 정확한 주소가 아니라 suburb/postcode/store preference 수준
- Deal preference: half-price only, specials 포함, Aldi Special Buys 포함
- Deal alerts: push/email은 public beta 이후
- Data disclaimer 동의: 가격과 재고는 checkout에서 확인해야 함

### 자동 동기화 운영 전략

- MVP는 Sydney/Melbourne/Brisbane 등 active metro region부터 시작하고, 사용자가 검색한 postcode를 active region queue에 추가한다.
- `deal_sync_runs`에서 retailer, region, 실행 시각, 성공/실패, 데이터 수량을 추적한다.
- source 실패가 반복되는 region은 앱에 "할인 데이터 갱신 지연" 상태를 보여주고 admin queue에 올린다.
- `/api/deals/current`는 location key로 캐시한다. 예: `retailer:postcode:week`.
- 오래된 딜은 `valid_to`가 지나면 자동 숨김 처리하고, 만료 후에도 analytics/audit용 record는 유지한다.

### 정책 및 리스크 관리

- "real-time price", "lowest price guaranteed", "always cheapest" 같은 문구를 쓰지 않는다.
- 할인 claim은 `weekly_deals.source_updated_at`, `valid_to`, `was_price_aud`가 있을 때만 표시한다.
- 무허가 automated scraping, reverse-engineered private API, retailer account 자동 로그인 수집은 MVP에서 제외한다.
- 정확한 주소나 GPS 좌표를 장기 저장하지 않는다. 저장이 필요한 경우 사용자의 명시적 동의와 privacy policy 반영이 선행되어야 한다.
- retailer별 logo, 이미지, 상품 사진 사용은 데이터 계약/브랜드 사용권을 확인한 뒤 확대한다.
- admin dashboard에서 source, valid date, confidence, rejection reason을 볼 수 있게 한다.
- 법무/파트너 검토 전에는 retailer logo 사용을 최소화하고 텍스트 retailer name 중심으로 표시한다.

### 필요한 환경변수

- `CRON_SECRET`: Vercel Cron endpoint 보호용. Authorization header 검증에 사용한다.
- `DEALS_SOURCE_PROVIDER`: `partner`, `licensed_provider`, `admin_fallback` 중 현재 source 구분.
- `DEALS_PROVIDER_API_KEY`: 허가된 외부 provider를 붙일 때만 사용한다.
- `DEALS_REGION_SYNC_BATCH_SIZE`: Cron 1회 실행에서 처리할 active region 수.
- `DEALS_DEFAULT_COUNTRY`: `AU`.
- `DEALS_ADMIN_IMPORT_TOKEN`: admin fallback import 보호용.
- `LOCATION_PROVIDER_API_KEY`: 지도/geocoding provider를 사용할 경우에만 사용한다.
- `SUPABASE_SERVICE_ROLE_KEY`: Vercel server에서만 사용하고 모바일 앱에는 절대 넣지 않는다.
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: 모바일/웹 public client용.

### 성공 지표

- shopping list 중 할인 badge가 붙은 item 비율
- location-resolved user 비율
- active region sync success rate
- badge tap rate
- "이 상품으로 바꾸기" 전환율
- user-reported incorrect deal rate
- postcode/region별 expired deal 노출 건수
- source failure 후 admin fallback 처리 시간
- expired deal 노출 0건

---

## 8. 결제 및 구독 설계

### 추천 결제 시스템

BobCart는 모바일 앱 중심이고 Plus 기능이 앱 안의 디지털 기능이므로 RevenueCat을 추천한다.

RevenueCat을 쓰는 이유:

- Apple StoreKit, Google Play Billing을 직접 모두 구현하지 않아도 된다.
- iOS/Android 구독 상태를 하나의 entitlement로 관리할 수 있다.
- restore purchase, renewal, cancellation, grace period, webhook 처리를 단순화한다.
- 나중에 웹 결제를 붙일 때도 같은 entitlement 모델을 유지할 수 있다.

### 구독 상품

| 상품 | 가격 | 출시 시점 |
|---|---:|---|
| Free | A$0 | MVP부터 |
| Plus Monthly | A$4.99/month | Public beta 후 |
| Plus Annual | A$39.99/year | Public beta 후 |
| Founder Annual | A$29.99/year | 초기 1,000명 |
| Household | A$7.99/month 또는 A$69.99/year | Retention 검증 후 |

### Free 제한

- 주 1회 AI weekly meal plan
- 한 번에 최대 5 meals
- 저장 식단 3개
- 기본 shopping list
- 기본 share card, watermark 포함
- 월 10회 recipe edit/regenerate

### Plus 기능

- 월 30개 weekly meal plan
- 월 100회 recipe edit/regenerate
- 무제한 저장
- leftovers rescue
- couple/share house mode
- store split list 고급 옵션
- cheapest substitute
- high protein/vegetarian/allergen filter
- share card watermark 제거

### 결제 구현 순서

1. MVP/closed beta에서는 결제 없이 `subscriptions` 테이블과 feature flag만 만든다.
2. Public beta에서 paywall mock을 넣고 클릭률을 측정한다.
3. App Store Connect와 Google Play Console에 구독 상품을 생성한다.
4. RevenueCat에서 iOS/Android app, products, offerings, entitlement를 연결한다.
5. 모바일 앱에 RevenueCat SDK를 붙인다.
6. Vercel에 RevenueCat webhook endpoint를 만들고 Supabase `subscriptions`에 동기화한다.
7. 실제 결제는 TestFlight/Play Internal Testing에서 sandbox purchase로 검증한다.
8. 정식 출시 전 restore purchase, cancellation, expired subscription, billing retry를 테스트한다.

### Stripe 사용 판단

- 앱 안의 Plus 구독 unlock에는 Stripe 직접 사용을 권장하지 않는다.
- 웹 landing에서 B2B, creator pack, physical/off-app service를 판매한다면 Stripe 사용 가능성이 있다.
- 웹 구독을 열 경우 앱 안에서 외부 결제 CTA를 어떻게 보여줄지 App Store/Google Play 정책을 출시 직전 다시 확인한다.

---

## 9. 이메일 설계

### Resend 사용 영역

- waitlist signup confirmation
- beta invite
- weekly meal plan reminder
- feedback received confirmation
- account/security notification, 필요 시
- founder annual launch email

### MVP 이메일 정책

- 처음에는 marketing email을 과하게 보내지 않는다.
- unsubscribe 링크를 포함한다.
- 사용자 동의 없이 promotional email을 보내지 않는다.
- Supabase Auth magic link는 기본 이메일로 시작하고, 브랜딩/전달률 개선이 필요할 때 Resend SMTP 또는 별도 transactional flow를 붙인다.

---

## 10. 12주 구축 스케줄

### Phase 0: 준비 셋업

기간: 2026-05-23 - 2026-05-24

목표:

- 앱 개발에 필요한 계정, 저장소, 문서, 기술 결정을 확정한다.

작업:

#### 지금 바로 할 항목

- GitHub repository 정리: 현재 변경 상태, branch 기준, 커밋 단위를 정리한다.
- VS Code workspace 설정: 모바일 앱을 바로 실행하고 편집할 수 있게 한다.
- Node.js와 Expo 개발 실행 확인: 로컬 emulator/simulator에서 빈 모바일 앱이 열리는지만 확인한다.
- 앱 이름 임시 확정: 화면에 표시할 이름은 `BobCart`로 시작한다.
- bundle id와 package name 초안 작성: 실제 등록 전까지 `com.bobcart.app` 같은 임시 기준을 둔다.

#### Week 2, 로그인/저장 기능 시작 전에 할 항목

- Supabase project 생성
- Supabase CLI 설치 확인
- Supabase 연결 테스트

#### Week 3-5, AI/deals/email 기능을 실제로 붙일 때 할 항목

- 서버 API 배포 방식 확정: Vercel/Next.js Route Handlers 또는 Supabase Edge Functions 중 선택한다.
- Resend account 생성: waitlist, feedback, transactional email을 실제 발송할 때 만든다.

#### 내부 베타 빌드 직전에 할 항목

- EAS CLI 설치 확인
- Apple Developer Program 가입 여부 확인: TestFlight 배포 준비 시점에 확인한다.
- Google Play Console 가입 여부 확인: Android internal/closed testing 준비 시점에 확인한다.
- Sentry account 생성: 외부 테스터가 앱을 쓰기 전에 crash/error 추적을 붙인다.
- PostHog account 생성: 외부 테스터가 앱을 쓰기 전에 onboarding, generate, shopping-list funnel만 측정한다.

#### 결제 검증 직전에 할 항목

- RevenueCat account 생성: paywall mock 이후 실제 entitlement, restore purchase, Apple/Google 구독 테스트가 필요할 때 만든다.

산출물:

- 기술 스택 결정표
- `.env.example`
- 앱 package naming convention

완료 기준:

- 로컬에서 빈 Expo 앱이 iOS simulator 또는 Android emulator에서 실행된다.
- Phase 0에서는 Supabase, EAS, App Store, Google Play, Resend, RevenueCat, Sentry, PostHog 계정을 만들지 않아도 된다.

### Week 1: 프로젝트 골격 구축

기간: 2026-05-25 - 2026-05-31

목표:

- mobile/shared/supabase 기본 구조를 만든다. 사용자용 웹앱 구조는 만들지 않는다.

작업:

- `apps/mobile` Expo TypeScript 프로젝트 생성
- `packages/shared` 생성
- `packages/core` 생성
- bounded context별 기본 폴더 생성: `auth`, `onboarding`, `location`, `deals`, `meal-planning`, `shopping-list`, `billing`, `notifications`, `feedback`, `analytics`
- 각 context에 `domain`, `application`, `ports`, `infrastructure`, `presentation` 계층 규칙 적용
- `shared-kernel` 기본 타입 정의: `MoneyAud`, `DateRange`, `Postcode`, `RetailerCode`, `Result`, `DomainError`
- Expo Router 적용
- ESLint, Prettier, TypeScript 설정
- context 내부 경로 import 금지 규칙을 lint/import rule 또는 코드리뷰 체크리스트에 추가
- 환경변수 관리 방식 확정
- 기본 디자인 토큰 정의
- 앱 기본 화면: onboarding placeholder, home placeholder

완료 기준:

- 모바일 앱이 개발 모드에서 열린다.
- `packages/core`의 순수 TypeScript module을 mobile에서 import할 수 있다.
- 공통 타입을 mobile과 서버 API에서 재사용할 수 있는 형태로 정리되어 있다.

### Week 2: Supabase Auth와 기본 데이터

기간: 2026-06-01 - 2026-06-07

목표:

- 로그인, 프로필, preference 저장 흐름을 완성한다.

작업:

- Supabase project 생성
- Supabase CLI 설치 확인
- Supabase 연결 테스트
- Supabase migration 구조 생성
- `profiles`, `user_preferences` 테이블 생성
- RLS policy 작성
- Supabase Auth 연결
- 현재 개발 단계: email + password 회원가입/로그인
- 추후 보안 단계: 회원가입 후 send code email 확인 화면 연결
- 기존 OTP/magic-link deep link 로그인은 모바일 redirect 안정화 이후 재검토
- `auth` context 구현: `AuthProvider`, `ProfileRepository`, `signInWithPassword`, `signUpWithEmailPassword`, `signOut`, `refreshSession`
- `onboarding` context 구현: preference value object, save/load use case
- Apple/Google login 준비
- preference form 저장/불러오기
- preferred stores, location permission, suburb/postcode search, deal preference 필드 추가
- `user_store_preferences` 저장 흐름 설계
- seed data import 준비

완료 기준:

- 사용자가 로그인하고 preference를 저장할 수 있다.
- 다른 사용자의 preference를 읽을 수 없다.
- RLS 테스트 쿼리가 통과한다.

### Week 3: 레시피/재료 데이터 import

기간: 2026-06-08 - 2026-06-14

목표:

- 기존 recipe CSV와 위치 기반 할인 데이터 schema를 Supabase에서 쓸 수 있는 형태로 옮긴다.

작업:

- `ingredients`, `recipes`, `recipe_ingredients`, `price_observations` 테이블 생성
- `retailer_stores`, `deal_regions`, `deal_sync_targets`, `retailer_products`, `weekly_deals`, `ingredient_product_matches`, `deal_sync_runs` 테이블 생성
- `recipes`, `deals`, `location` context의 domain/application/ports 초안 작성
- `final data/final_recipes_master.csv` import script 작성
- dietary/restriction flags 정리
- ingredient category normalize
- price observation seed 데이터 작성
- Coles/Woolworths/ALDI location-aware deals adapter interface 정의
- Sydney/Melbourne/Brisbane test region seed 작성
- `/api/locations/search`와 `/api/deals/resolve-region` skeleton 구현
- `/api/cron/deals-sync` region batch skeleton과 `CRON_SECRET` 검증 구현
- admin fallback import endpoint 초안

완료 기준:

- 앱에서 레시피/재료 목록을 조회할 수 있다.
- 최소 100개 recipe template과 150개 ingredient가 들어간다.
- restriction label이 누락된 항목은 `needs check`로 표시된다.
- retailer store/deal region sample data가 Supabase에서 조회된다.
- 무허가 scraping 없이 location resolve, region sync, normalize 흐름이 동작한다.
- Cron endpoint가 인증 없이는 실행되지 않는다.

### Week 4: Onboarding UX 구축

기간: 2026-06-15 - 2026-06-21

목표:

- 사용자가 60초 안에 meal plan 조건을 입력할 수 있게 한다.

작업:

- 예산 선택 화면
- 식사 수/인원 선택 화면
- 마트 선택 화면
- cuisine/taste 선택 화면
- 식단 제한/알러지 선택 화면
- 조리 환경 선택 화면
- 현재 위치 권한 요청 화면
- suburb/postcode 검색 화면
- retailer별 nearby store/deal region 선택 화면
- 할인 표시 설정: half-price only, specials 포함, Aldi Special Buys 포함
- preference summary screen
- form validation

완료 기준:

- 신규 사용자가 onboarding을 완료하고 home으로 이동한다.
- 입력값이 Supabase에 저장된다.
- 선택한 suburb/postcode와 retailer store preference가 저장된다.
- 앱 재실행 후에도 preference가 유지된다.

### Week 5: AI Meal Plan API

기간: 2026-06-22 - 2026-06-28

목표:

- Vercel API에서 AI meal plan을 생성하고 Supabase에 저장한다.

작업:

- `/api/meal-plans/generate` 구현
- `meal-planning` context의 `GenerateMealPlan` use case 구현
- AI provider는 `MealPlanGeneratorPort` 뒤에 둔다.
- 입력 Zod schema 작성
- 출력 JSON schema 작성
- prompt template v1 작성
- recipe/ingredient/price context retrieval
- active weekly deals context retrieval, 단 사용자의 selected location/store/region과 승인된 deal만 사용
- estimated total 계산
- prompt_version 저장
- AI 실패 시 fallback template response 제공

완료 기준:

- 앱에서 generate 버튼을 누르면 meal plan이 생성된다.
- 생성 결과가 `meal_plans`에 저장된다.
- AI 응답 실패 시 사용자에게 재시도 가능한 상태가 표시된다.

### Week 6: Meal Plan 결과 화면

기간: 2026-06-29 - 2026-07-05

목표:

- 생성 결과를 사용자가 바로 이해하고 저장할 수 있게 한다.

작업:

- meal plan result screen
- estimated total card
- price per serve 표시
- recipe cards
- difficulty/time/spicy/protein labels
- regenerate action
- save action
- allergy/restriction warning banner
- plan history screen

완료 기준:

- 사용자가 생성된 식단을 저장하고 다시 열 수 있다.
- estimated price와 disclaimer가 명확히 보인다.
- 메뉴별 제한 태그가 표시된다.

### Week 7: Smart Shopping List

기간: 2026-07-06 - 2026-07-12

목표:

- meal plan을 실제 장보기 리스트로 전환한다.

작업:

- `shopping_lists` 테이블 생성
- `shopping_list_items` 테이블 생성
- `shopping-list` context의 `CreateShoppingList`, `ApplyDealMatch`, `UpdateItemPrice`, `TogglePantryExcluded` use case 구현
- meal plan to shopping list 변환 로직
- 카테고리별 grouping
- store split grouping
- selected location/store/region 기준 weekly deals 매칭 로직
- item row에 `1/2 Price`, `Special`, `Special Buys` badge 표시
- deal detail bottom sheet
- "이 딜이 아니에요" 신고 버튼
- pantry exclusion checkbox
- user price edit
- estimated total 자동 업데이트
- checked item 상태 저장

완료 기준:

- 사용자가 장보기 리스트를 체크하면서 사용할 수 있다.
- 선택한 지역에서 할인 상품이면 장바구니 item에 이번 주 딜 badge가 표시된다.
- 낮은 confidence match는 "비슷한 상품"으로 표시된다.
- 가격 수정 시 총액이 업데이트된다.
- pantry item 제외 시 총액과 리스트가 업데이트된다.

### Week 8: Substitution Engine

기간: 2026-07-13 - 2026-07-19

목표:

- BobCart의 차별점인 "더 싸게/더 구하기 쉽게" 기능을 만든다.

작업:

- substitute group schema 정리
- `shopping-list`와 `meal-planning` 사이의 대체재 contract 정의
- ingredient substitution rules 작성
- "make it cheaper" action
- "make it available" action
- 이번 주 할인 상품으로 바꾸기 action
- dietary substitution action
- AI regenerate with substitution constraints
- 변경 전/후 가격 차이 표시

완료 기준:

- 비싼 재료를 누르면 대체재를 볼 수 있다.
- 대체 후 shopping list와 estimated total이 갱신된다.
- 할인 상품 대체 시 source와 valid date가 같이 보인다.
- 식단 제한과 충돌하는 대체재는 추천하지 않는다.

### Week 9: Share, Feedback, Analytics

기간: 2026-07-20 - 2026-07-26

목표:

- 공유와 학습 루프를 만든다.

작업:

- share card design
- image export 또는 native share flow
- feedback modal
- rating/reason/comment 저장
- analytics event 정의
- `feedback` context와 `analytics` context 분리
- analytics는 다른 context 내부 구현을 import하지 않고 public event만 받도록 설계
- PostHog 또는 Firebase Analytics 연결
- Sentry 연결

핵심 이벤트:

- onboarding_started
- onboarding_completed
- meal_plan_generated
- meal_plan_saved
- shopping_list_opened
- price_edited
- deal_badge_viewed
- deal_card_tapped
- deal_match_reported
- deal_substitution_applied
- substitution_applied
- share_card_created
- feedback_submitted
- paywall_viewed
- paywall_clicked

완료 기준:

- 사용자 행동 이벤트가 analytics dashboard에 들어온다.
- 앱 오류가 Sentry에 기록된다.
- share card를 외부 앱으로 공유할 수 있다.

### Week 10: Beta 준비와 정책 문서

기간: 2026-07-27 - 2026-08-02

목표:

- closed beta를 배포할 수 있는 상태로 만든다.

작업:

- privacy policy 초안
- terms 초안
- price estimate disclaimer
- weekly deals/source disclaimer
- retailer data rights 체크리스트
- allergy/nutrition disclaimer
- `billing` context skeleton: entitlement, offering, paywall access rule, RevenueCat port
- `notifications` context skeleton: notification preference, push permission port, email sender port
- app store screenshots 초안
- TestFlight build
- Google Play Internal Testing build
- beta feedback form
- bug bash

완료 기준:

- iOS TestFlight build 설치 가능
- Android internal testing build 설치 가능
- 앱 안에서 privacy/terms를 볼 수 있다.
- 베타 사용자 20명 이상에게 배포 가능하다.

### Week 11: Closed Beta

기간: 2026-08-03 - 2026-08-09

목표:

- 실제 사용자 50명에게 핵심 흐름을 검증한다.

작업:

- beta invite email 발송
- activation/retention 측정
- 생성 품질 리뷰
- 잘못된 가격/재료 신고 수집
- onboarding drop-off 분석
- AI prompt 개선
- 심각한 UX 버그 수정

완료 기준:

- activation 70% 이상
- week 1 retention 30% 이상
- 첫 meal plan 생성 60초 이하
- share card 외부 공유 20건 이상

### Week 12: Public Beta Launch

기간: 2026-08-10 - 2026-08-12  
버퍼 및 안정화: 2026-08-13 - 2026-08-16

목표:

- 공개 베타로 전환하고 유료화 검증을 시작한다.

작업:

- public beta landing page 오픈
- referral/waitlist flow
- paywall mock
- Plus feature preview
- launch content 업로드
- Reddit/community soft launch
- app performance 점검
- crash-free rate 점검

완료 기준:

- 가입자 또는 waitlist 1,000명 목표
- WAU 300명 목표
- generated meal plans 1,500개 목표
- willingness-to-pay survey 100건 목표

---

## 11. 개발 워크플로우

### 브랜치 전략

- `main`: production stable
- `develop`: beta integration
- `feature/*`: 기능 단위 작업
- `fix/*`: 버그 수정

### 작업 순서

1. 이슈 또는 작업 단위 정의
2. 해당 작업이 속한 bounded context 결정
3. domain model, value object, domain event 먼저 작성
4. application use case와 port interface 작성
5. shared contract/Zod schema/test 작성
6. Supabase migration 작성
7. infrastructure adapter 구현
8. source/data rights와 location data privacy 확인
9. location/store/region resolver 구현, 해당 기능을 건드린 경우
10. API route handler는 얇게 만들고 application use case만 호출
11. 모바일 presentation 화면/hook 구현
12. analytics event 연결
13. error/loading/empty state 추가
14. iOS/Android 양쪽 수동 테스트
15. PR review에서 context boundary 확인
16. Expo build 확인. 서버 API를 건드린 경우에만 server/API preview 확인

### DDD 코드 리뷰 체크리스트

- 새 코드가 정확한 bounded context 안에 들어갔는가?
- `domain` 계층이 React, Expo, Supabase, Vercel, RevenueCat, Resend를 import하지 않는가?
- 다른 context 내부 폴더를 직접 import하지 않고 `index.ts`, contract, event, use case를 사용하는가?
- API route handler가 business rule을 직접 갖지 않고 application use case로 위임하는가?
- 외부 SDK 호출은 `infrastructure` adapter에만 있는가?
- shared-kernel에 특정 기능 전용 model을 넣지 않았는가?
- 결제, 알림, 인증 같은 cross-cutting 기능이 domain event나 public contract로만 연결되는가?

### Definition of Done

- TypeScript error 없음
- lint 통과
- 핵심 유닛 테스트 통과
- context별 domain/application 테스트 통과
- Supabase RLS 테스트 통과
- location resolve, region sync, weekly deals matching 테스트 통과, 해당 기능을 건드린 경우
- DDD boundary 위반 import 없음
- iOS simulator 동작 확인
- Android emulator 동작 확인
- 빈 상태, 로딩 상태, 에러 상태 확인
- analytics event 확인
- secret key가 client에 노출되지 않음

---

## 12. QA 체크리스트

### Architecture / DDD

- 각 기능 코드가 bounded context별 폴더에 분리되어 있음
- `auth`, `billing`, `notifications`, `deals`, `meal-planning`, `shopping-list`가 서로 내부 구현을 직접 import하지 않음
- `domain` 계층에서 React Native, Next.js, Supabase, RevenueCat, Resend, Expo API import 없음
- API route handler는 validation/auth/context mapping만 하고 business rule은 application use case에 있음
- infrastructure adapter 교체 시 domain/application 테스트가 깨지지 않음
- shared-kernel에 특정 기능 전용 model이 섞이지 않음
- domain event 이름과 payload가 `packages/shared/events`에 문서화됨

### Onboarding

- 신규 사용자가 60초 안에 조건 입력 가능
- custom budget 입력 가능
- 현재 위치 권한을 거부해도 suburb/postcode 검색으로 진행 가능
- selected store/deal region이 저장됨
- 뒤로가기 후 선택값 유지
- 필수값 누락 시 명확한 에러

### AI Meal Plan

- 예산 초과 시 이유와 대안 표시
- estimated total 표시
- price per serve 표시
- 식단 제한과 충돌하는 메뉴 경고
- AI 실패 시 retry 제공

### Shopping List

- store split 정상 표시
- selected location 기준 weekly deal badge 정상 표시
- expired deal은 표시되지 않음
- 낮은 confidence match는 "비슷한 상품"으로 표시
- deal detail에 source, valid until, last updated, 적용 위치 표시
- pantry item 제외 가능
- user price edit 후 총액 갱신
- checked item 상태 유지
- 앱 재실행 후 리스트 유지

### Weekly Deals Data

- `locations/search`가 suburb/postcode 후보를 반환함
- `deals/resolve-region`이 retailer별 store/deal region을 반환함
- active region sync가 중복 없이 upsert됨
- admin fallback import는 실패/누락 region에만 사용됨
- Coles/Woolworths/ALDI retailer별 valid date가 정확함
- Vercel Cron endpoint가 `CRON_SECRET` 없이는 401 반환
- sync failure가 retailer, postcode/region, source metadata와 함께 `deal_sync_runs`에 기록됨
- admin review 전 low-confidence match는 자동 공개되지 않음
- 사용자의 postcode/region이 없는 경우 national/default 딜만 낮은 우선순위로 표시하거나 지역 설정을 유도함

### Subscription

- Free/Plus entitlement 구분
- restore purchase 동작
- expired user 접근 제한
- RevenueCat webhook 후 Supabase 상태 갱신
- paywall 문구가 과장되지 않음

### Compliance

- "real-time lowest price" 같은 표현 없음
- "guaranteed cheapest" 같은 표현 없음
- estimated price 고지 표시
- weekly deal source/valid date 고지 표시
- location-based deal disclaimer 표시
- 정확한 주소/GPS 장기 저장 없음
- allergy/nutrition disclaimer 표시
- privacy/terms 접근 가능
- marketing email unsubscribe 가능

---

## 13. 추가 추천 항목

### 시점별 추가 추천

1. Sentry
   - 내부 베타 빌드 직전에 붙인다. 모바일 crash와 서버 API error를 추적한다.

2. PostHog
   - 내부 베타 빌드 직전에 붙인다. activation, retention, paywall click, share rate를 추적한다.

3. Feature flag
   - Plus, paywall, AI model, prompt version을 서버에서 켜고 끌 수 있게 한다.

4. Admin dashboard
   - 모바일 MVP 이후 Phase 2에서 만든다. 레시피 검수, 가격 관측값 수정, location-based deals sync/review, region fallback import, feedback 확인, prompt version 성능 비교가 필요하다.

5. Privacy/legal 문서
   - 호주 시장이므로 OAIC privacy, ACCC savings claim, retailer data rights, Spam Act email consent를 고려해야 한다.

6. App Store 준비
   - 내부 베타 빌드 직전에 Apple Developer, Google Play Console, bundle id, package name, screenshots, app privacy details를 준비한다.

7. Data quality workflow
   - AI만 믿지 말고 human-reviewed recipe template과 ingredient dictionary를 운영한다.

8. Retail data partnership
   - Coles/Woolworths/ALDI 또는 허가된 grocery data provider와 postcode/store-level 데이터 사용권을 확보하면 자동화 수준을 올릴 수 있다.

9. Deal moderation queue
   - 반값/특가 매칭이 틀리면 신뢰가 바로 떨어진다. low-confidence match, user report, expired deal, missing region을 admin queue에서 관리한다.

10. Location data privacy
   - 정확한 주소나 GPS를 오래 저장하지 않고, suburb/postcode/store preference 중심으로 할인 기능을 제공한다.

11. DDD boundary enforcement
   - ESLint import rule, `index.ts` public API, 코드리뷰 체크리스트로 context 내부 import를 막는다. 기능이 커질수록 이 규칙이 없으면 결제, 회원가입, 알림, 장바구니가 빠르게 얽힌다.

12. Context-level test suite
   - 테스트를 `auth`, `billing`, `notifications`, `deals`, `meal-planning`, `shopping-list` 단위로 나눠서 한 기능 수정이 다른 기능 테스트를 불필요하게 깨뜨리지 않게 한다.

### 나중에 추가할 기능

- receipt OCR
- TikTok/Instagram recipe to budget list
- push notification
- household shared pantry
- grocery affiliate/coupon
- regional price confidence
- price/deal history chart
- push deal alert
- creator recipe packs
- web account dashboard

---

## 14. 첫 구현 순서

문서 승인 후 실제 앱 제작은 아래 순서로 시작한다.

1. `apps/mobile` Expo TypeScript 프로젝트 생성
2. `packages/core`와 `packages/shared` 생성
3. DDD bounded context 기본 폴더 생성
4. shared-kernel 기본 타입 작성
5. ESLint/import boundary 규칙 또는 코드리뷰 체크리스트 적용
6. Supabase project 연결
7. `.env.example` 작성
8. `auth` context와 profiles/preferences migration 작성
9. 모바일 로그인 화면 구현
10. `onboarding` context와 onboarding flow 구현
11. recipe/ingredient import
12. `location` context와 `retailer_stores`, `deal_regions`, `deal_sync_targets` 테이블 구현
13. `deals` context와 `weekly_deals` 테이블 구현
14. location search와 deal region resolver 구현
15. location-based deals adapter skeleton 구현
16. ingredient-product matching seed 작성
17. 모바일에서 호출할 최소 server-only AI generation API 구현
18. meal plan result screen 구현
19. `shopping-list` context와 shopping list 구현
20. selected location 기준 deal badge와 deal detail bottom sheet 구현
21. substitution engine 구현
22. `billing` context skeleton과 paywall mock 구현
23. `notifications` context skeleton과 notification preference 구현
24. 모바일 MVP가 end-to-end로 안정화된 뒤 웹 landing/admin/account dashboard 계획을 별도 Phase 2로 작성
25. analytics/Sentry 연결
26. TestFlight/Google Play internal build

---

## 15. 공식 참고 자료

- Expo EAS Build: https://docs.expo.dev/build/setup/
- Expo EAS Submit: https://docs.expo.dev/submit/introduction/
- Supabase React Native Auth: https://supabase.com/docs/guides/auth/quickstarts/react-native
- Supabase Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- Vercel deployments: https://vercel.com/docs/deployments
- Vercel Cron Jobs: https://vercel.com/docs/cron-jobs
- Coles Group suppliers: https://www.colesgroup.com.au/suppliers/?page=our-suppliers
- Woolworths Partner Program: https://www.woolworths.com.au/shop/about/partner-program
- GS1 Australia National Product Catalogue: https://www.gs1au.org/resources/how-to-guides/national-product-catalogue-user-guide-cookbook
- ALDI suppliers: https://www.aldi.com.au/corporate-suppliers/suppliers
- Coles website terms: https://www.coles.com.au/important-information/terms/website-terms-conditions
- Woolworths terms and conditions: https://www.woolworths.com.au/shop/services/terms-and-conditions
- ALDI Australia legal notice: https://www.aldi.com.au/legal-notice/
- Resend with Next.js: https://resend.com/nextjs
- RevenueCat React Native SDK: https://www.revenuecat.com/docs/getting-started/installation/reactnative
- Stripe subscriptions for React Native: https://docs.stripe.com/billing/subscriptions/build-subscriptions?payment-ui=mobile&platform=react-native
- Apple App Review Guidelines: https://developer.apple.com/app-store/review/guidelines/
- Apple Small Business Program: https://developer.apple.com/app-store/small-business-program/
- Google Play service fees: https://support.google.com/googleplay/android-developer/answer/112622
- Coles weekly specials FAQ: https://app.coles.com.au/information/faq
- Coles catalogues: https://www.coles.com.au/catalogues/view
- Coles website terms: https://www.coles.com.au/important-information/terms/website-terms-conditions
- Woolworths specials: https://www.woolworths.com.au/shop/browse/specials
- Woolworths online terms: https://www.woolworths.com.au/shop/services/terms-and-conditions
- ALDI catalogues: https://www.catalogues.aldi.com.au/
- ALDI legal notice: https://www.aldi.com.au/legal-notice/

---

## 16. 최종 추천

BobCart는 처음부터 모든 기능을 만드는 앱이 아니라, "내 위치 기준 이번 주 예산으로 뭘 먹고 무엇을 살지"를 60초 안에 해결하는 앱으로 시작해야 한다. 기술적으로는 React Native/Expo + Supabase + Vercel API 조합이 가장 빠르고, 코드 구조는 DDD bounded context 기준으로 `auth`, `billing`, `notifications`, `deals`, `meal-planning`, `shopping-list`를 분리하는 것이 맞다. 주간 할인 데이터는 location-aware approved feed 또는 licensed provider를 우선하고 admin import는 실패 지역 보정용 fallback으로만 둔다. 결제는 RevenueCat + Apple/Google IAP가 가장 안전하다.

첫 12주는 결제보다 activation, 생성 품질, shopping list 사용률, 할인 badge 신뢰도, share rate를 증명하는 것이 우선이다. 유료화는 public beta에서 paywall mock으로 수요를 검증한 뒤 붙이는 것이 맞다.
