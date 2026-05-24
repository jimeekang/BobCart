import { Text, View } from 'react-native';

import { globalStyles } from '../styles/global';
import { mainSavedSections } from './main-app-content';

export function SavedTabContent() {
  return (
    <>
      <Text style={globalStyles.hero}>Saved plans</Text>
      {mainSavedSections.plans.map((plan) => (
        <View key={plan.title} style={globalStyles.rowCard}>
          <View style={[globalStyles.bowl, globalStyles.smallBowl]} />
          <View style={globalStyles.rowMeta}>
            <Text style={globalStyles.rowName}>{plan.title}</Text>
            <Text style={globalStyles.body}>{plan.meta}</Text>
          </View>
        </View>
      ))}
      <View style={globalStyles.warmPanel}>
        <Text style={globalStyles.warmPanelTitle}>Feedback</Text>
        <Text style={globalStyles.warmPanelText}>
          Share what felt useful before we connect live deal data.
        </Text>
      </View>
    </>
  );
}
