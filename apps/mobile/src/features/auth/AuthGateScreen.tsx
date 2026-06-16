import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { globalStyles } from '../../styles/global';
import { AuthBowlIllustration } from './AuthBowlIllustration';
import { EmailPasswordAuthCard } from './EmailPasswordAuthCard';
import { TestCredentialsSignInCard } from './TestCredentialsSignInCard';
import { useAuth } from './AuthProvider';

export function AuthGateScreen() {
  const { error } = useAuth();

  return (
    <SafeAreaView style={globalStyles.safe}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={globalStyles.authScroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={globalStyles.eyebrow}>BobCart · beta</Text>

        <View style={globalStyles.authBowlWrap}>
          <AuthBowlIllustration />
        </View>

        <View style={globalStyles.authHeroBlock}>
          <Text style={globalStyles.hero}>
            Plan meals.{'\n'}
            <Text style={globalStyles.heroAccent}>Shop</Text> smarter.
          </Text>
          <Text style={[globalStyles.body, globalStyles.authHeroBody]}>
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

        <EmailPasswordAuthCard />
        <TestCredentialsSignInCard />
        {error ? <Text style={globalStyles.error}>{error}</Text> : null}

        <View style={globalStyles.stack}>
          <Pressable
            accessibilityState={{ disabled: true }}
            disabled
            style={[globalStyles.ctaSecondary, globalStyles.authMutedAction]}
          >
            <Text style={globalStyles.ctaSecondaryText}>
              Continue with Apple
            </Text>
          </Pressable>
          <Pressable
            accessibilityState={{ disabled: true }}
            disabled
            style={[globalStyles.ctaSecondary, globalStyles.authMutedAction]}
          >
            <Text style={globalStyles.ctaSecondaryText}>
              Continue with Google
            </Text>
          </Pressable>
        </View>

        <Text style={[globalStyles.caption, globalStyles.authTerms]}>
          By continuing, you agree to BobCart terms and privacy.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
