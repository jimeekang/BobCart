import { CheckCircle2, Circle } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card, TopBar, textStyles } from '../components/primitives';
import { colors, spacing } from '../styles/tokens';

type Props = {
  mode: 'loading' | 'retry';
  onBack: () => void;
  onDone: () => void;
};

export function GenerateStates({ mode, onBack, onDone }: Props) {
  if (mode === 'retry') {
    return (
      <View style={styles.container}>
        <TopBar title="Generate" onBack={onBack} />
        <Text style={textStyles.h1}>Could not finish that plan</Text>
        <Text style={textStyles.body}>
          The meal generator took too long. You can retry or start with a safe
          template.
        </Text>
        <Card warm>
          <Text style={textStyles.h2}>Fallback plan ready</Text>
          <Text style={textStyles.body}>
            Use a conservative 5-meal template within your budget while we retry
            AI in the background.
          </Text>
        </Card>
        <View style={styles.spacer} />
        <Button onPress={onDone}>Try again</Button>
        <Button tone="secondary" onPress={onDone}>
          Use fallback plan
        </Button>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TopBar title="Generating" onBack={onBack} />
      <Text style={textStyles.h1}>Building your weekly plan</Text>
      <Text style={textStyles.body}>
        Checking budget, stores, preferences, and active specials.
      </Text>
      <View style={styles.ring}>
        <Text style={styles.percent}>62%</Text>
      </View>
      {[
        'Matching weekly deals',
        'Building recipes',
        'Estimating prices',
        'Checking restrictions',
      ].map((label, index) => (
        <View key={label} style={styles.checkRow}>
          {index < 3 ? (
            <CheckCircle2 size={20} color={colors.orange} />
          ) : (
            <Circle size={20} color={colors.border} />
          )}
          <Text style={[styles.checkText, index === 3 && styles.pending]}>
            {label}
          </Text>
        </View>
      ))}
      <View style={styles.spacer} />
      <Button onPress={onDone}>Show plan</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  checkRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  checkText: { color: colors.text, fontSize: 14 },
  container: { flex: 1, gap: spacing.lg, padding: spacing.screenX },
  pending: { color: colors.textMuted },
  percent: { color: colors.orangeDark, fontSize: 24, fontWeight: '800' },
  ring: {
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: colors.orange,
    borderRadius: 70,
    borderWidth: 8,
    height: 140,
    justifyContent: 'center',
    marginVertical: spacing.xxl,
    width: 140,
  },
  spacer: { flex: 1 },
});
