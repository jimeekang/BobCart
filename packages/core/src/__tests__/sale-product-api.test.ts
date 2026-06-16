import { describe, expect, it } from 'vitest';
import {
  compareSaleProducts,
  createMockSaleProductApi,
  sampleWeeklyDeals,
} from '../index';

describe('mock sale product api', () => {
  it('filters mock sale products by selected retailers and postcode', async () => {
    const api = createMockSaleProductApi(sampleWeeklyDeals);
    const deals = await api.listWeeklyDeals({
      postcode: '2000',
      retailers: ['coles', 'aldi'],
      today: new Date('2026-06-01T00:00:00+10:00'),
    });

    expect(deals).toHaveLength(40);
    expect(new Set(deals.map((deal) => deal.retailerCode))).toEqual(
      new Set(['coles', 'aldi']),
    );
  });

  it('compares sale products across marts for requested ingredients', async () => {
    const comparison = await compareSaleProducts(
      {
        ingredientNames: ['rice', 'soy sauce'],
        postcode: '2000',
        retailers: ['coles', 'woolworths', 'aldi'],
        today: new Date('2026-06-01T00:00:00+10:00'),
      },
      createMockSaleProductApi(sampleWeeklyDeals),
    );

    expect(comparison).toHaveLength(2);
    expect(comparison[0]?.offers.map((offer) => offer.retailerCode)).toEqual([
      'coles',
      'woolworths',
      'aldi',
    ]);
    expect(comparison[0]?.offers[0]?.matchLabel).toBe('1/2 Price');
  });
});
