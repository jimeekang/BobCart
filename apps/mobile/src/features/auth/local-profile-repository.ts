import {
  DomainError,
  Result,
  userProfileSchema,
  type ResultShape,
  type UserProfile,
} from '@bobcart/shared';
import type { ProfileRepository, ProfileUpdate } from '@bobcart/core';

import { localTestCredentials } from './local-test-auth-repository';

type LocalProfileStorage = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

const profileDate = '2026-05-24T00:00:00.000Z';
const keyForUser = (userId: string) => `bobcart.localProfile.${userId}`;

export const defaultLocalProfile = {
  createdAt: profileDate,
  displayName: 'BobCart tester',
  email: localTestCredentials.email,
  id: localTestCredentials.userId,
  updatedAt: profileDate,
} satisfies UserProfile;

const fallbackProfile = (userId: string) =>
  userId === localTestCredentials.userId ? defaultLocalProfile : null;

export class LocalProfileRepository implements ProfileRepository {
  constructor(private readonly storage: LocalProfileStorage) {}

  async loadProfile(userId: string): Promise<ResultShape<UserProfile | null>> {
    const stored = await this.storage.getItem(keyForUser(userId));
    if (!stored) {
      return Result.ok(fallbackProfile(userId));
    }
    try {
      const parsed: unknown = JSON.parse(stored);
      const profile = userProfileSchema.safeParse(parsed);
      return profile.success
        ? Result.ok(profile.data)
        : Result.ok(fallbackProfile(userId));
    } catch {
      return Result.ok(fallbackProfile(userId));
    }
  }

  async updateProfile(
    userId: string,
    update: ProfileUpdate,
  ): Promise<ResultShape<UserProfile>> {
    const loaded = await this.loadProfile(userId);
    if (!loaded.ok) {
      return loaded;
    }
    const current = loaded.value ?? fallbackProfile(userId);
    if (!current) {
      return Result.err(
        new DomainError('profile_not_found', 'Profile was not found.'),
      );
    }
    const next = {
      ...current,
      displayName: update.displayName,
      updatedAt: new Date().toISOString(),
    };
    await this.storage.setItem(keyForUser(userId), JSON.stringify(next));
    return Result.ok(next);
  }
}
