import { StyleSheet, Text, View } from 'react-native';

import { bobCartTokens as tokens, globalStyles } from '../../styles/global';

type Props = {
  readonly progress: number;
  readonly stepLabel: string;
};

export function PreferenceProgress({ progress, stepLabel }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${progress * 100}%` }]} />
      </View>
      <Text style={[globalStyles.caption, styles.stepText]}>{stepLabel}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: {
    backgroundColor: tokens.colors.orange,
    borderRadius: tokens.radius.pill,
    height: '100%',
  },
  stepText: {
    textAlign: 'right',
  },
  track: {
    backgroundColor: tokens.colors.chip,
    borderRadius: tokens.radius.pill,
    height: 8,
    overflow: 'hidden',
  },
  wrap: {
    gap: 8,
  },
});
