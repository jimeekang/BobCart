import { Text, View } from 'react-native';

import { globalStyles } from '../styles/global';
import { mainPlanSections } from './main-app-content';

export function PlanTabContent() {
  return (
    <>
      <View style={globalStyles.warmPanel}>
        <Text style={globalStyles.warmPanelText}>Estimated plan total</Text>
        <Text style={globalStyles.warmPanelTitle}>
          {mainPlanSections.estimatedTotal}
        </Text>
      </View>
      <View style={globalStyles.statGrid}>
        <View style={globalStyles.statCard}>
          <Text style={globalStyles.caption}>Meals</Text>
          <Text style={globalStyles.statValue}>5</Text>
        </View>
        <View style={globalStyles.statCard}>
          <Text style={globalStyles.caption}>Stores</Text>
          <Text style={globalStyles.statValue}>2</Text>
        </View>
        <View style={globalStyles.statCard}>
          <Text style={globalStyles.caption}>Budget</Text>
          <Text style={globalStyles.statValue}>A$50</Text>
        </View>
      </View>
      <View style={globalStyles.sectionHeader}>
        <Text style={globalStyles.h2}>This week</Text>
        <Text style={globalStyles.sectionAction}>Regenerate</Text>
      </View>
      {mainPlanSections.meals.map((meal) => (
        <View key={meal.name} style={globalStyles.rowCard}>
          <View style={[globalStyles.bowl, globalStyles.smallBowl]} />
          <View style={globalStyles.rowMeta}>
            <Text style={globalStyles.rowName}>{meal.name}</Text>
            <Text style={globalStyles.body}>{meal.meta}</Text>
          </View>
        </View>
      ))}
    </>
  );
}
