import { Pressable, Text, TextInput, View } from 'react-native';

import type { AppLanguage } from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import { OptionChips } from '../../components/OptionChips';
import { globalStyles } from '../../styles/global';
import {
  budgetOptions,
  dealOptions,
  householdOptions,
  mealOptions,
  storeOptions,
  toggleRequired,
  type DealCode,
  type HouseholdCode,
  type StoreCode,
} from './preference-options';
import {
  getPreferenceFormCopy,
  localizePreferenceOptions,
} from './preference-copy';

type Props = {
  readonly language?: AppLanguage;
  readonly locationStatus?: 'idle' | 'loading';
  readonly onChange: (preferences: OnboardingPreferences) => void;
  readonly onUseCurrentLocation?: () => void;
  readonly preferences: OnboardingPreferences;
};

export function PreferenceFormFields({
  language = 'en',
  locationStatus = 'idle',
  onChange,
  onUseCurrentLocation,
  preferences,
}: Props) {
  const copy = getPreferenceFormCopy(language);
  const patch = (next: Partial<OnboardingPreferences>) =>
    onChange({ ...preferences, ...next });

  return (
    <>
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>{copy.budget}</Text>
        <OptionChips
          onChange={(budgetCents) => patch({ budgetCents })}
          options={budgetOptions}
          value={preferences.budgetCents}
        />
        <TextInput
          inputMode="numeric"
          onChangeText={(value) => patch({ budgetCents: Number(value) * 100 })}
          placeholder={copy.customBudget}
          style={globalStyles.field}
        />
      </View>
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>{copy.mealsHousehold}</Text>
        <OptionChips
          onChange={(mealsCount) => patch({ mealsCount })}
          options={localizePreferenceOptions(mealOptions, language)}
          value={preferences.mealsCount}
        />
        <OptionChips
          onChange={(household) =>
            patch({ household: household as HouseholdCode })
          }
          options={localizePreferenceOptions(householdOptions, language)}
          value={preferences.household}
        />
      </View>
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>{copy.stores}</Text>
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
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>{copy.location}</Text>
        <TextInput
          onChangeText={(suburb) => patch({ suburb })}
          placeholder="Suburb"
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
          placeholder="State"
          style={globalStyles.field}
          value={preferences.locationState}
        />
        <TextInput
          onChangeText={(locationCountry) => patch({ locationCountry })}
          placeholder="Country"
          style={globalStyles.field}
          value={preferences.locationCountry}
        />
        {onUseCurrentLocation ? (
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
        ) : null}
      </View>
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>{copy.deals}</Text>
        <OptionChips
          onChange={(deal) =>
            patch({
              dealPreferences: toggleRequired(
                preferences.dealPreferences,
                deal as DealCode,
              ),
            })
          }
          options={localizePreferenceOptions(dealOptions, language)}
          value={preferences.dealPreferences}
        />
      </View>
    </>
  );
}
