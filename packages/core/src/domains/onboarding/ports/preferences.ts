import type { OnboardingPreferences, ResultShape } from '@bobcart/shared';

export type PreferenceRepository = {
  load(userId: string): Promise<ResultShape<OnboardingPreferences | null>>;
  save(
    userId: string,
    preferences: OnboardingPreferences,
  ): Promise<ResultShape<void>>;
};
