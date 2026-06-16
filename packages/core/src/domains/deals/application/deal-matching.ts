import type { RetailerCode, WeeklyDealSeed } from '@bobcart/shared';

export type DealMatchOptions = {
  postcode: string;
  retailers: RetailerCode[];
  today: Date;
};

export function rankDealMatches(
  ingredientName: string,
  deals: WeeklyDealSeed[],
  options: DealMatchOptions,
): WeeklyDealSeed[] {
  const query = normalize(ingredientName);
  return deals
    .filter((deal) => isActive(deal, options.today))
    .filter((deal) => options.retailers.includes(deal.retailerCode))
    .filter(
      (deal) =>
        deal.postcode === undefined || deal.postcode === options.postcode,
    )
    .filter((deal) => normalize(deal.ingredientName).includes(query))
    .sort((left, right) => score(right, query) - score(left, query));
}

const isActive = (deal: WeeklyDealSeed, today: Date) =>
  deal.status === 'active' &&
  new Date(deal.validFrom).getTime() <= today.getTime() &&
  new Date(deal.validTo).getTime() >= today.getTime();

const score = (deal: WeeklyDealSeed, query: string) => {
  const exact = normalize(deal.ingredientName) === query ? 1000 : 0;
  const saving = deal.wasPriceCents - deal.currentPriceCents;
  const confidence =
    deal.confidence === 'high' ? 100 : deal.confidence === 'medium' ? 50 : 0;
  const locality = deal.postcode ? 25 : 0;
  return exact + saving + confidence + locality;
};

const normalize = (value: string) => value.toLowerCase().trim();
