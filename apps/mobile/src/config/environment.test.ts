import { describe, expect, it } from 'vitest';

import {
  createMobilePublicEnvironment,
  resolveSupabasePublicConfig,
} from './environment';

describe('mobile public environment', () => {
  it('prefers Supabase publishable keys for mobile clients', () => {
    const env = createMobilePublicEnvironment({
      EXPO_PUBLIC_SUPABASE_ANON_KEY: 'legacy-anon',
      EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test',
      EXPO_PUBLIC_SUPABASE_URL: 'https://example.supabase.co',
    });

    expect(resolveSupabasePublicConfig(env)).toEqual({
      key: 'sb_publishable_test',
      url: 'https://example.supabase.co',
    });
  });
});
