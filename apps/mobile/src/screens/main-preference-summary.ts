import type { OnboardingPreferences } from '@bobcart/shared';
import type { AppLanguage } from '@bobcart/core';
import { formatAudBudget } from './main-display-format';

export type MainPreferenceSummary = {
  readonly brandLocation: string;
  readonly filterChips: readonly string[];
  readonly recentPlanSubtitle: string;
};

export function getMainPreferenceSummary(
  preferences: OnboardingPreferences,
  language: AppLanguage = 'en',
): MainPreferenceSummary {
  const budget = formatAudBudget(preferences.budgetCents);
  const dinners =
    language === 'ko'
      ? `${preferences.mealsCount}끼`
      : `${preferences.mealsCount} dinners`;
  const location = `${preferences.suburb} ${preferences.postcode}`;
  const mode =
    preferences.locationPermission === 'granted'
      ? language === 'ko'
        ? '현재 위치'
        : 'current location'
      : language === 'ko'
        ? '우편번호 기준'
        : 'postcode fallback';
  const stores =
    language === 'ko'
      ? `${preferences.stores.length}개 마트`
      : `${preferences.stores.length} stores`;

  return {
    brandLocation: location,
    filterChips: [budget, dinners, location],
    recentPlanSubtitle: `${dinners}, ${stores}, ${mode}`,
  };
}
