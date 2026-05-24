import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Save } from 'lucide-react-native';

import {
  defaultOnboarding,
  loadOnboardingPreferences,
  saveOnboardingPreferences,
} from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import { supabase } from '../../config/supabase';
import { bobCartTokens as tokens, globalStyles } from '../../styles/global';
import { useAuth } from '../auth/AuthProvider';
import { PreferenceFormFields } from './PreferenceFormFields';
import { applyCurrentLocationAddress } from './current-location';
import { LocalPreferenceRepository } from './local-preference-repository';
import {
  getPreferenceSaveButtonLabel,
  getPreferenceSaveMessage,
} from './preference-save-feedback';
import {
  SupabasePreferenceRepository,
  type SupabasePreferenceClient,
} from './supabase-preference-repository';

type FailedOperation = 'load' | 'save' | null;

export function PreferenceScreen({
  onBack,
  onSaved,
}: {
  onBack?: () => void;
  onSaved?: (preferences: OnboardingPreferences) => void;
}) {
  const { authMode, session, signOut } = useAuth();
  const [preferences, setPreferences] = useState(defaultOnboarding);
  const [status, setStatus] = useState<'empty' | 'error' | 'loading' | 'saved'>(
    'loading',
  );
  const [locationStatus, setLocationStatus] = useState<'idle' | 'loading'>(
    'idle',
  );
  const [isSaving, setIsSaving] = useState(false);
  const [hasCompletedSave, setHasCompletedSave] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [failedOperation, setFailedOperation] = useState<FailedOperation>(null);
  const repository = useMemo(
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

  const load = useCallback(async () => {
    if (!repository || !session) {
      setStatus('error');
      setError('Preference storage is not configured.');
      setFailedOperation('load');
      return;
    }
    setStatus('loading');
    const result = await loadOnboardingPreferences(repository, session.userId);
    if (!result.ok) {
      setStatus('error');
      setError(result.error.message);
      setFailedOperation('load');
      return;
    }
    setPreferences(result.value ?? defaultOnboarding);
    setStatus(result.value ? 'saved' : 'empty');
    setError(null);
  }, [repository, session]);

  useEffect(() => {
    void load();
  }, [load]);

  const save = useCallback(async () => {
    if (!repository || !session) {
      setStatus('error');
      setError('Preference storage is not configured.');
      setFailedOperation('save');
      return;
    }
    setIsSaving(true);
    setHasCompletedSave(false);
    const result = await saveOnboardingPreferences(repository, {
      preferences,
      userId: session.userId,
    });
    setIsSaving(false);
    setStatus(result.ok ? 'saved' : 'error');
    setError(result.ok ? null : result.error.message);
    setFailedOperation(result.ok ? null : 'save');
    setHasCompletedSave(result.ok);
    if (result.ok) onSaved?.(preferences);
  }, [onSaved, preferences, repository, session]);

  const retry = () => {
    if (failedOperation === 'save') {
      void save();
      return;
    }
    void load();
  };

  const requestLocation = async () => {
    const response = await Location.requestForegroundPermissionsAsync();
    if (response.status !== 'granted') {
      setPreferences((current) => ({
        ...current,
        locationMode: 'postcode',
        locationPermission: 'denied',
      }));
      return;
    }
    setLocationStatus('loading');
    try {
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const addresses = await Location.reverseGeocodeAsync(position.coords);
      setPreferences((current) =>
        applyCurrentLocationAddress(current, addresses[0] ?? {}),
      );
      setError(null);
    } catch {
      setError(
        'Could not detect your location. Enter suburb, postcode, state, and country manually.',
      );
    } finally {
      setLocationStatus('idle');
    }
  };

  return (
    <SafeAreaView style={globalStyles.safe}>
      <StatusBar style="dark" />
      <View style={globalStyles.topBar}>
        <Text style={globalStyles.topBarTitle}>Setup</Text>
        <Pressable onPress={onBack ?? (() => void signOut())}>
          <Text style={globalStyles.label}>{onBack ? 'Back' : 'Sign out'}</Text>
        </Pressable>
      </View>
      <ScrollView
        contentContainerStyle={globalStyles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={globalStyles.scroll}
      >
        <View style={globalStyles.stack}>
          <Text style={globalStyles.h1}>Ready to build your first plan</Text>
          <Text style={globalStyles.body}>
            Review your setup before we generate.
          </Text>
        </View>
        <PreferenceFormFields
          locationStatus={locationStatus}
          onChange={setPreferences}
          onUseCurrentLocation={() => void requestLocation()}
          preferences={preferences}
        />
        {status === 'empty' ? (
          <Text style={globalStyles.body}>No saved preferences yet.</Text>
        ) : null}
        {status === 'error' ? (
          <Pressable onPress={retry} style={globalStyles.ctaSecondary}>
            <Text style={globalStyles.ctaSecondaryText}>Retry</Text>
          </Pressable>
        ) : null}
      </ScrollView>
      <View style={globalStyles.actionBar}>
        {error ? <Text style={globalStyles.error}>{error}</Text> : null}
        {getPreferenceSaveMessage(hasCompletedSave, status) ? (
          <Text style={globalStyles.success}>
            {getPreferenceSaveMessage(hasCompletedSave, status)}
          </Text>
        ) : null}
        <Pressable onPress={() => void save()} style={globalStyles.cta}>
          <Save color={tokens.colors.onDark} size={18} />
          <Text style={globalStyles.ctaText}>
            {getPreferenceSaveButtonLabel(isSaving)}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
