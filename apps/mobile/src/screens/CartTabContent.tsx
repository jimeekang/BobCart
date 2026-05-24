import { Text, View } from 'react-native';

import { globalStyles } from '../styles/global';
import { mainCartSections } from './main-app-content';

export function CartTabContent() {
  return (
    <>
      <Text style={globalStyles.hero}>Smart cart</Text>
      {mainCartSections.groups.map((group) => (
        <View key={group.store} style={globalStyles.stack}>
          <View style={globalStyles.sectionHeader}>
            <Text style={globalStyles.h2}>{group.store}</Text>
            <Text style={globalStyles.sectionAction}>Estimated</Text>
          </View>
          <View style={globalStyles.listCard}>
            {group.items.map((item) => (
              <View key={item.name} style={globalStyles.listItem}>
                <View style={globalStyles.marker} />
                <View style={globalStyles.rowMeta}>
                  <Text style={globalStyles.rowName}>{item.name}</Text>
                  <Text style={globalStyles.tag}>{item.badge}</Text>
                </View>
                <Text style={globalStyles.rowPrice}>{item.price}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </>
  );
}
