import { describe, expect, it } from 'vitest';

import {
  defaultOnboarding,
  loadOnboardingPreferences,
  refreshSession,
  saveOnboardingPreferences,
  signInWithPassword,
  signInWithOtp,
  signUpWithEmailPassword,
  signOut,
} from '../index';

const userId = '11111111-1111-4111-8111-111111111111';

describe('auth and onboarding persistence use cases', () => {
  it('normalizes email before requesting an OTP login', async () => {
    const sent: string[] = [];
    const result = await signInWithOtp(
      {
        signInWithOtp: async ({ email }) => {
          sent.push(email);
          return { ok: true, value: { email, sent: true } };
        },
      },
      { email: ' Shopper@Example.COM ' },
    );

    expect(result.ok).toBe(true);
    expect(sent).toEqual(['shopper@example.com']);
  });

  it('normalizes email before email and password sign in', async () => {
    const sent: string[] = [];
    const result = await signInWithPassword(
      {
        signInWithPassword: async ({ email }) => {
          sent.push(email);
          return { ok: true, value: { email, userId } };
        },
      },
      { email: ' Shopper@Example.COM ', password: 'BobCart123!' },
    );

    expect(result.ok).toBe(true);
    expect(sent).toEqual(['shopper@example.com']);
  });

  it('rejects short passwords before email sign up reaches the repository', async () => {
    let called = false;
    const result = await signUpWithEmailPassword(
      {
        signUpWithEmailPassword: async () => {
          called = true;
          return { ok: true, value: { needsEmailConfirmation: false } };
        },
      },
      { email: 'shopper@example.com', password: 'short' },
    );

    expect(result.ok).toBe(false);
    expect(called).toBe(false);
  });

  it('loads and saves user-owned onboarding preferences', async () => {
    const savedUsers: string[] = [];
    const repository = {
      load: async (_ownerId: string) => ({
        ok: true as const,
        value: { ...defaultOnboarding, budgetCents: 6500 },
      }),
      save: async (_ownerId: string) => {
        savedUsers.push(_ownerId);
        return { ok: true as const, value: undefined };
      },
    };

    const saveResult = await saveOnboardingPreferences(repository, {
      preferences: { ...defaultOnboarding, budgetCents: 6500 },
      userId,
    });
    const loadResult = await loadOnboardingPreferences(repository, userId);

    expect(saveResult.ok).toBe(true);
    expect(loadResult.ok && loadResult.value?.budgetCents).toBe(6500);
    expect(savedUsers).toEqual([userId]);
  });

  it('delegates sign out and session refresh to the auth repository', async () => {
    const events: string[] = [];
    const repository = {
      refreshSession: async () => {
        events.push('refresh');
        return { ok: true as const, value: { email: null, userId } };
      },
      signOut: async () => {
        events.push('signOut');
        return { ok: true as const, value: undefined };
      },
    };

    await refreshSession(repository);
    await signOut(repository);

    expect(events).toEqual(['refresh', 'signOut']);
  });
});
