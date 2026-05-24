import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { ArrowRight } from 'lucide-react-native';

import { bobCartTokens as tokens, globalStyles } from '../../styles/global';
import { useAuth } from './AuthProvider';

export function EmailOtpSignInCard() {
  const { signInWithOtp, status } = useAuth();
  const [email, setEmail] = useState('');
  const sending = status === 'loading';

  return (
    <View style={[globalStyles.card, globalStyles.stack]}>
      <Text style={globalStyles.label}>Sign in with email</Text>
      <TextInput
        autoCapitalize="none"
        autoComplete="email"
        inputMode="email"
        onChangeText={setEmail}
        placeholder="you@example.com"
        placeholderTextColor={tokens.colors.inkFaint}
        style={globalStyles.field}
        value={email}
      />
      <Pressable
        disabled={sending}
        onPress={() => void signInWithOtp(email)}
        style={({ pressed }) => [
          globalStyles.cta,
          globalStyles.ctaDark,
          pressed && globalStyles.authPressed,
        ]}
      >
        <Text style={globalStyles.ctaText}>
          {sending ? 'Sending...' : 'Send login code'}
        </Text>
        {!sending ? (
          <ArrowRight color={tokens.colors.onDark} size={18} />
        ) : null}
      </Pressable>
      {status === 'otpSent' ? (
        <Text style={globalStyles.body}>Check your inbox to finish login.</Text>
      ) : null}
    </View>
  );
}
