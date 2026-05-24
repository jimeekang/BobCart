import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Location from 'expo-location';

import {
  defaultOnboarding,
  loadOnboardingPreferences,
  saveOnboardingPreferences,
} from '@bobcart/core';
import { OptionChips } from '../../components/OptionChips';
import { supabase } from '../../config/supabase';
import { globalStyles } from '../../styles/global';
import { useAuth } from '../auth/AuthProvider';
import {
  budgetOptions,
  dealOptions,
  mealOptions,
  storeOptions,
  toggleRequired,
  type DealCode,
  type StoreCode,
} from './preference-options';
import {
  SupabasePreferenceRepository,
  type SupabasePreferenceClient,
} from './supabase-preference-repository';

export function PreferenceScreen() {
  const { session, signOut } = useAuth();
  const [preferences, setPreferences] = useState(defaultOnboarding);
  const [status, setStatus] = useState<'empty' | 'error' | 'loading' | 'saved'>(
    'loading',
  );
  const [error, setError] = useState<string | null>(null);
  const repository = useMemo(
    () =>
      supabase
        ? new SupabasePreferenceRepository(
            supabase as unknown as SupabasePreferenceClient,
          )
        : null,
    [],
  );

  const load = useCallback(async () => {
    if (!repository || !session) return;
    setStatus('loading');
    const result = await loadOnboardingPreferences(repository, session.userId);
    if (!result.ok) {
      setStatus('error');
      setError(result.error.message);
      return;
    }
    setPreferences(result.value ?? defaultOnboarding);
    setStatus(result.value ? 'saved' : 'empty');
    setError(null);
  }, [repository, session]);

  useEffect(() => {
    void load();
  }, [load]);

  const save = async () => {
    if (!repository || !session) return;
    setStatus('loading');
    const result = await saveOnboardingPreferences(repository, {
      preferences,
      userId: session.userId,
    });
    setStatus(result.ok ? 'saved' : 'error');
    setError(result.ok ? null : result.error.message);
  };

  const requestLocation = async () => {
    const response = await Location.requestForegroundPermissionsAsync();
    setPreferences((current) => ({
      ...current,
      locationMode: response.status === 'granted' ? 'permission' : 'postcode',
      locationPermission: response.status === 'granted' ? 'granted' : 'denied',
    }));
  };

  return (
    <SafeAreaView style={globalStyles.safe}>
      <StatusBar style="dark" />
      <View style={globalStyles.topBar}>
        <Text style={globalStyles.topBarTitle}>Setup</Text>
        <Pressable onPress={() => void signOut()}>
          <Text style={globalStyles.label}>Sign out</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={globalStyles.content}>
        <View style={globalStyles.stack}>
          <Text style={globalStyles.h1}>Ready to build your first plan</Text>
          <Text style={globalStyles.body}>
            Review your setup before we generate.
          </Text>
        </View>
        <View style={[globalStyles.card, globalStyles.stack]}>
          <Text style={globalStyles.label}>Weekly budget</Text>
          <OptionChips
            onChange={(budgetCents) =>
              setPreferences((current) => ({ ...current, budgetCents }))
            }
            options={budgetOptions}
            value={preferences.budgetCents}
          />
          <TextInput
            inputMode="numeric"
            onChangeText={(value) =>
              setPreferences((current) => ({
                ...current,
                budgetCents: Number(value || 0) * 100,
              }))
            }
            placeholder="Enter custom budget"
            style={globalStyles.field}
          />
        </View>
        <View style={[globalStyles.card, globalStyles.stack]}>
          <Text style={globalStyles.label}>Meals and stores</Text>
          <OptionChips
            onChange={(mealsCount) =>
              setPreferences((current) => ({ ...current, mealsCount }))
            }
            options={mealOptions}
            value={preferences.mealsCount}
          />
          <OptionChips
            onChange={(store) =>
              setPreferences((current) => ({
                ...current,
                stores: toggleRequired(current.stores, store as StoreCode),
              }))
            }
            options={storeOptions}
            value={preferences.stores}
          />
        </View>
        <View style={[globalStyles.card, globalStyles.stack]}>
          <Text style={globalStyles.label}>Location</Text>
          <TextInput
            onChangeText={(suburb) =>
              setPreferences((current) => ({ ...current, suburb }))
            }
            placeholder="Suburb"
            style={globalStyles.field}
            value={preferences.suburb}
          />
          <TextInput
            inputMode="numeric"
            onChangeText={(postcode) =>
              setPreferences((current) => ({ ...current, postcode }))
            }
            placeholder="Postcode"
            style={globalStyles.field}
            value={preferences.postcode}
          />
          <Pressable
            onPress={() => void requestLocation()}
            style={globalStyles.cta}
          >
            <Text style={globalStyles.ctaText}>Allow location</Text>
          </Pressable>
        </View>
        <View style={[globalStyles.card, globalStyles.stack]}>
          <Text style={globalStyles.label}>Deals</Text>
          <OptionChips
            onChange={(deal) =>
              setPreferences((current) => ({
                ...current,
                dealPreferences: toggleRequired(
                  current.dealPreferences,
                  deal as DealCode,
                ),
              }))
            }
            options={dealOptions}
            value={preferences.dealPreferences}
          />
        </View>
        {status === 'empty' ? (
          <Text style={globalStyles.body}>No saved preferences yet.</Text>
        ) : null}
        {error ? <Text style={globalStyles.error}>{error}</Text> : null}
        <Pressable onPress={() => void save()} style={globalStyles.cta}>
          <Text style={globalStyles.ctaText}>
            {status === 'loading' ? 'Saving' : 'Save preferences'}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
