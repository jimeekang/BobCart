import { describe, expect, it } from 'vitest';

import {
  onboardingPreferencesSchema,
  loadOnboardingPreferencesPayloadSchema,
  loadUserProfilePayloadSchema,
  saveOnboardingPreferencesPayloadSchema,
  updateUserProfilePayloadSchema,
  userProfileSchema,
  userStorePreferenceSchema,
} from '../index';

const userId = '11111111-1111-4111-8111-111111111111';
const updatedAt = '2026-06-01T10:00:00.000Z';

describe('auth and preference contracts', () => {
  it('accepts custom weekly budgets for onboarding preferences', () => {
    const parsed = onboardingPreferencesSchema.parse({
      budgetCents: 6500,
      mealsCount: 7,
      household: 'share_house',
      stores: ['coles'],
      cuisineTags: ['korean'],
      dietaryNeeds: [],
      kitchenSetups: ['full_kitchen'],
      locationMode: 'postcode',
      locationPermission: 'denied',
      suburb: 'Sydney',
      postcode: '2000',
      dealPreferences: ['include_specials'],
    });

    expect(parsed.budgetCents).toBe(6500);
    expect(parsed.locationPermission).toBe('denied');
  });

  it('parses user-owned profile and preference payloads', () => {
    expect(
      userProfileSchema.parse({
        id: userId,
        email: 'shopper@example.com',
        displayName: 'Sydney shopper',
        createdAt: updatedAt,
        updatedAt,
      }).id,
    ).toBe(userId);

    const payload = saveOnboardingPreferencesPayloadSchema.parse({
      userId,
      preferences: {
        budgetCents: 5000,
        mealsCount: 5,
        household: 'couple',
        stores: ['coles', 'aldi'],
        cuisineTags: ['thai'],
        dietaryNeeds: ['no_pork'],
        kitchenSetups: ['one_pan'],
        locationMode: 'postcode',
        locationPermission: 'unknown',
        suburb: 'Haymarket',
        postcode: '2000',
        dealPreferences: ['half_price_only'],
      },
    });

    expect(payload.preferences.stores).toEqual(['coles', 'aldi']);
    expect(loadOnboardingPreferencesPayloadSchema.parse({ userId })).toEqual({
      userId,
    });
  });

  it('accepts Supabase timestamptz offsets on profile records', () => {
    const parsed = userProfileSchema.parse({
      id: userId,
      email: 'shopper@example.com',
      displayName: 'Sydney shopper',
      createdAt: '2026-05-24T05:18:35.830336+00:00',
      updatedAt: '2026-05-24T05:18:56.786879+00:00',
    });

    expect(parsed.updatedAt).toContain('+00:00');
  });

  it('stores selected retailer region preferences separately', () => {
    const parsed = userStorePreferenceSchema.parse({
      userId,
      retailerCode: 'coles',
      storeName: 'Coles World Square',
      suburb: 'Sydney',
      postcode: '2000',
      dealRegion: 'sydney-cbd',
      distanceKm: 2.1,
      selected: true,
      updatedAt,
    });

    expect(parsed.dealRegion).toBe('sydney-cbd');
  });

  it('parses profile load and update payloads', () => {
    expect(loadUserProfilePayloadSchema.parse({ userId })).toEqual({ userId });

    const update = updateUserProfilePayloadSchema.parse({
      displayName: '  BobCart tester  ',
      userId,
    });

    expect(update.displayName).toBe('BobCart tester');
  });
});
