import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Bell, CircleUserRound, SlidersHorizontal } from 'lucide-react-native';

import type { AppLanguage } from '@bobcart/core';
import { bobCartTokens as tokens, globalStyles } from '../styles/global';
import { LanguageToggle } from './LanguageToggle';

export function MainTopBar({
  brandLocation,
  language,
  onOpenPreferences,
  onOpenProfile,
  onSetLanguage,
}: {
  readonly brandLocation: string;
  readonly language: AppLanguage;
  readonly onOpenPreferences: () => void;
  readonly onOpenProfile: () => void;
  readonly onSetLanguage: (language: AppLanguage) => void;
}) {
  return (
    <View style={globalStyles.topBar}>
      <View style={[globalStyles.brandRow, styles.brandRow]}>
        <View style={globalStyles.brandMark}>
          <Text style={globalStyles.brandMarkText}>B</Text>
        </View>
        <View style={styles.brandCopy}>
          <Text numberOfLines={1} style={globalStyles.topBarTitle}>
            BobCart
          </Text>
          <Text numberOfLines={1} style={globalStyles.brandSub}>
            {brandLocation}
          </Text>
        </View>
      </View>
      <LanguageToggle language={language} onChange={onSetLanguage} />
      <View style={[globalStyles.row, styles.actions]}>
        <Pressable style={globalStyles.iconButton}>
          <Bell color={tokens.colors.ink} size={18} />
        </Pressable>
        <Pressable onPress={onOpenPreferences} style={globalStyles.iconButton}>
          <SlidersHorizontal color={tokens.colors.ink} size={18} />
        </Pressable>
        <Pressable onPress={onOpenProfile} style={globalStyles.iconButton}>
          <CircleUserRound color={tokens.colors.ink} size={18} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexShrink: 0,
    gap: 6,
  },
  brandCopy: {
    flexShrink: 1,
    minWidth: 0,
  },
  brandRow: {
    flexShrink: 1,
    minWidth: 86,
  },
});
