import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { globalStyles } from '../../styles/global';
import { useAuth } from './AuthProvider';

export function AuthGateScreen() {
  const { error, signInWithOtp, status } = useAuth();
  const [email, setEmail] = useState('');

  return (
    <SafeAreaView style={globalStyles.safe}>
      <StatusBar style="dark" />
      <View style={globalStyles.content}>
        <View style={globalStyles.stack}>
          <Text style={globalStyles.h1}>BabCart</Text>
          <Text style={globalStyles.body}>
            Meal planning that respects your budget, stores, and week.
          </Text>
        </View>
        <View style={globalStyles.warmPanel}>
          <Text style={globalStyles.warmPanelTitle}>
            Built for real grocery runs
          </Text>
          <Text style={globalStyles.warmPanelText}>
            Estimated prices, store split lists, and simple swaps when items are
            expensive.
          </Text>
        </View>
        <View style={globalStyles.stack}>
          <Pressable style={[globalStyles.cta, globalStyles.ctaDark]} disabled>
            <Text style={globalStyles.ctaText}>Continue with Apple</Text>
          </Pressable>
          <Pressable style={globalStyles.cta} disabled>
            <Text style={globalStyles.ctaText}>Continue with Google</Text>
          </Pressable>
        </View>
        <View style={[globalStyles.card, globalStyles.stack]}>
          <Text style={globalStyles.label}>Email OTP</Text>
          <TextInput
            autoCapitalize="none"
            autoComplete="email"
            inputMode="email"
            onChangeText={setEmail}
            placeholder="you@example.com"
            style={globalStyles.field}
            value={email}
          />
          <Pressable
            onPress={() => void signInWithOtp(email)}
            style={globalStyles.cta}
          >
            <Text style={globalStyles.ctaText}>
              {status === 'loading' ? 'Sending' : 'Send login code'}
            </Text>
          </Pressable>
          {status === 'otpSent' ? (
            <Text style={globalStyles.body}>
              Check your inbox to finish login.
            </Text>
          ) : null}
          {error ? <Text style={globalStyles.error}>{error}</Text> : null}
        </View>
      </View>
    </SafeAreaView>
  );
}
