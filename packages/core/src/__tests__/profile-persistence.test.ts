import { describe, expect, it } from 'vitest';

import {
  refreshProfile,
  updateProfile,
  type AuthSession,
  type UserProfile,
} from '../index';

const userId = '11111111-1111-4111-8111-111111111111';
const updatedAt = '2026-06-01T10:00:00.000Z';
const session = {
  email: 'test@bobcart.local',
  userId,
} satisfies AuthSession;

const profile = {
  createdAt: updatedAt,
  displayName: 'Local tester',
  email: 'test@bobcart.local',
  id: userId,
  updatedAt,
} satisfies UserProfile;

describe('profile persistence use cases', () => {
  it('loads a user profile through the auth repository', async () => {
    const loaded: string[] = [];
    const result = await refreshProfile(
      {
        loadProfile: async (ownerId) => {
          loaded.push(ownerId);
          return { ok: true as const, value: profile };
        },
        updateProfile: async () => ({ ok: true as const, value: profile }),
      },
      session,
    );

    expect(result.ok && result.value?.displayName).toBe('Local tester');
    expect(loaded).toEqual([userId]);
  });

  it('trims display names before updating a profile', async () => {
    const savedNames: string[] = [];
    const result = await updateProfile(
      {
        loadProfile: async () => ({ ok: true as const, value: profile }),
        updateProfile: async (_ownerId, payload) => {
          savedNames.push(payload.displayName ?? '');
          return {
            ok: true as const,
            value: { ...profile, displayName: payload.displayName },
          };
        },
      },
      session,
      { displayName: '  Local shopper  ' },
    );

    expect(result.ok && result.value.displayName).toBe('Local shopper');
    expect(savedNames).toEqual(['Local shopper']);
  });

  it('returns null when refreshing profile without a session', async () => {
    const result = await refreshProfile(
      {
        loadProfile: async () => ({ ok: true as const, value: profile }),
        updateProfile: async () => ({ ok: true as const, value: profile }),
      },
      null,
    );

    expect(result).toEqual({ ok: true, value: null });
  });
});
