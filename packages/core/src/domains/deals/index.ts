export * from './application';
export * from './infrastructure';
export type { SaleProductApi, WeeklyDealQuery } from './ports';
export const dealsContextName = 'deals' as const;
