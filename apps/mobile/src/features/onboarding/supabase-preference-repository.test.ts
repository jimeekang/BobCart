import { describe, expect, it } from 'vitest';

import { defaultOnboarding } from '@bobcart/core';
import {
  SupabasePreferenceRepository,
  type PreferenceRecordRow,
} from './supabase-preference-repository';

const userId = '11111111-1111-4111-8111-111111111111';

describe('SupabasePreferenceRepository', () => {
  it('saves and loads preference records by user id', async () => {
    let stored: PreferenceRecordRow | null = null;
    const repository = new SupabasePreferenceRepository({
      from: () => ({
        select: () => ({
          eq: (_column: string, ownerId: string) => ({
            maybeSingle: async () => ({
              data: ownerId === userId ? stored : null,
              error: null,
            }),
          }),
        }),
        upsert: async (record: PreferenceRecordRow) => {
          stored = record;
          return { error: null };
        },
      }),
    });

    const saved = await repository.save(userId, defaultOnboarding);
    const loaded = await repository.load(userId);

    expect(saved.ok).toBe(true);
    expect(loaded.ok && loaded.value?.postcode).toBe('2000');
  });
});
