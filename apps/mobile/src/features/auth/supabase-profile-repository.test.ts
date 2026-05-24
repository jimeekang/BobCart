import { describe, expect, it } from 'vitest';

import {
  SupabaseProfileRepository,
  type ProfileRow,
} from './supabase-profile-repository';

const userId = '11111111-1111-4111-8111-111111111111';

describe('SupabaseProfileRepository', () => {
  it('loads and updates the active user profile through public.profiles', async () => {
    let stored: ProfileRow = {
      created_at: '2026-05-24T00:00:00.000Z',
      display_name: 'Tester',
      email: 'test@bobcart.local',
      id: userId,
      updated_at: '2026-05-24T00:00:00.000Z',
    };
    const repository = new SupabaseProfileRepository({
      from: () => ({
        select: () => ({
          eq: () => ({
            maybeSingle: async () => ({ data: stored, error: null }),
          }),
        }),
        update: (values: Partial<ProfileRow>) => ({
          eq: () => ({
            select: () => ({
              maybeSingle: async () => {
                stored = { ...stored, ...values };
                return { data: stored, error: null };
              },
            }),
          }),
        }),
      }),
    });

    const loaded = await repository.loadProfile(userId);
    const updated = await repository.updateProfile(userId, {
      displayName: 'Sydney tester',
    });

    expect(loaded.ok && loaded.value?.displayName).toBe('Tester');
    expect(updated.ok && updated.value.displayName).toBe('Sydney tester');
  });
});
