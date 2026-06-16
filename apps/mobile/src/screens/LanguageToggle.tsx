import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { AppLanguage } from '@bobcart/core';
import { globalStyles } from '../styles/global';

export function LanguageToggle({
  language,
  onChange,
}: {
  readonly language: AppLanguage;
  readonly onChange: (language: AppLanguage) => void;
}) {
  return (
    <View style={[globalStyles.row, styles.row]}>
      {(['en', 'ko'] as const).map((option) => {
        const active = option === language;
        return (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            style={[
              globalStyles.chip,
              styles.chip,
              active && globalStyles.darkChip,
            ]}
          >
            <Text
              style={[
                globalStyles.chipText,
                active && globalStyles.darkChipText,
              ]}
            >
              {option === 'en' ? 'EN' : 'KR'}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  row: {
    flexShrink: 0,
    gap: 6,
  },
});
