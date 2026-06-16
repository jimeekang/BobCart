import { Text, TextInput, View } from 'react-native';

import type { AppLanguage } from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import { OptionChips } from '../../components/OptionChips';
import { globalStyles } from '../../styles/global';
import {
  budgetOptions,
  cuisineOptions,
  dealOptions,
  dietaryOptions,
  householdOptions,
  kitchenOptions,
  mealOptions,
  storeOptions,
  toggleRequired,
  type CuisineCode,
  type DealCode,
  type DietaryCode,
  type HouseholdCode,
  type KitchenCode,
  type StoreCode,
} from './preference-options';
import {
  getPreferenceFormCopy,
  localizePreferenceOptions,
} from './preference-copy';
import type { OnboardingStepId } from './onboarding-flow';

type Props = {
  readonly language: AppLanguage;
  readonly onChange: (preferences: OnboardingPreferences) => void;
  readonly preferences: OnboardingPreferences;
  readonly stepId: OnboardingStepId;
};

const toggleOptional = <TValue extends string>(
  values: readonly TValue[],
  value: TValue,
) =>
  values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];

export function PreferenceChoiceSteps({
  language,
  onChange,
  preferences,
  stepId,
}: Props) {
  const copy = getPreferenceFormCopy(language);
  const patch = (next: Partial<OnboardingPreferences>) =>
    onChange({ ...preferences, ...next });

  if (stepId === 'budget') {
    return (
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
    );
  }

  if (stepId === 'meals-household') {
    return (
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
    );
  }

  if (stepId === 'stores') {
    return (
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
    );
  }

  if (stepId === 'taste') {
    return (
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>{copy.taste}</Text>
        <OptionChips
          onChange={(tag) =>
            patch({
              cuisineTags: toggleRequired(
                preferences.cuisineTags,
                tag as CuisineCode,
              ),
            })
          }
          options={localizePreferenceOptions(cuisineOptions, language)}
          value={preferences.cuisineTags}
        />
      </View>
    );
  }

  if (stepId === 'dietary') {
    return (
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>{copy.dietary}</Text>
        <OptionChips
          onChange={(need) =>
            patch({
              dietaryNeeds: toggleOptional(
                preferences.dietaryNeeds,
                need as DietaryCode,
              ),
            })
          }
          options={localizePreferenceOptions(dietaryOptions, language)}
          value={preferences.dietaryNeeds}
        />
      </View>
    );
  }

  if (stepId === 'kitchen') {
    return (
      <View style={[globalStyles.card, globalStyles.stack]}>
        <Text style={globalStyles.label}>{copy.kitchen}</Text>
        <OptionChips
          onChange={(setup) =>
            patch({
              kitchenSetups: toggleRequired(
                preferences.kitchenSetups,
                setup as KitchenCode,
              ),
            })
          }
          options={localizePreferenceOptions(kitchenOptions, language)}
          value={preferences.kitchenSetups}
        />
      </View>
    );
  }

  if (stepId !== 'deals') return null;
  return (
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
  );
}
