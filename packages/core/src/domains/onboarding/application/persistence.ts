import {
  DomainError,
  Result,
  saveOnboardingPreferencesPayloadSchema,
  type OnboardingPreferences,
  type ResultShape,
  type SaveOnboardingPreferencesPayload,
} from '@bobcart/shared';

import type { PreferenceRepository } from '../ports';

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const validateUserId = (userId: string) => {
  if (uuidPattern.test(userId)) {
    return Result.ok(userId);
  }
  return Result.err(new DomainError('invalid_user_id', 'User id is invalid.'));
};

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
  const validUserId = validateUserId(userId);
  if (!validUserId.ok) {
    return validUserId;
  }
  return repository.load(validUserId.value);
}
