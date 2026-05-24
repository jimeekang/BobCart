import { describe, expect, it } from 'vitest';

import { SupabaseAuthRepository } from './supabase-auth-repository';

describe('SupabaseAuthRepository', () => {
  it('requests OTP emails through the auth client', async () => {
    const sent: string[] = [];
    const repository = new SupabaseAuthRepository({
      signInWithOtp: async ({ email }) => {
        sent.push(email);
        return { error: null };
      },
      signOut: async () => ({ error: null }),
      getSession: async () => ({ data: { session: null }, error: null }),
    });

    const result = await repository.signInWithOtp({
      email: 'shopper@example.com',
    });

    expect(result.ok).toBe(true);
    expect(sent).toEqual(['shopper@example.com']);
  });

  it('maps refreshed Supabase sessions into core auth sessions', async () => {
    const repository = new SupabaseAuthRepository({
      signInWithOtp: async () => ({ error: null }),
      signOut: async () => ({ error: null }),
      getSession: async () => ({
        data: {
          session: {
            user: {
              email: 'shopper@example.com',
              id: '11111111-1111-4111-8111-111111111111',
            },
          },
        },
        error: null,
      }),
    });

    const result = await repository.refreshSession();

    expect(result.ok && result.value?.email).toBe('shopper@example.com');
  });

  it('returns null instead of an error when no stored session exists', async () => {
    const repository = new SupabaseAuthRepository({
      signInWithOtp: async () => ({ error: null }),
      signOut: async () => ({ error: null }),
      getSession: async () => ({ data: { session: null }, error: null }),
    });

    const result = await repository.refreshSession();

    expect(result).toEqual({ ok: true, value: null });
  });
});
