import { Pressable, Text, TextInput, View } from 'react-native';

import type { AppLanguage } from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import { OptionChips } from '../../components/OptionChips';
import { globalStyles } from '../../styles/global';
import type { OnboardingStepId } from './onboarding-flow';
import {
  storeOptions,
  toggleRequired,
  type StoreCode,
} from './preference-options';
import {
  getPreferenceFormCopy,
  localizePreferenceOptions,
} from './preference-copy';

type Props = {
  readonly language: AppLanguage;
  readonly locationStatus: 'idle' | 'loading';
  readonly onChange: (preferences: OnboardingPreferences) => void;
  readonly onUseCurrentLocation: () => void;
  readonly onUsePostcodeFallback: () => void;
  readonly preferences: OnboardingPreferences;
  readonly stepId: OnboardingStepId;
};

export function PreferenceLocationSteps({
  language,
  locationStatus,
  onChange,
  onUseCurrentLocation,
  onUsePostcodeFallback,
  preferences,
  stepId,
}: Props) {
  const copy = getPreferenceFormCopy(language);
  const patch = (next: Partial<OnboardingPreferences>) =>
    onChange({ ...preferences, ...next });

  if (stepId === 'location-permission') {
    return (
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>{copy.location}</Text>
        <Pressable
          onPress={onUseCurrentLocation}
          style={globalStyles.ctaSecondary}
        >
          <Text style={globalStyles.ctaSecondaryText}>
            {locationStatus === 'loading'
              ? copy.locationLoading
              : copy.locationButton}
          </Text>
        </Pressable>
        <Pressable
          onPress={onUsePostcodeFallback}
          style={globalStyles.ctaSecondary}
        >
          <Text style={globalStyles.ctaSecondaryText}>
            {copy.manualLocationButton}
          </Text>
        </Pressable>
      </View>
    );
  }

  if (stepId === 'postcode') {
    return (
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>{copy.location}</Text>
        <TextInput
          onChangeText={(suburb) => patch({ suburb })}
          placeholder={copy.suburbPlaceholder}
          style={globalStyles.field}
          value={preferences.suburb}
        />
        <TextInput
          inputMode="numeric"
          onChangeText={(postcode) => patch({ postcode })}
          placeholder="Postcode"
          style={globalStyles.field}
          value={preferences.postcode}
        />
        <TextInput
          onChangeText={(locationState) => patch({ locationState })}
          placeholder={copy.statePlaceholder}
          style={globalStyles.field}
          value={preferences.locationState}
        />
        <TextInput
          onChangeText={(locationCountry) => patch({ locationCountry })}
          placeholder={copy.countryPlaceholder}
          style={globalStyles.field}
          value={preferences.locationCountry}
        />
      </View>
    );
  }

  if (stepId !== 'store-region') return null;
  return (
    <View style={[globalStyles.card, globalStyles.stack]}>
      <Text style={globalStyles.label}>{copy.regionSummary}</Text>
      <Text style={globalStyles.h2}>
        {preferences.suburb} {preferences.postcode}
      </Text>
      <Text style={globalStyles.body}>
        {preferences.locationState}, {preferences.locationCountry}
      </Text>
      <OptionChips
        onChange={(store) =>
          patch({
            stores: toggleRequired(preferences.stores, store as StoreCode),
          })
        }
        options={localizePreferenceOptions(storeOptions, language)}
        value={preferences.stores}
      />
    </View>
  );
}
