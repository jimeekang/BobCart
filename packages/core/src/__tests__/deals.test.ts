import { describe, expect, it } from 'vitest';
import {
  buildWeeklyPlan,
  defaultOnboarding,
  rankDealMatches,
  recipeSeed,
  sampleWeeklyDeals,
} from '../index';

describe('weekly deal matching', () => {
  it('keeps twenty sample deals for Coles, Woolworths, and ALDI', () => {
    const counts = sampleWeeklyDeals.reduce<Record<string, number>>(
      (totals, deal) => {
        totals[deal.retailerCode] = (totals[deal.retailerCode] ?? 0) + 1;
        return totals;
      },
      {},
    );

    expect(counts).toMatchObject({ aldi: 20, coles: 20, woolworths: 20 });
  });

  it('ranks active exact matches ahead of low confidence similar matches', () => {
    const matches = rankDealMatches('rice', sampleWeeklyDeals, {
      postcode: '2000',
      retailers: ['coles', 'woolworths', 'aldi'],
      today: new Date('2026-05-26T00:00:00+10:00'),
    });

    expect(matches[0]?.matchLabel).toBe('1/2 Price');
    expect(matches[0]?.confidence).toBe('high');
    expect(matches.every((deal) => deal.status === 'active')).toBe(true);
  });
});

describe('budget recipe selection', () => {
  it('shows recipes whose estimated plan total fits the selected budget', () => {
    const plan = buildWeeklyPlan(
      { ...defaultOnboarding, budgetCents: 3000, mealsCount: 3 },
      recipeSeed,
    );

    expect(plan.recipes).toHaveLength(3);
    expect(plan.estimatedTotalCents).toBeLessThanOrEqual(3000);
    expect(plan.recipes.every((recipe) => recipe.budgetBandCents <= 3000)).toBe(
      true,
    );
  });
});
