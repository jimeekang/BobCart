import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ComponentType,
} from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Bell,
  Bookmark,
  CalendarDays,
  CircleUserRound,
  Home,
  SlidersHorizontal,
  ShoppingCart,
} from 'lucide-react-native';

import { defaultOnboarding, loadOnboardingPreferences } from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import { supabase } from '../config/supabase';
import { bobCartTokens as tokens, globalStyles } from '../styles/global';
import { useAuth } from '../features/auth/AuthProvider';
import { ProfileSettingsScreen } from '../features/auth/ProfileSettingsScreen';
import { PreferenceScreen } from '../features/onboarding/PreferenceScreen';
import { LocalPreferenceRepository } from '../features/onboarding/local-preference-repository';
import {
  SupabasePreferenceRepository,
  type SupabasePreferenceClient,
} from '../features/onboarding/supabase-preference-repository';
import { CartTabContent } from './CartTabContent';
import { HomeTabContent } from './HomeTabContent';
import { mainAppTabs, type MainTabKey } from './main-app-content';
import {
  closeProfileSettings,
  closePreferences,
  initialMainViewState,
  openProfileSettings,
  openPreferences,
  selectMainTab,
} from './main-app-navigation';
import { getMainPreferenceSummary } from './main-preference-summary';
import { PlanTabContent } from './PlanTabContent';
import { SavedTabContent } from './SavedTabContent';

const tabIcons: Record<
  MainTabKey,
  ComponentType<{ color: string; size: number }>
> = {
  cart: ShoppingCart,
  home: Home,
  plan: CalendarDays,
  saved: Bookmark,
};

function ActiveContent({
  preferenceSummary,
  tab,
}: {
  readonly preferenceSummary: ReturnType<typeof getMainPreferenceSummary>;
  readonly tab: MainTabKey;
}) {
  if (tab === 'plan') return <PlanTabContent />;
  if (tab === 'cart') return <CartTabContent />;
  if (tab === 'saved') return <SavedTabContent />;
  return <HomeTabContent preferenceSummary={preferenceSummary} />;
}

export function MainAppScreen() {
  const { authMode, session } = useAuth();
  const [navigation, setNavigation] = useState(initialMainViewState);
  const [preferences, setPreferences] =
    useState<OnboardingPreferences>(defaultOnboarding);
  const preferenceSummary = getMainPreferenceSummary(preferences);
  const repository = useMemo(
    () =>
      authMode === 'localTest'
        ? new LocalPreferenceRepository(AsyncStorage)
        : supabase
          ? new SupabasePreferenceRepository(
              supabase as unknown as SupabasePreferenceClient,
            )
          : null,
    [authMode],
  );

  const refreshPreferences = useCallback(async () => {
    if (!repository || !session) return;
    const result = await loadOnboardingPreferences(repository, session.userId);
    if (result.ok && result.value) setPreferences(result.value);
  }, [repository, session]);

  useEffect(() => {
    void refreshPreferences();
  }, [refreshPreferences]);

  if (navigation.profileOpen) {
    return (
      <ProfileSettingsScreen
        onBack={() => setNavigation((current) => closeProfileSettings(current))}
      />
    );
  }

  if (navigation.preferencesOpen) {
    return (
      <PreferenceScreen
        onBack={() => setNavigation((current) => closePreferences(current))}
        onSaved={setPreferences}
      />
    );
  }

  return (
    <SafeAreaView style={globalStyles.safe}>
      <StatusBar style="dark" />
      <View style={globalStyles.topBar}>
        <View style={globalStyles.brandRow}>
          <View style={globalStyles.brandMark}>
            <Text style={globalStyles.brandMarkText}>B</Text>
          </View>
          <View>
            <Text style={globalStyles.topBarTitle}>BobCart</Text>
            <Text style={globalStyles.brandSub}>
              {preferenceSummary.brandLocation}
            </Text>
          </View>
        </View>
        <View style={globalStyles.row}>
          <Pressable style={globalStyles.iconButton}>
            <Bell color={tokens.colors.ink} size={18} />
          </Pressable>
          <Pressable
            onPress={() => setNavigation((current) => openPreferences(current))}
            style={globalStyles.iconButton}
          >
            <SlidersHorizontal color={tokens.colors.ink} size={18} />
          </Pressable>
          <Pressable
            onPress={() =>
              setNavigation((current) => openProfileSettings(current))
            }
            style={globalStyles.iconButton}
          >
            <CircleUserRound color={tokens.colors.ink} size={18} />
          </Pressable>
        </View>
      </View>
      <ScrollView
        contentContainerStyle={globalStyles.appScroll}
        showsVerticalScrollIndicator={false}
      >
        <ActiveContent
          preferenceSummary={preferenceSummary}
          tab={navigation.activeTab}
        />
      </ScrollView>
      <View style={globalStyles.bottomNav}>
        {mainAppTabs.map((tab) => {
          const Icon = tabIcons[tab.key];
          const active = tab.key === navigation.activeTab;
          const color = active ? tokens.colors.orange : tokens.colors.inkFaint;
          return (
            <Pressable
              key={tab.key}
              onPress={() =>
                setNavigation((current) => selectMainTab(current, tab.key))
              }
              style={globalStyles.tabItem}
            >
              <Icon color={color} size={20} />
              <Text
                style={[
                  globalStyles.tabLabel,
                  active && globalStyles.tabActiveLabel,
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}
