import { Apple, Mail } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card, textStyles } from '../components/primitives';
import { FoodBowl } from '../components/recipe-art';
import { colors, spacing } from '../styles/tokens';

type Props = {
  onStart: () => void;
};

export function AuthGate({ onStart }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <FoodBowl size={112} />
        <View style={styles.copy}>
          <Text style={textStyles.h1}>BabCart</Text>
          <Text style={textStyles.body}>
            Meal planning that respects your budget, your stores, and your week.
          </Text>
        </View>
      </View>
      <Card warm>
        <Text style={styles.panelTitle}>Built for real grocery runs</Text>
        <Text style={styles.panelBody}>
          Estimated prices, store split lists, and simple swaps when items are
          expensive.
        </Text>
      </Card>
      <View style={styles.actions}>
        <Button tone="dark" icon={Apple} onPress={onStart}>
          Continue with Apple
        </Button>
        <Button tone="secondary" onPress={onStart}>
          Continue with Google
        </Button>
        <Button tone="secondary" icon={Mail} onPress={onStart}>
          Use email
        </Button>
      </View>
      <Text style={styles.terms}>
        By continuing, you agree to BabCart terms and privacy policy.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: { gap: spacing.md },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenX,
    paddingVertical: spacing.xl,
  },
  copy: { gap: spacing.sm },
  hero: { gap: spacing.xl, marginTop: 72 },
  panelBody: {
    color: colors.surface,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.md,
  },
  panelTitle: { color: colors.surface, fontSize: 20, fontWeight: '800' },
  terms: { color: colors.textMuted, fontSize: 10, textAlign: 'center' },
});
