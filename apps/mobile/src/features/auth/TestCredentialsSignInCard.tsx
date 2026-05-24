import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { KeyRound } from 'lucide-react-native';

import { bobCartTokens as tokens, globalStyles } from '../../styles/global';
import { useAuth } from './AuthProvider';

export function TestCredentialsSignInCard() {
  const {
    localTestAuthEnabled,
    localTestCredentials,
    signInWithTestCredentials,
    status,
  } = useAuth();
  const [email, setEmail] = useState<string>(localTestCredentials.email);
  const [password, setPassword] = useState<string>(
    localTestCredentials.password,
  );

  if (!localTestAuthEnabled) {
    return null;
  }

  return (
    <View style={[globalStyles.card, globalStyles.stack]}>
      <View style={globalStyles.sectionHeader}>
        <Text style={globalStyles.label}>Test login</Text>
        <Text style={globalStyles.testBadge}>LOCAL ONLY</Text>
      </View>
      <TextInput
        autoCapitalize="none"
        inputMode="email"
        onChangeText={setEmail}
        placeholder="test@bobcart.local"
        placeholderTextColor={tokens.colors.inkFaint}
        style={globalStyles.field}
        value={email}
      />
      <TextInput
        onChangeText={setPassword}
        placeholder="Password"
        placeholderTextColor={tokens.colors.inkFaint}
        secureTextEntry
        style={globalStyles.field}
        value={password}
      />
      <Pressable
        disabled={status === 'loading'}
        onPress={() => void signInWithTestCredentials(email, password)}
        style={({ pressed }) => [
          globalStyles.cta,
          pressed && globalStyles.authPressed,
        ]}
      >
        <KeyRound color={tokens.colors.onDark} size={18} />
        <Text style={globalStyles.ctaText}>Open BobCart</Text>
      </Pressable>
    </View>
  );
}
