import { Pressable, Text, View } from 'react-native';
import { ArrowRight, Search, SlidersHorizontal } from 'lucide-react-native';

import { bobCartTokens as tokens, globalStyles } from '../styles/global';
import { mainHomeSections } from './main-app-content';
import type { MainPreferenceSummary } from './main-preference-summary';

export function HomeTabContent({
  preferenceSummary,
}: {
  readonly preferenceSummary: MainPreferenceSummary;
}) {
  return (
    <>
      <Text style={globalStyles.hero}>{mainHomeSections.heroTitle}</Text>
      <View style={globalStyles.searchBar}>
        <Search color={tokens.colors.inkFaint} size={18} />
        <Text style={globalStyles.body}>Search meals, ingredients, stores</Text>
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
        <Text style={globalStyles.warmPanelTitle}>Generate a weekly plan</Text>
        <Text style={globalStyles.warmPanelText}>
          {mainHomeSections.trustCopy}
        </Text>
      </View>
      <View style={globalStyles.sectionHeader}>
        <Text style={globalStyles.h2}>Recent plan</Text>
        <Text style={globalStyles.sectionAction}>View all</Text>
      </View>
      <Pressable style={globalStyles.rowCard}>
        <View style={[globalStyles.bowl, globalStyles.smallBowl]} />
        <View style={globalStyles.rowMeta}>
          <Text style={globalStyles.rowName}>
            {mainHomeSections.recentPlan.title}
          </Text>
          <Text style={globalStyles.body}>
            {preferenceSummary.recentPlanSubtitle}
          </Text>
        </View>
        <Text style={globalStyles.rowPrice}>
          {mainHomeSections.recentPlan.price}
        </Text>
      </Pressable>
      <View style={globalStyles.sectionHeader}>
        <Text style={globalStyles.h2}>Weekly deals</Text>
        <ArrowRight color={tokens.colors.inkMuted} size={18} />
      </View>
      <View style={globalStyles.dealGrid}>
        {mainHomeSections.deals.map((deal) => (
          <View key={deal.store} style={globalStyles.dealTile}>
            <Text style={globalStyles.rowName}>{deal.store}</Text>
            <Text style={globalStyles.tag}>{deal.tag}</Text>
            <Text style={globalStyles.body}>{deal.category}</Text>
          </View>
        ))}
      </View>
    </>
  );
}
