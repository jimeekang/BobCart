import { describe, expect, it } from 'vitest';

import { handleSupabaseAuthUrl } from './auth-callback';

describe('handleSupabaseAuthUrl', () => {
  it('exchanges PKCE callback codes for a Supabase session', async () => {
    const exchanged: string[] = [];
    const result = await handleSupabaseAuthUrl(
      {
        exchangeCodeForSession: async (code) => {
          exchanged.push(code);
          return { data: {}, error: null };
        },
        setSession: async () => ({ data: {}, error: null }),
      },
      'bobcart://auth/callback?code=pkce-code',
    );

    expect(result).toEqual({ handled: true, ok: true });
    expect(exchanged).toEqual(['pkce-code']);
  });

  it('stores implicit magic-link tokens when they arrive in the URL hash', async () => {
    const sessions: Array<{ access_token: string; refresh_token: string }> = [];
    const result = await handleSupabaseAuthUrl(
      {
        exchangeCodeForSession: async () => ({ data: {}, error: null }),
        setSession: async (session) => {
          sessions.push(session);
          return { data: {}, error: null };
        },
      },
      'bobcart://auth/callback#access_token=access&refresh_token=refresh',
    );

    expect(result).toEqual({ handled: true, ok: true });
    expect(sessions).toEqual([
      { access_token: 'access', refresh_token: 'refresh' },
    ]);
  });

  it('ignores unrelated deep links', async () => {
    const result = await handleSupabaseAuthUrl(
      {
        exchangeCodeForSession: async () => ({ data: {}, error: null }),
        setSession: async () => ({ data: {}, error: null }),
      },
      'bobcart://shopping/list',
    );

    expect(result).toEqual({ handled: false, ok: true });
  });
});
