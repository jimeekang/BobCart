import { Text, View } from 'react-native';

import type { AppLanguage } from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import { globalStyles } from '../../styles/global';
import {
  cuisineOptions,
  dealOptions,
  dietaryOptions,
  householdOptions,
  kitchenOptions,
  mealOptions,
  storeOptions,
} from './preference-options';
import { localizePreferenceOptions } from './preference-copy';

type Props = {
  readonly language: AppLanguage;
  readonly preferences: OnboardingPreferences;
};

const summaryLabels = {
  en: {
    budget: 'Budget',
    deals: 'Deals',
    dietary: 'Dietary',
    kitchen: 'Kitchen',
    location: 'Location',
    meals: 'Meals',
    none: 'None selected',
    stores: 'Stores',
    taste: 'Taste',
  },
  ko: {
    budget: '예산',
    deals: '할인',
    dietary: '식단 제한',
    kitchen: '조리 환경',
    location: '지역',
    meals: '끼니',
    none: '선택 없음',
    stores: '마트',
    taste: '취향',
  },
} as const;

type Option = { label: string; value: number | string };

const selectedLabels = (
  options: readonly Option[],
  values: readonly (number | string)[] | number | string,
  language: AppLanguage,
  emptyLabel: string,
) => {
  const selected = Array.isArray(values) ? values : [values];
  const labels = localizePreferenceOptions(options, language)
    .filter((option) => selected.includes(option.value))
    .map((option) => option.label);
  return labels.length ? labels.join(', ') : emptyLabel;
};

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={globalStyles.stack}>
      <Text style={globalStyles.caption}>{label}</Text>
      <Text selectable style={globalStyles.label}>
        {value}
      </Text>
    </View>
  );
}

export function PreferenceSummaryStep({ language, preferences }: Props) {
  const labels = summaryLabels[language];
  const location = `${preferences.suburb} ${preferences.postcode}, ${preferences.locationState}`;
  return (
    <View style={[globalStyles.card, globalStyles.stack]}>
      <SummaryRow
        label={labels.budget}
        value={`A$${preferences.budgetCents / 100}`}
      />
      <SummaryRow
        label={labels.meals}
        value={`${selectedLabels(mealOptions, preferences.mealsCount, language, labels.none)} · ${selectedLabels(householdOptions, preferences.household, language, labels.none)}`}
      />
      <SummaryRow
        label={labels.stores}
        value={selectedLabels(
          storeOptions,
          preferences.stores,
          language,
          labels.none,
        )}
      />
      <SummaryRow
        label={labels.taste}
        value={selectedLabels(
          cuisineOptions,
          preferences.cuisineTags,
          language,
          labels.none,
        )}
      />
      <SummaryRow
        label={labels.dietary}
        value={selectedLabels(
          dietaryOptions,
          preferences.dietaryNeeds,
          language,
          labels.none,
        )}
      />
      <SummaryRow
        label={labels.kitchen}
        value={selectedLabels(
          kitchenOptions,
          preferences.kitchenSetups,
          language,
          labels.none,
        )}
      />
      <SummaryRow label={labels.location} value={location} />
      <SummaryRow
        label={labels.deals}
        value={selectedLabels(
          dealOptions,
          preferences.dealPreferences,
          language,
          labels.none,
        )}
      />
    </View>
  );
}
