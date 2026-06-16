import type { OnboardingPreferences, ResultShape } from '@bobcart/shared';

type MainPreferencesState = {
  readonly loaded: boolean;
  readonly needsOnboarding: boolean;
  readonly preferences: OnboardingPreferences;
};

export function resolvePreferenceLoadState(
  current: OnboardingPreferences,
  result: ResultShape<OnboardingPreferences | null>,
): MainPreferencesState {
  if (!result.ok) {
    return { loaded: true, needsOnboarding: false, preferences: current };
  }

  if (!result.value) {
    return { loaded: true, needsOnboarding: true, preferences: current };
  }

  return {
    loaded: true,
    needsOnboarding: false,
    preferences: result.value,
  };
}
