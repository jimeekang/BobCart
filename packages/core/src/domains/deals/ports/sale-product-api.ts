import type { RetailerCode, WeeklyDealSeed } from '@bobcart/shared';

export type WeeklyDealQuery = {
  postcode: string;
  retailers: RetailerCode[];
  today: Date;
};

export type SaleProductApi = {
  listWeeklyDeals(query: WeeklyDealQuery): Promise<WeeklyDealSeed[]>;
};
