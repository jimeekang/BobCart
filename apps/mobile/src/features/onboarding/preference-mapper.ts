import type { OnboardingPreferences } from '@bobcart/shared';
import { onboardingPreferencesSchema } from '@bobcart/shared';

export type PreferenceRecordRow = {
  budget_cents: number;
  cuisine_tags: string[];
  deal_preferences: string[];
  dietary_needs: string[];
  household: string;
  kitchen_setups: string[];
  location_mode: string;
  location_permission: string;
  location_country: string;
  location_state: string;
  meals_count: number;
  postcode: string;
  stores: string[];
  suburb: string;
  user_id: string;
};

export function mapPreferencesToRecord(
  userId: string,
  preferences: OnboardingPreferences,
): PreferenceRecordRow {
  return {
    budget_cents: preferences.budgetCents,
    cuisine_tags: [...preferences.cuisineTags],
    deal_preferences: [...preferences.dealPreferences],
    dietary_needs: [...preferences.dietaryNeeds],
    household: preferences.household,
    kitchen_setups: [...preferences.kitchenSetups],
    location_mode: preferences.locationMode,
    location_permission: preferences.locationPermission,
    location_country: preferences.locationCountry,
    location_state: preferences.locationState,
    meals_count: preferences.mealsCount,
    postcode: preferences.postcode,
    stores: [...preferences.stores],
    suburb: preferences.suburb,
    user_id: userId,
  };
}

export function mapPreferenceRecordToPreferences(
  record: PreferenceRecordRow,
): OnboardingPreferences {
  return onboardingPreferencesSchema.parse({
    budgetCents: record.budget_cents,
    cuisineTags: record.cuisine_tags,
    dealPreferences: record.deal_preferences,
    dietaryNeeds: record.dietary_needs,
    household: record.household,
    kitchenSetups: record.kitchen_setups,
    locationMode: record.location_mode,
    locationPermission: record.location_permission,
    locationCountry: record.location_country,
    locationState: record.location_state,
    mealsCount: record.meals_count,
    postcode: record.postcode,
    stores: record.stores,
    suburb: record.suburb,
  });
}
