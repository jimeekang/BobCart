import {
  DomainError,
  Result,
  loadUserProfilePayloadSchema,
  updateUserProfilePayloadSchema,
  type LoadUserProfilePayload,
  type ResultShape,
  type UserProfile,
} from '@bobcart/shared';

import type { ProfileRepository } from '../ports';
import type { AuthSession } from './session';

export type ProfileEdit = {
  readonly displayName: string | null;
};

const invalidPayload = (message: string) =>
  new DomainError('invalid_profile_payload', message);

export async function refreshProfile(
  repository: ProfileRepository,
  session: AuthSession | null,
): Promise<ResultShape<UserProfile | null>> {
  if (!session) {
    return Result.ok(null);
  }
  const payload: LoadUserProfilePayload = { userId: session.userId };
  const parsed = loadUserProfilePayloadSchema.safeParse(payload);
  if (!parsed.success) {
    return Result.err(invalidPayload('Profile user id is invalid.'));
  }
  return repository.loadProfile(parsed.data.userId);
}

export async function updateProfile(
  repository: ProfileRepository,
  session: AuthSession | null,
  edit: ProfileEdit,
): Promise<ResultShape<UserProfile>> {
  if (!session) {
    return Result.err(new DomainError('auth_required', 'Sign in is required.'));
  }
  const payload = { ...edit, userId: session.userId };
  const parsed = updateUserProfilePayloadSchema.safeParse(payload);
  if (!parsed.success) {
    return Result.err(invalidPayload('Profile update is invalid.'));
  }
  return repository.updateProfile(parsed.data.userId, {
    displayName: parsed.data.displayName,
  });
}
