import { describe, expect, it } from 'vitest';

import { authCallbackPath } from './routes';

describe('auth callback route', () => {
  it('keeps Supabase redirects pointed at the mounted callback route', () => {
    expect(authCallbackPath).toBe('auth/callback');
  });
});
