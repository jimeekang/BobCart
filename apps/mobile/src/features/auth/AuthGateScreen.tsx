import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ArrowRight } from 'lucide-react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

import { bobCartTokens as tokens, globalStyles } from '../../styles/global';
import { useAuth } from './AuthProvider';

function BowlIllustration() {
  return (
    <View style={globalStyles.bowl}>
      <Svg height="76%" width="76%" viewBox="0 0 100 100">
        <Defs>
          <RadialGradient id="bowl" cx="50%" cy="45%" r="60%">
            <Stop offset="0%" stopColor="#F7C190" />
            <Stop offset="55%" stopColor="#E89B5C" />
            <Stop offset="56%" stopColor="#2E1F18" />
            <Stop offset="100%" stopColor="#1A100C" />
          </RadialGradient>
        </Defs>
        <Circle cx="50" cy="50" fill="url(#bowl)" r="50" />
        {/* ingredient flecks */}
        <Circle cx="40" cy="38" fill="#F08A3C" r="6" />
        <Circle cx="66" cy="48" fill="#C45A3F" r="5" />
        <Circle cx="38" cy="64" fill="#6F8C5C" r="5" />
        <Circle cx="60" cy="68" fill="#FFE0A8" r="4" />
      </Svg>
    </View>
  );
}

export function AuthGateScreen() {
  const { error, signInWithOtp, status } = useAuth();
  const [email, setEmail] = useState('');
  const sending = status === 'loading';

  return (
    <SafeAreaView style={globalStyles.safe}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={globalStyles.eyebrow}>BobCart · beta</Text>

        <View style={styles.bowlWrap}>
          <BowlIllustration />
        </View>

        <View style={styles.heroBlock}>
          <Text style={globalStyles.hero}>
            Plan meals.{'\n'}
            <Text style={globalStyles.heroAccent}>Shop</Text> smarter.
          </Text>
          <Text style={[globalStyles.body, styles.heroBody]}>
            Budget-friendly Australia-friendly Asian-inspired dinners, matched
            with this week&apos;s local specials around you.
          </Text>
        </View>

        <View style={globalStyles.warmPanel}>
          <Text style={globalStyles.warmPanelTitle}>
            Built for real grocery runs
          </Text>
          <Text style={globalStyles.warmPanelText}>
            Estimated prices, store-split lists, and simple swaps when items go
            up in price.
          </Text>
        </View>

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
              pressed && styles.pressed,
            ]}
          >
            <Text style={globalStyles.ctaText}>
              {sending ? 'Sending…' : 'Send login code'}
            </Text>
            {!sending ? (
              <ArrowRight color={tokens.colors.onDark} size={18} />
            ) : null}
          </Pressable>
          {status === 'otpSent' ? (
            <Text style={globalStyles.body}>
              Check your inbox to finish login.
            </Text>
          ) : null}
          {error ? <Text style={globalStyles.error}>{error}</Text> : null}
        </View>

        <View style={globalStyles.stack}>
          <Pressable
            disabled
            style={[globalStyles.ctaSecondary, styles.social]}
          >
            <Text style={globalStyles.ctaSecondaryText}>
              Continue with Apple
            </Text>
          </Pressable>
          <Pressable
            disabled
            style={[globalStyles.ctaSecondary, styles.social]}
          >
            <Text style={globalStyles.ctaSecondaryText}>
              Continue with Google
            </Text>
          </Pressable>
        </View>

        <Text style={[globalStyles.caption, styles.terms]}>
          By continuing, you agree to BobCart terms and privacy.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    gap: 24,
    paddingBottom: 40,
    paddingHorizontal: tokens.space.screenX,
    paddingTop: 24,
  },
  bowlWrap: {
    alignItems: 'center',
  },
  heroBlock: {
    gap: 14,
  },
  heroBody: {
    maxWidth: 300,
  },
  pressed: {
    opacity: 0.85,
  },
  social: {
    opacity: 0.55,
  },
  terms: {
    textAlign: 'center',
  },
});
