import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { LogIn, UserPlus } from 'lucide-react-native';

import { bobCartTokens as tokens, globalStyles } from '../../styles/global';
import { useAuth } from './AuthProvider';

type AuthFormMode = 'signIn' | 'signUp';

const copy = {
  signIn: {
    button: 'Sign in',
    helper: 'Use the email and password for your BobCart account.',
    title: 'Email login',
  },
  signUp: {
    button: 'Create account',
    helper:
      'Create an account with email and password. Email code comes later.',
    title: 'Sign up',
  },
} as const;

export function EmailPasswordAuthCard() {
  const { signInWithPassword, signUpWithEmailPassword, status } = useAuth();
  const [email, setEmail] = useState('');
  const [mode, setMode] = useState<AuthFormMode>('signIn');
  const [password, setPassword] = useState('');
  const loading = status === 'loading';
  const active = copy[mode];
  const Icon = mode === 'signIn' ? LogIn : UserPlus;

  const submit = () => {
    if (mode === 'signIn') {
      void signInWithPassword(email, password);
      return;
    }
    void signUpWithEmailPassword(email, password);
  };

  return (
    <View style={[globalStyles.card, globalStyles.stack]}>
      <View style={globalStyles.authSegment}>
        <Pressable
          onPress={() => setMode('signIn')}
          style={[
            globalStyles.authSegmentItem,
            mode === 'signIn' && globalStyles.authSegmentActive,
          ]}
        >
          <Text style={globalStyles.authSegmentText}>Sign in</Text>
        </Pressable>
        <Pressable
          onPress={() => setMode('signUp')}
          style={[
            globalStyles.authSegmentItem,
            mode === 'signUp' && globalStyles.authSegmentActive,
          ]}
        >
          <Text style={globalStyles.authSegmentText}>Sign up</Text>
        </Pressable>
      </View>
      <Text style={globalStyles.label}>{active.title}</Text>
      <Text style={globalStyles.caption}>{active.helper}</Text>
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
      <TextInput
        autoComplete="password"
        onChangeText={setPassword}
        placeholder="Password"
        placeholderTextColor={tokens.colors.inkFaint}
        secureTextEntry
        style={globalStyles.field}
        value={password}
      />
      <Pressable
        disabled={loading}
        onPress={submit}
        style={({ pressed }) => [
          globalStyles.cta,
          globalStyles.ctaDark,
          pressed && globalStyles.authPressed,
        ]}
      >
        <Text style={globalStyles.ctaText}>
          {loading ? 'Working...' : active.button}
        </Text>
        {!loading ? <Icon color={tokens.colors.onDark} size={18} /> : null}
      </Pressable>
      {status === 'confirmationRequired' ? (
        <Text style={globalStyles.body}>
          Check your email to confirm the account, then sign in.
        </Text>
      ) : null}
      {status === 'signedUp' ? (
        <Text style={globalStyles.success}>
          Account created successfully. Opening BobCart...
        </Text>
      ) : null}
    </View>
  );
}
