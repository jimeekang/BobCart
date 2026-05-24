import { describe, expect, it } from 'vitest';

import {
  LocalTestAuthRepository,
  localTestCredentials,
} from './local-test-auth-repository';

class MemoryStorage {
  private readonly values = new Map<string, string>();

  async getItem(key: string) {
    return this.values.get(key) ?? null;
  }

  async removeItem(key: string) {
    this.values.delete(key);
  }

  async setItem(key: string, value: string) {
    this.values.set(key, value);
  }
}

describe('LocalTestAuthRepository', () => {
  it('signs in with the local test credentials and restores the session', async () => {
    const repository = new LocalTestAuthRepository(new MemoryStorage());

    const signedIn = await repository.signInWithPassword({
      email: localTestCredentials.email,
      password: localTestCredentials.password,
    });
    const refreshed = await repository.refreshSession();

    expect(signedIn.ok && signedIn.value.email).toBe(
      localTestCredentials.email,
    );
    expect(refreshed.ok && refreshed.value?.userId).toBe(
      localTestCredentials.userId,
    );
  });

  it('rejects non-matching local test credentials', async () => {
    const repository = new LocalTestAuthRepository(new MemoryStorage());

    const result = await repository.signInWithPassword({
      email: localTestCredentials.email,
      password: 'wrong-password',
    });

    expect(result.ok).toBe(false);
    expect(!result.ok && result.error.code).toBe('invalid_test_credentials');
  });

  it('clears a restored local test session on sign out', async () => {
    const repository = new LocalTestAuthRepository(new MemoryStorage());

    await repository.signInWithPassword(localTestCredentials);
    await repository.signOut();
    const refreshed = await repository.refreshSession();

    expect(refreshed).toEqual({ ok: true, value: null });
  });
});
