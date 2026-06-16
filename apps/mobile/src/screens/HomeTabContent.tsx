import { Pressable, Text, View } from 'react-native';
import { ArrowRight, Search, SlidersHorizontal } from 'lucide-react-native';

import type { AppLanguage } from '@bobcart/core';
import { bobCartTokens as tokens, globalStyles } from '../styles/global';
import { mainHomeSections } from './main-app-content';
import type { getMainAppModel } from './main-app-model';
import type { MainPreferenceSummary } from './main-preference-summary';

export function HomeTabContent({
  language,
  model,
  preferenceSummary,
}: {
  readonly language: AppLanguage;
  readonly model: ReturnType<typeof getMainAppModel>;
  readonly preferenceSummary: MainPreferenceSummary;
}) {
  const copy = language === 'ko' ? koreanCopy : englishCopy;
  return (
    <>
      <Text style={globalStyles.hero}>{copy.hero}</Text>
      <View style={globalStyles.searchBar}>
        <Search color={tokens.colors.inkFaint} size={18} />
        <Text style={globalStyles.body}>{copy.search}</Text>
        <SlidersHorizontal color={tokens.colors.ink} size={18} />
      </View>
      <View style={globalStyles.rowWrap}>
        {preferenceSummary.filterChips.map((chip, index) => (
          <View
            key={chip}
            style={[globalStyles.chip, index === 0 && globalStyles.darkChip]}
          >
            <Text
              style={[
                globalStyles.chipText,
                index === 0 && globalStyles.darkChipText,
              ]}
            >
              {chip}
            </Text>
          </View>
        ))}
      </View>
      <View style={globalStyles.warmPanel}>
        <Text style={globalStyles.warmPanelTitle}>{copy.generate}</Text>
        <Text style={globalStyles.warmPanelText}>{copy.trust}</Text>
      </View>
      <View style={globalStyles.sectionHeader}>
        <Text style={globalStyles.h2}>{copy.recent}</Text>
        <Text style={globalStyles.sectionAction}>{copy.viewAll}</Text>
      </View>
      <Pressable style={globalStyles.rowCard}>
        <View style={[globalStyles.bowl, globalStyles.smallBowl]} />
        <View style={globalStyles.rowMeta}>
          <Text style={globalStyles.rowName}>{copy.recentTitle}</Text>
          <Text style={globalStyles.body}>
            {preferenceSummary.recentPlanSubtitle}
          </Text>
        </View>
        <Text style={globalStyles.rowPrice}>{model.planTotal}</Text>
      </Pressable>
      <View style={globalStyles.sectionHeader}>
        <Text style={globalStyles.h2}>{copy.weeklyDeals}</Text>
        <ArrowRight color={tokens.colors.inkMuted} size={18} />
      </View>
      <View style={globalStyles.dealGrid}>
        {model.dealTiles.map((deal) => (
          <View
            key={`${deal.store}.${deal.category}`}
            style={globalStyles.dealTile}
          >
            <Text style={globalStyles.rowName}>{deal.store}</Text>
            <Text style={globalStyles.tag}>{deal.tag}</Text>
            <Text style={globalStyles.body}>{deal.category}</Text>
          </View>
        ))}
      </View>
      <View style={globalStyles.sectionHeader}>
        <Text style={globalStyles.h2}>{copy.compare}</Text>
        <Text style={globalStyles.sectionAction}>{copy.mockApi}</Text>
      </View>
      {model.saleComparisons.map((comparison) => (
        <View key={comparison.ingredientName} style={globalStyles.listCard}>
          <Text style={globalStyles.rowName}>{comparison.ingredientName}</Text>
          {comparison.offers.map((offer) => (
            <View key={offer.store} style={globalStyles.listItem}>
              <View style={globalStyles.marker} />
              <View style={globalStyles.rowMeta}>
                <Text style={globalStyles.rowName}>{offer.store}</Text>
                <Text style={globalStyles.tag}>{offer.label}</Text>
              </View>
              <Text style={globalStyles.rowPrice}>{offer.price}</Text>
            </View>
          ))}
        </View>
      ))}
      <View style={globalStyles.warmPanel}>
        <Text style={globalStyles.warmPanelTitle}>{copy.trustTitle}</Text>
        <Text style={globalStyles.warmPanelText}>{copy.disclaimer}</Text>
      </View>
    </>
  );
}

const englishCopy = {
  compare: 'Compare marts',
  disclaimer:
    'Prices vary by store, date, and region. BobCart is not allergy or medical advice.',
  generate: 'Generate a weekly plan',
  hero: mainHomeSections.heroTitle,
  mockApi: 'Mock API',
  recent: 'Recent plan',
  recentTitle: mainHomeSections.recentPlan.title,
  search: 'Search meals, ingredients, stores',
  trust: mainHomeSections.trustCopy,
  trustTitle: 'Planning estimate',
  viewAll: 'View all',
  weeklyDeals: 'Weekly deals',
};

const koreanCopy = {
  compare: '마트 비교',
  disclaimer:
    '가격은 매장, 날짜, 지역에 따라 달라질 수 있습니다. BobCart는 알레르기 또는 의료 조언이 아닙니다.',
  generate: '주간 식단 만들기',
  hero: mainHomeSections.heroTitleKo,
  mockApi: '목업 API',
  recent: '최근 식단',
  recentTitle: mainHomeSections.recentPlan.titleKo,
  search: '식단, 재료, 마트 검색',
  trust: mainHomeSections.trustCopyKo,
  trustTitle: '계획용 예상값',
  viewAll: '전체 보기',
  weeklyDeals: '이번 주 할인',
};
