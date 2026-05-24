import { describe, expect, it } from 'vitest';

import { defaultOnboarding } from '@bobcart/core';
import {
  mapPreferenceRecordToPreferences,
  mapPreferencesToRecord,
} from './preference-mapper';

const userId = '11111111-1111-4111-8111-111111111111';

describe('preference mapper', () => {
  it('maps app preferences to Supabase snake case columns', () => {
    const record = mapPreferencesToRecord(userId, {
      ...defaultOnboarding,
      budgetCents: 6500,
      locationPermission: 'denied',
    });

    expect(record).toMatchObject({
      budget_cents: 6500,
      location_country: 'Australia',
      location_permission: 'denied',
      location_state: 'New South Wales',
      user_id: userId,
    });
  });

  it('maps Supabase records back to app preferences', () => {
    const preferences = mapPreferenceRecordToPreferences({
      budget_cents: 5000,
      cuisine_tags: ['korean'],
      deal_preferences: ['include_specials'],
      dietary_needs: [],
      household: 'couple',
      kitchen_setups: ['one_pan'],
      location_mode: 'postcode',
      location_permission: 'unknown',
      location_country: 'Australia',
      location_state: 'New South Wales',
      meals_count: 5,
      postcode: '2000',
      stores: ['coles'],
      suburb: 'Sydney',
      user_id: userId,
    });

    expect(preferences.stores).toEqual(['coles']);
    expect(preferences.postcode).toBe('2000');
    expect(preferences.locationState).toBe('New South Wales');
  });
});
