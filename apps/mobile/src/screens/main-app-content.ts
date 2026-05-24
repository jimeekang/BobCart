export type MainTabKey = 'home' | 'plan' | 'cart' | 'saved';

export type MainTab = {
  readonly key: MainTabKey;
  readonly label: string;
};

export const mainAppTabs: readonly MainTab[] = [
  { key: 'home', label: 'Home' },
  { key: 'plan', label: 'Plan' },
  { key: 'cart', label: 'Cart' },
  { key: 'saved', label: 'Saved' },
];

export const mainHomeSections = {
  budgetChips: ['A$50', '5 dinners', 'Sydney 2000'],
  deals: [
    { category: 'Rice and noodles', store: 'Coles', tag: 'Estimated deal' },
    { category: 'Fresh veg', store: 'Woolworths', tag: 'Updated weekly' },
    { category: 'Pantry staples', store: 'ALDI', tag: 'Similar items' },
  ],
  heroTitle: 'What are we cooking this week?',
  recentPlan: {
    price: 'A$48.20 est.',
    subtitle: '5 dinners, 2 stores, postcode fallback',
    title: 'Korean weeknight plan',
  },
  trustCopy: 'Estimated prices and weekly specials for planning, not checkout.',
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
    { meta: 'A$46.10 est. · 5 dinners', title: 'Fast Korean basics' },
    { meta: 'A$52.80 est. · 7 dinners', title: 'Budget share house' },
  ],
} as const;
