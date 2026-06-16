import { describe, expect, it } from 'vitest';

import { defaultOnboarding } from '@bobcart/core';
import { getMainPreferenceSummary } from './main-preference-summary';

describe('getMainPreferenceSummary', () => {
  it('builds main screen filters from saved preferences', () => {
    const summary = getMainPreferenceSummary({
      ...defaultOnboarding,
      budgetCents: 7000,
      mealsCount: 7,
      postcode: '2010',
      stores: ['coles', 'aldi'],
      suburb: 'Surry Hills',
    });

    expect(summary.brandLocation).toBe('Surry Hills 2010');
    expect(summary.filterChips).toEqual([
      'A$70',
      '7 dinners',
      'Surry Hills 2010',
    ]);
    expect(summary.recentPlanSubtitle).toBe(
      '7 dinners, 2 stores, postcode fallback',
    );
  });

  it('localizes meal and location mode summary for Korean', () => {
    const summary = getMainPreferenceSummary(defaultOnboarding, 'ko');

    expect(summary.filterChips[1]).toBe('5끼');
    expect(summary.recentPlanSubtitle).toContain('우편번호 기준');
  });
});
