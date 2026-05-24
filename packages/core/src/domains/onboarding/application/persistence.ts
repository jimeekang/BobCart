import {
  DomainError,
  Result,
  loadOnboardingPreferencesPayloadSchema,
  saveOnboardingPreferencesPayloadSchema,
  type OnboardingPreferences,
  type ResultShape,
  type SaveOnboardingPreferencesPayload,
} from '@bobcart/shared';

import type { PreferenceRepository } from '../ports';

export async function saveOnboardingPreferences(
  repository: PreferenceRepository,
  payload: SaveOnboardingPreferencesPayload,
): Promise<ResultShape<void>> {
  const parsed = saveOnboardingPreferencesPayloadSchema.safeParse(payload);
  if (!parsed.success) {
    return Result.err(
      new DomainError('invalid_preferences', 'Preferences are invalid.'),
    );
  }
  return repository.save(parsed.data.userId, parsed.data.preferences);
}

export async function loadOnboardingPreferences(
  repository: PreferenceRepository,
  userId: string,
): Promise<ResultShape<OnboardingPreferences | null>> {
  const parsed = loadOnboardingPreferencesPayloadSchema.safeParse({ userId });
  if (!parsed.success) {
    return Result.err(
      new DomainError('invalid_user_id', 'User id is invalid.'),
    );
  }
  return repository.load(parsed.data.userId);
}
