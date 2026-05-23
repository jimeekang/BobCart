import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabs, type TabKey } from '../src/components/primitives';
import { AuthGate } from '../src/screens/AuthGate';
import { CartScreens } from '../src/screens/CartScreens';
import { GenerateStates } from '../src/screens/GenerateStates';
import { HomeScreen } from '../src/screens/HomeScreen';
import { MealPlanScreen } from '../src/screens/MealPlanScreen';
import { OnboardingFlow } from '../src/screens/OnboardingFlow';
import { SavedScreen } from '../src/screens/SavedScreen';
import { colors } from '../src/styles/tokens';

type Screen = 'auth' | 'onboarding' | 'tabs' | 'generating' | 'retry';

export default function Index() {
  const [screen, setScreen] = useState<Screen>('auth');
  const [tab, setTab] = useState<TabKey>('home');
  const [step, setStep] = useState(0);
  const showTabs = screen === 'tabs';

  const content = useMemo(() => {
    if (screen === 'auth') {
      return <AuthGate onStart={() => setScreen('onboarding')} />;
    }
    if (screen === 'onboarding') {
      return (
        <OnboardingFlow
          step={step}
          onBack={() =>
            step === 0 ? setScreen('auth') : setStep((value) => value - 1)
          }
          onNext={() =>
            step === 10
              ? setScreen('generating')
              : setStep((value) => value + 1)
          }
        />
      );
    }
    if (screen === 'generating' || screen === 'retry') {
      return (
        <GenerateStates
          mode={screen === 'generating' ? 'loading' : 'retry'}
          onBack={() => setScreen('tabs')}
          onDone={() => {
            setTab('plan');
            setScreen('tabs');
          }}
        />
      );
    }
    if (tab === 'plan') {
      return <MealPlanScreen onCart={() => setTab('cart')} />;
    }
    if (tab === 'cart') {
      return <CartScreens />;
    }
    if (tab === 'saved') {
      return <SavedScreen onOpenPlan={() => setTab('plan')} />;
    }
    return (
      <HomeScreen
        onGenerate={() => setScreen('generating')}
        onOpenPlan={() => setTab('plan')}
      />
    );
  }, [screen, step, tab]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.content}>{content}</View>
      {showTabs && <BottomTabs active={tab} onChange={setTab} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1 },
  safe: { backgroundColor: colors.background, flex: 1 },
});
