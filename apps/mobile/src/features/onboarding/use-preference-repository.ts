import { useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import type { AuthMode } from '../auth/auth-context';
import { supabase } from '../../config/supabase';
import { LocalPreferenceRepository } from './local-preference-repository';
import {
  SupabasePreferenceRepository,
  type SupabasePreferenceClient,
} from './supabase-preference-repository';

export function usePreferenceRepository(authMode: AuthMode | null) {
  return useMemo(
    () =>
      authMode === 'localTest'
        ? new LocalPreferenceRepository(AsyncStorage)
        : supabase
          ? new SupabasePreferenceRepository(
              supabase as unknown as SupabasePreferenceClient,
            )
          : null,
    [authMode],
  );
}
