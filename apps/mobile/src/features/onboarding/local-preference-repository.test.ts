import { describe, expect, it } from 'vitest';

import { defaultOnboarding } from '@bobcart/core';
import { LocalPreferenceRepository } from './local-preference-repository';

const userId = '11111111-1111-4111-8111-111111111111';

describe('LocalPreferenceRepository', () => {
  it('persists preferences per local test user', async () => {
    const storage = new Map<string, string>();
    const repository = new LocalPreferenceRepository({
      getItem: async (key) => storage.get(key) ?? null,
      setItem: async (key, value) => {
        storage.set(key, value);
      },
    });

    const saved = await repository.save(userId, {
      ...defaultOnboarding,
      household: 'share_house',
    });
    const loaded = await repository.load(userId);

    expect(saved.ok).toBe(true);
    expect(loaded.ok && loaded.value?.household).toBe('share_house');
  });
});
