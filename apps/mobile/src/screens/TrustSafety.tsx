import { Text, View } from 'react-native';
import { Button, Card, textStyles } from '../components/primitives';
import { styles } from './savedStyles';

export function TrustSafety() {
  return (
    <View style={styles.section}>
      <Text style={textStyles.h2}>Clear limits, no surprises</Text>
      {[
        ['Estimated prices', 'Store, region, and dates can change.'],
        ['Deal sources', 'Badges reference public or approved weekly deals.'],
        ['Allergy safety', 'Not medical advice. Always check labels.'],
        ['Privacy', 'Suburb/postcode is enough for deal regions.'],
      ].map(([title, body]) => (
        <Card key={title}>
          <Text style={styles.title}>{title}</Text>
          <Text style={textStyles.label}>{body}</Text>
        </Card>
      ))}
      <Button>Done</Button>
    </View>
  );
}
