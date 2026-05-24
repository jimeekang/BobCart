import { Pressable, Text, TextInput, View } from 'react-native';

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

type Props = {
  readonly locationStatus?: 'idle' | 'loading';
  readonly onChange: (preferences: OnboardingPreferences) => void;
  readonly onUseCurrentLocation?: () => void;
  readonly preferences: OnboardingPreferences;
};

export function PreferenceFormFields({
  locationStatus = 'idle',
  onChange,
  onUseCurrentLocation,
  preferences,
}: Props) {
  const patch = (next: Partial<OnboardingPreferences>) =>
    onChange({ ...preferences, ...next });

  return (
    <>
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>Weekly budget</Text>
        <OptionChips
          onChange={(budgetCents) => patch({ budgetCents })}
          options={budgetOptions}
          value={preferences.budgetCents}
        />
        <TextInput
          inputMode="numeric"
          onChangeText={(value) => patch({ budgetCents: Number(value) * 100 })}
          placeholder="Enter custom budget"
          style={globalStyles.field}
        />
      </View>
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>Meals and household</Text>
        <OptionChips
          onChange={(mealsCount) => patch({ mealsCount })}
          options={mealOptions}
          value={preferences.mealsCount}
        />
        <OptionChips
          onChange={(household) =>
            patch({ household: household as HouseholdCode })
          }
          options={householdOptions}
          value={preferences.household}
        />
      </View>
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>Stores</Text>
        <OptionChips
          onChange={(store) =>
            patch({
              stores: toggleRequired(preferences.stores, store as StoreCode),
            })
          }
          options={storeOptions}
          value={preferences.stores}
        />
      </View>
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>Location</Text>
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
                ? 'Setting location'
                : 'Set location'}
            </Text>
          </Pressable>
        ) : null}
      </View>
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>Deals</Text>
        <OptionChips
          onChange={(deal) =>
            patch({
              dealPreferences: toggleRequired(
                preferences.dealPreferences,
                deal as DealCode,
              ),
            })
          }
          options={dealOptions}
          value={preferences.dealPreferences}
        />
      </View>
    </>
  );
}
