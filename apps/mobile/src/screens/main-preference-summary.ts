import type { OnboardingPreferences } from '@bobcart/shared';

export type MainPreferenceSummary = {
  readonly brandLocation: string;
  readonly filterChips: readonly string[];
  readonly recentPlanSubtitle: string;
};

export function getMainPreferenceSummary(
  preferences: OnboardingPreferences,
): MainPreferenceSummary {
  const budget = `A$${preferences.budgetCents / 100}`;
  const dinners = `${preferences.mealsCount} dinners`;
  const location = `${preferences.suburb} ${preferences.postcode}`;
  const mode =
    preferences.locationPermission === 'granted'
      ? 'current location'
      : 'postcode fallback';

  return {
    brandLocation: location,
    filterChips: [budget, dinners, location],
    recentPlanSubtitle: `${dinners}, ${preferences.stores.length} stores, ${mode}`,
  };
}
