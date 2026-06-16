import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Location from 'expo-location';

import type { AppLanguage } from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import { globalStyles } from '../../styles/global';
import { PreferenceActionBar } from './PreferenceActionBar';
import { PreferenceHeader } from './PreferenceHeader';
import { PreferenceProgress } from './PreferenceProgress';
import { PreferenceStepContent } from './PreferenceStepContent';
import { applyCurrentLocationAddress } from './current-location';
import {
  applyLocationDeniedFallback,
  canContinueOnboardingStep,
  getOnboardingActionLabel,
  getOnboardingProgress,
  getOnboardingStep,
  isFinalOnboardingStep,
  onboardingStepIds,
} from './onboarding-flow';
import { getPreferenceScreenCopy } from './preference-copy';
import { usePreferencePersistence } from './use-preference-persistence';

export function PreferenceScreen({
  language = 'en',
  onBack,
  onSaved,
}: {
  language?: AppLanguage;
  onBack?: () => void;
  onSaved?: (preferences: OnboardingPreferences) => void;
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [locationStatus, setLocationStatus] = useState<'idle' | 'loading'>(
    'idle',
  );
  const copy = getPreferenceScreenCopy(language);
  const {
    clearSaveFeedback,
    error,
    hasCompletedSave,
    isSaving,
    preferences,
    retry,
    save,
    setError,
    setPreferences,
    signOut,
    status,
  } = usePreferencePersistence({ language, onSaved });
  const step = getOnboardingStep(stepIndex, language);
  const isFinalStep = isFinalOnboardingStep(stepIndex);
  const canContinue = canContinueOnboardingStep(step.id, preferences);
  const primaryLabel = getOnboardingActionLabel(stepIndex, isSaving, language);

  const goBack = () => {
    if (stepIndex > 0) {
      setStepIndex((current) => current - 1);
      return;
    }
    onBack?.();
  };

  const goForward = () => {
    if (!canContinue || isSaving) return;
    if (isFinalStep) {
      void save(preferences);
      return;
    }
    setError(null);
    clearSaveFeedback();
    setStepIndex((current) =>
      Math.min(current + 1, onboardingStepIds.length - 1),
    );
  };

  const usePostcodeFallback = () => {
    setPreferences((current) => applyLocationDeniedFallback(current));
    setError(null);
    setStepIndex(7);
  };

  const requestLocation = async () => {
    const response = await Location.requestForegroundPermissionsAsync();
    if (response.status !== 'granted') {
      usePostcodeFallback();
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
      setStepIndex(7);
    } catch {
      setPreferences((current) => ({ ...current, locationMode: 'postcode' }));
      setError(copy.locationError);
    } finally {
      setLocationStatus('idle');
    }
  };

  return (
    <SafeAreaView style={globalStyles.safe}>
      <StatusBar style="dark" />
      <PreferenceHeader
        onBack={stepIndex > 0 || onBack ? goBack : undefined}
        onSignOut={() => void signOut()}
        title={copy.title}
      />
      <ScrollView
        contentContainerStyle={[
          globalStyles.content,
          globalStyles.actionBarScrollContent,
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={globalStyles.scroll}
      >
        <View style={globalStyles.stack}>
          <PreferenceProgress
            progress={getOnboardingProgress(stepIndex)}
            stepLabel={step.stepLabel}
          />
          <Text style={globalStyles.h1}>{step.title}</Text>
          <Text style={globalStyles.body}>{step.subtitle}</Text>
        </View>
        <PreferenceStepContent
          language={language}
          locationStatus={locationStatus}
          onChange={setPreferences}
          onUseCurrentLocation={() => void requestLocation()}
          onUsePostcodeFallback={usePostcodeFallback}
          preferences={preferences}
          stepId={step.id}
        />
        {status === 'loading' ? (
          <Text style={globalStyles.body}>{copy.loading}</Text>
        ) : null}
        {status === 'empty' ? (
          <Text style={globalStyles.body}>{copy.noSaved}</Text>
        ) : null}
        {status === 'error' ? (
          <Pressable onPress={retry} style={globalStyles.ctaSecondary}>
            <Text style={globalStyles.ctaSecondaryText}>{copy.retry}</Text>
          </Pressable>
        ) : null}
      </ScrollView>
      <PreferenceActionBar
        error={error}
        hasCompletedSave={hasCompletedSave}
        isFinalStep={isFinalStep}
        language={language}
        onPress={goForward}
        primaryDisabled={isSaving || status === 'loading' || !canContinue}
        primaryLabel={primaryLabel}
        status={status}
      />
    </SafeAreaView>
  );
}
