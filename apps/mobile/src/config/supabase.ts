import 'react-native-url-polyfill/auto';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthClient, processLock } from '@supabase/auth-js';
import { PostgrestClient } from '@supabase/postgrest-js';
import { AppState, Platform } from 'react-native';

import {
  createMobilePublicEnvironment,
  resolveSupabasePublicConfig,
} from './environment';

const publicEnvironment = createMobilePublicEnvironment({
  EXPO_PUBLIC_SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
    process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
});

export const supabasePublicConfig =
  resolveSupabasePublicConfig(publicEnvironment);

const createAuthenticatedFetch = (
  auth: InstanceType<typeof AuthClient>,
  publicKey: string,
) => {
  const nativeFetch = globalThis.fetch.bind(globalThis);
  return async (input: RequestInfo | URL, init?: RequestInit) => {
    const { data } = await auth.getSession();
    const token = data.session?.access_token ?? publicKey;
    const headers = new Headers(init?.headers);
    headers.set('apikey', publicKey);
    headers.set('Authorization', `Bearer ${token}`);
    return nativeFetch(input, { ...init, headers });
  };
};

export const supabase = supabasePublicConfig
  ? (() => {
      const auth = new AuthClient({
        url: `${supabasePublicConfig.url}/auth/v1`,
        headers: {
          apikey: supabasePublicConfig.key,
          Authorization: `Bearer ${supabasePublicConfig.key}`,
        },
        ...(Platform.OS !== 'web' ? { storage: AsyncStorage } : {}),
        autoRefreshToken: true,
        detectSessionInUrl: false,
        lock: processLock,
        persistSession: true,
      });
      const rest = new PostgrestClient(`${supabasePublicConfig.url}/rest/v1`, {
        fetch: createAuthenticatedFetch(auth, supabasePublicConfig.key),
        headers: { apikey: supabasePublicConfig.key },
        schema: 'public',
      });
      return {
        auth,
        from: rest.from.bind(rest),
        rpc: rest.rpc.bind(rest),
      };
    })()
  : null;

export type SupabaseMobileClient = NonNullable<typeof supabase>;

if (supabase && Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') {
      void supabase.auth.startAutoRefresh();
    } else {
      supabase.auth.stopAutoRefresh();
    }
  });
}
