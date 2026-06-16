import { Pressable, Text, View } from 'react-native';

import type { AppLanguage } from '@bobcart/core';
import { globalStyles } from '../styles/global';
import type { getMainAppModel } from './main-app-model';

export function PlanTabContent({
  language,
  onSavePlan,
  model,
}: {
  readonly language: AppLanguage;
  readonly model: ReturnType<typeof getMainAppModel>;
  readonly onSavePlan: () => void;
}) {
  const copy = language === 'ko' ? koreanCopy : englishCopy;
  return (
    <>
      <View style={globalStyles.warmPanel}>
        <Text style={globalStyles.warmPanelText}>{copy.total}</Text>
        <Text style={globalStyles.warmPanelTitle}>{model.planTotal}</Text>
      </View>
      <View style={globalStyles.statGrid}>
        <View style={globalStyles.statCard}>
          <Text style={globalStyles.caption}>{copy.meals}</Text>
          <Text style={globalStyles.statValue}>
            {model.plan.recipes.length}
          </Text>
        </View>
        <View style={globalStyles.statCard}>
          <Text style={globalStyles.caption}>{copy.stores}</Text>
          <Text style={globalStyles.statValue}>2</Text>
        </View>
        <View style={globalStyles.statCard}>
          <Text style={globalStyles.caption}>{copy.budget}</Text>
          <Text style={globalStyles.statValue}>A$50</Text>
        </View>
      </View>
      <View style={globalStyles.sectionHeader}>
        <Text style={globalStyles.h2}>{copy.thisWeek}</Text>
        <Text style={globalStyles.sectionAction}>{copy.regenerate}</Text>
      </View>
      {model.meals.map((meal) => (
        <View key={meal.id} style={globalStyles.rowCard}>
          <View style={[globalStyles.bowl, globalStyles.smallBowl]} />
          <View style={globalStyles.rowMeta}>
            <Text numberOfLines={2} style={globalStyles.rowName}>
              {meal.name}
            </Text>
            <Text style={globalStyles.body}>{meal.meta}</Text>
          </View>
        </View>
      ))}
      <Pressable onPress={onSavePlan} style={globalStyles.cta}>
        <Text style={globalStyles.ctaText}>{copy.save}</Text>
      </Pressable>
    </>
  );
}

const englishCopy = {
  budget: 'Budget',
  meals: 'Meals',
  regenerate: 'Regenerate',
  save: 'Save plan',
  stores: 'Stores',
  thisWeek: 'This week',
  total: 'Estimated plan total',
};

const koreanCopy = {
  budget: '예산',
  meals: '끼니',
  regenerate: '다시 만들기',
  save: '식단 저장',
  stores: '마트',
  thisWeek: '이번 주',
  total: '예상 식단 합계',
};
