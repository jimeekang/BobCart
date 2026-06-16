import { Pressable, Text, View } from 'react-native';
import { ArrowRight, Save } from 'lucide-react-native';

import type { AppLanguage } from '@bobcart/core';
import { bobCartTokens as tokens, globalStyles } from '../../styles/global';
import { getPreferenceSaveMessage } from './preference-save-feedback';

type PreferenceStatus = 'empty' | 'error' | 'loading' | 'saved';

type Props = {
  readonly error: string | null;
  readonly hasCompletedSave: boolean;
  readonly isFinalStep: boolean;
  readonly language: AppLanguage;
  readonly onPress: () => void;
  readonly primaryLabel: string;
  readonly primaryDisabled: boolean;
  readonly status: PreferenceStatus;
};

export function PreferenceActionBar({
  error,
  hasCompletedSave,
  isFinalStep,
  language,
  onPress,
  primaryDisabled,
  primaryLabel,
  status,
}: Props) {
  const message = getPreferenceSaveMessage(hasCompletedSave, status, language);
  const Icon = isFinalStep ? Save : ArrowRight;
  return (
    <View style={globalStyles.actionBar}>
      {error ? <Text style={globalStyles.error}>{error}</Text> : null}
      {message ? <Text style={globalStyles.success}>{message}</Text> : null}
      <Pressable
        accessibilityState={{ disabled: primaryDisabled }}
        disabled={primaryDisabled}
        onPress={onPress}
        style={[globalStyles.cta, primaryDisabled ? { opacity: 0.5 } : null]}
      >
        <Icon color={tokens.colors.onDark} size={18} />
        <Text style={globalStyles.ctaText}>{primaryLabel}</Text>
      </Pressable>
    </View>
  );
}
