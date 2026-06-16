import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';

import { bobCartTokens as tokens, globalStyles } from '../styles/global';

type Props = {
  readonly onBack?: () => void;
  readonly rightAction?: ReactNode;
  readonly title: string;
};

export function SubscreenHeader({ onBack, rightAction, title }: Props) {
  return (
    <View style={globalStyles.topBar}>
      {onBack ? (
        <Pressable onPress={onBack} style={globalStyles.iconButton}>
          <ChevronLeft color={tokens.colors.ink} size={18} />
        </Pressable>
      ) : (
        <View style={styles.slot} />
      )}
      <Text numberOfLines={1} style={[globalStyles.topBarTitle, styles.title]}>
        {title}
      </Text>
      <View style={styles.slot}>{rightAction}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  slot: {
    alignItems: 'flex-end',
    width: 38,
  },
  title: {
    flex: 1,
    marginHorizontal: 12,
    textAlign: 'center',
  },
});
