import { MapPin } from 'lucide-react-native';
import { ScrollView, Text, View } from 'react-native';
import {
  Button,
  Chip,
  SelectionRow,
  TopBar,
  textStyles,
} from '../components/primitives';
import { FoodBowl } from '../components/recipe-art';
import { demoSummary } from '../data/demo';
import { colors } from '../styles/tokens';
import { onboardingSteps } from './onboardingSteps';
import { styles } from './onboardingStyles';

type Props = {
  step: number;
  onBack: () => void;
  onNext: () => void;
};

export function OnboardingFlow({ step, onBack, onNext }: Props) {
  const [title, subtitle, options, selected] = onboardingSteps[step];
  const progress = `${((step + 1) / onboardingSteps.length) * 100}%` as const;

  return (
    <View style={styles.container}>
      <TopBar title={step === 0 ? 'Welcome' : 'Setup'} onBack={onBack} />
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: progress }]} />
      </View>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {step === 0 && <FoodBowl size={96} />}
        {step === 6 && (
          <MapPin size={94} color={colors.orange} style={styles.locationIcon} />
        )}
        <Text style={textStyles.h1}>{title}</Text>
        <Text style={textStyles.body}>{subtitle}</Text>
        {step === 10 ? (
          <Summary />
        ) : (
          <Choices options={[...options]} selected={selected} />
        )}
      </ScrollView>
      <Button onPress={onNext}>
        {step === 10 ? 'Generate first plan' : 'Continue'}
      </Button>
      <Text style={styles.counter}>{step + 1}/11</Text>
    </View>
  );
}

function Choices({
  options,
  selected,
}: {
  options: string[];
  selected: number;
}) {
  if (options.length > 4) {
    return (
      <View style={styles.chips}>
        {options.map((option, index) => (
          <Chip
            key={option}
            label={option}
            selected={index === selected || index === 0}
          />
        ))}
      </View>
    );
  }
  return (
    <View style={styles.options}>
      {options.map((option, index) => (
        <SelectionRow
          key={option}
          title={option}
          subtitle={index === selected ? 'selected' : 'available'}
          selected={index === selected || options.length === 4}
        />
      ))}
    </View>
  );
}

function Summary() {
  const rows = [
    ['Budget', demoSummary.budget],
    ['Meals', demoSummary.meals],
    ['Stores', demoSummary.stores],
    ['Tastes', demoSummary.tastes],
    ['Kitchen', demoSummary.kitchen],
    ['Location', demoSummary.location],
  ];
  return (
    <View style={styles.summary}>
      {rows.map(([label, value]) => (
        <View key={label} style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>{label}</Text>
          <Text style={styles.summaryValue}>{value}</Text>
        </View>
      ))}
    </View>
  );
}
