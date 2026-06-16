import type { RetailerCode } from '@bobcart/shared';
import type { SaleProductApi } from '../ports';
import { rankDealMatches } from './deal-matching';

export type SaleComparisonInput = {
  ingredientNames: string[];
  postcode: string;
  retailers: RetailerCode[];
  today: Date;
};

export type SaleComparison = {
  ingredientName: string;
  offers: {
    retailerCode: Exclude<RetailerCode, 'asian_grocer'>;
    productName: string;
    productNameKo: string;
    matchLabel: string;
    currentPriceCents: number;
    wasPriceCents: number;
    confidence: 'high' | 'medium' | 'low';
  }[];
};

export async function compareSaleProducts(
  input: SaleComparisonInput,
  api: SaleProductApi,
): Promise<SaleComparison[]> {
  const deals = await api.listWeeklyDeals(input);
  return input.ingredientNames.map((ingredientName) => ({
    ingredientName,
    offers: input.retailers
      .flatMap((retailerCode) =>
        rankDealMatches(ingredientName, deals, {
          ...input,
          retailers: [retailerCode],
        }).slice(0, 1),
      )
      .map((deal) => ({
        confidence: deal.confidence,
        currentPriceCents: deal.currentPriceCents,
        matchLabel: deal.matchLabel,
        productName: deal.productName,
        productNameKo: deal.productNameKo,
        retailerCode: deal.retailerCode,
        wasPriceCents: deal.wasPriceCents,
      })),
  }));
}
