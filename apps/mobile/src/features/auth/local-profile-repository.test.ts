import { describe, expect, it } from 'vitest';

import {
  LocalProfileRepository,
  defaultLocalProfile,
} from './local-profile-repository';
import { localTestCredentials } from './local-test-auth-repository';

class MemoryStorage {
  private readonly values = new Map<string, string>();

  async getItem(key: string) {
    return this.values.get(key) ?? null;
  }

  async setItem(key: string, value: string) {
    this.values.set(key, value);
  }
}

describe('LocalProfileRepository', () => {
  it('loads the default local profile for the test login user', async () => {
    const repository = new LocalProfileRepository(new MemoryStorage());

    const result = await repository.loadProfile(localTestCredentials.userId);

    expect(result.ok && result.value?.email).toBe(localTestCredentials.email);
    expect(result.ok && result.value?.displayName).toBe(
      defaultLocalProfile.displayName,
    );
  });

  it('updates and restores the local profile display name by user id', async () => {
    const repository = new LocalProfileRepository(new MemoryStorage());

    await repository.updateProfile(localTestCredentials.userId, {
      displayName: 'Local shopper',
    });
    const result = await repository.loadProfile(localTestCredentials.userId);

    expect(result.ok && result.value?.displayName).toBe('Local shopper');
  });
});
