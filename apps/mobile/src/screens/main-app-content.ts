export type MainTabKey = 'home' | 'plan' | 'cart' | 'saved';

export type MainTab = {
  readonly key: MainTabKey;
  readonly labelEn: string;
  readonly labelKo: string;
};

export const mainAppTabs: readonly MainTab[] = [
  { key: 'home', labelEn: 'Home', labelKo: '홈' },
  { key: 'plan', labelEn: 'Plan', labelKo: '식단' },
  { key: 'cart', labelEn: 'Cart', labelKo: '장보기' },
  { key: 'saved', labelEn: 'Saved', labelKo: '저장' },
];

export const mainHomeSections = {
  budgetChips: ['A$50', '5 dinners', 'Sydney 2000'],
  deals: [
    { category: 'Rice and noodles', store: 'Coles', tag: 'Estimated deal' },
    { category: 'Fresh veg', store: 'Woolworths', tag: 'Updated weekly' },
    { category: 'Pantry staples', store: 'ALDI', tag: 'Similar items' },
  ],
  heroTitle: 'What are we cooking this week?',
  heroTitleKo: '이번 주에는 무엇을 만들까요?',
  recentPlan: {
    price: 'A$48.20 est.',
    subtitle: '5 dinners, 2 stores, postcode fallback',
    title: 'Korean weeknight plan',
    titleKo: '평일 한식 식단',
  },
  trustCopy: 'Estimated prices and weekly specials for planning, not checkout.',
  trustCopyKo: '예상 가격과 주간 할인은 결제 보장이 아닌 계획 참고용입니다.',
} as const;

export const mainPlanSections = {
  estimatedTotal: 'A$48.20 est.',
  meals: [
    { meta: '25 min · mild · rice bowl', name: 'Gochujang chicken bowl' },
    { meta: '20 min · vegetarian · noodles', name: 'Miso mushroom noodles' },
    { meta: '30 min · high protein', name: 'Thai basil turkey' },
  ],
} as const;

export const mainCartSections = {
  groups: [
    {
      items: [
        { badge: 'Estimated deal', name: 'Jasmine rice', price: 'A$4.20' },
        { badge: 'Pantry?', name: 'Soy sauce', price: 'A$2.80' },
      ],
      store: 'Coles',
    },
    {
      items: [
        { badge: 'Similar item', name: 'Mushrooms', price: 'A$3.60' },
        { badge: 'Fresh', name: 'Asian greens', price: 'A$4.90' },
      ],
      store: 'Woolworths',
    },
  ],
} as const;

export const mainSavedSections = {
  plans: [
    {
      meta: 'A$46.10 est. · 5 dinners',
      metaKo: 'A$46.10 예상 · 5끼',
      title: 'Fast Korean basics',
      titleKo: '빠른 한식 기본 식단',
    },
    {
      meta: 'A$52.80 est. · 7 dinners',
      metaKo: 'A$52.80 예상 · 7끼',
      title: 'Budget share house',
      titleKo: '쉐어하우스 예산 식단',
    },
  ],
} as const;
