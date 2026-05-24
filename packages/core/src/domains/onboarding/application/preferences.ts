import type { OnboardingPreferences } from '@bobcart/shared';
import { onboardingPreferencesSchema } from '@bobcart/shared';

const storeLabels = {
  aldi: 'ALDI',
  asian_grocer: 'Asian grocer',
  coles: 'Coles',
  woolworths: 'Woolworths',
} as const;

export const defaultOnboarding: OnboardingPreferences = {
  budgetCents: 5000,
  mealsCount: 5,
  household: 'couple',
  stores: ['coles', 'woolworths', 'aldi', 'asian_grocer'],
  cuisineTags: ['korean', 'japanese', 'spicy'],
  dietaryNeeds: ['no_dairy'],
  kitchenSetups: ['one_pan', 'air_fryer'],
  locationMode: 'postcode',
  locationPermission: 'unknown',
  suburb: 'Sydney',
  postcode: '2000',
  locationState: 'New South Wales',
  locationCountry: 'Australia',
  dealPreferences: ['half_price_only', 'include_specials', 'similar_matches'],
};

export type PreferenceSummary = {
  budget: string;
  meals: string;
  stores: string;
  tastes: string;
  kitchen: string;
  location: string;
  deals: string;
  warning: string;
};

export function summarizePreferences(
  input: OnboardingPreferences,
): PreferenceSummary {
  const preferences = onboardingPreferencesSchema.parse(input);
  const location = [
    preferences.suburb,
    preferences.locationState,
    preferences.locationCountry,
    preferences.postcode,
  ].join(', ');
  const warning =
    preferences.locationPermission === 'denied'
      ? 'Using postcode fallback for deal regions.'
      : 'Location can be resolved by postcode or permission.';

  return {
    budget: `A$${preferences.budgetCents / 100}`,
    meals: `${preferences.mealsCount} dinners · ${preferences.household.replace('_', ' ')}`,
    stores: preferences.stores.map((store) => storeLabels[store]).join(', '),
    tastes: preferences.cuisineTags.join(', '),
    kitchen: preferences.kitchenSetups
      .map((item) => item.replace('_', ' '))
      .join(' + '),
    location,
    deals: preferences.dealPreferences
      .map((item) => item.replaceAll('_', '-'))
      .join(', '),
    warning,
  };
}
