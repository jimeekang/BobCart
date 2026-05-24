import {
  Result,
  onboardingPreferencesSchema,
  type OnboardingPreferences,
  type ResultShape,
} from '@bobcart/shared';
import type { PreferenceRepository } from '@bobcart/core';

type LocalPreferenceStorage = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

const keyForUser = (userId: string) => `bobcart.localPreferences.${userId}`;

export class LocalPreferenceRepository implements PreferenceRepository {
  constructor(private readonly storage: LocalPreferenceStorage) {}

  async load(
    userId: string,
  ): Promise<ResultShape<OnboardingPreferences | null>> {
    const stored = await this.storage.getItem(keyForUser(userId));
    if (!stored) return Result.ok(null);
    try {
      const parsed: unknown = JSON.parse(stored);
      const preferences = onboardingPreferencesSchema.safeParse(parsed);
      return Result.ok(preferences.success ? preferences.data : null);
    } catch {
      return Result.ok(null);
    }
  }

  async save(
    userId: string,
    preferences: OnboardingPreferences,
  ): Promise<ResultShape<void>> {
    await this.storage.setItem(keyForUser(userId), JSON.stringify(preferences));
    return Result.ok(undefined);
  }
}
