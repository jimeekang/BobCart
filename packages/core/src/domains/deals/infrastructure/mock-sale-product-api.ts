import type { WeeklyDealSeed } from '@bobcart/shared';
import type { SaleProductApi, WeeklyDealQuery } from '../ports';

export function createMockSaleProductApi(
  deals: WeeklyDealSeed[],
): SaleProductApi {
  return {
    async listWeeklyDeals(query: WeeklyDealQuery) {
      return deals.filter((deal) => {
        const selectedRetailer = query.retailers.includes(deal.retailerCode);
        const active =
          deal.status === 'active' &&
          new Date(deal.validFrom).getTime() <= query.today.getTime() &&
          new Date(deal.validTo).getTime() >= query.today.getTime();
        const local = !deal.postcode || deal.postcode === query.postcode;
        return selectedRetailer && active && local;
      });
    },
  };
}
