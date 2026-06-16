import { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

import type { AppLanguage } from '@bobcart/core';
import { supabase } from '../config/supabase';
import { globalStyles } from '../styles/global';
import { useAuth } from '../features/auth/AuthProvider';
import {
  loadSupabaseMasterData,
  type MasterData,
  type SupabaseMasterDataClient,
} from '../features/catalog/supabase-master-data';
import { ProfileSettingsScreen } from '../features/auth/ProfileSettingsScreen';
import { PreferenceScreen } from '../features/onboarding/PreferenceScreen';
import {
  SupabaseUserActionRepository,
  type SupabaseUserActionClient,
} from '../features/user-actions/supabase-user-actions';
import { LocalUserActionRepository } from '../features/user-actions/local-user-actions';
import { ActiveMainContent } from './ActiveMainContent';
import { MainBottomNav } from './MainBottomNav';
import { MainTopBar } from './MainTopBar';
import { getMainAppModel } from './main-app-model';
import {
  closeProfileSettings,
  closePreferences,
  initialMainViewState,
  openProfileSettings,
  openPreferences,
  selectMainTab,
} from './main-app-navigation';
import { getMainPreferenceSummary } from './main-preference-summary';
import { useMainActions, type UserActionRepository } from './use-main-actions';
import { useMainPreferences } from './use-main-preferences';
import { useMainShoppingList } from './use-main-shopping-list';

export function MainAppScreen() {
  const { authMode, session } = useAuth();
  const [language, setLanguage] = useState<AppLanguage>('en');
  const [navigation, setNavigation] = useState(initialMainViewState);
  const [masterData, setMasterData] = useState<MasterData | null>(null);
  const {
    handlePreferencesSaved,
    needsOnboarding,
    preferences,
    preferencesLoaded,
  } = useMainPreferences({ authMode, session });
  const preferenceSummary = getMainPreferenceSummary(preferences, language);
  const baseModel = useMemo(
    () => getMainAppModel(preferences, language, masterData),
    [language, masterData, preferences],
  );
  const cartState = useMainShoppingList(baseModel.plan);
  const model = useMemo(
    () =>
      getMainAppModel(
        preferences,
        language,
        masterData,
        cartState.shoppingList,
      ),
    [cartState.shoppingList, language, masterData, preferences],
  );
  const actionRepository = useMemo(
    () =>
      authMode === 'localTest'
        ? new LocalUserActionRepository(AsyncStorage)
        : authMode === 'supabase' && supabase
          ? new SupabaseUserActionRepository(
              supabase as unknown as SupabaseUserActionClient,
            )
          : null,
    [authMode],
  );
  const { actions, handleSavePlan, handleSubmitFeedback } = useMainActions({
    actionRepository: actionRepository as UserActionRepository | null,
    model,
    preferences,
    session,
    shoppingList: cartState.shoppingList,
  });

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    void loadSupabaseMasterData(
      supabase as unknown as SupabaseMasterDataClient,
      preferences.budgetCents,
    )
      .then((data) => {
        if (active) setMasterData(data);
      })
      .catch(() => {
        if (active) setMasterData(null);
      });
    return () => {
      active = false;
    };
  }, [preferences.budgetCents]);

  if (navigation.profileOpen) {
    return (
      <ProfileSettingsScreen
        language={language}
        onBack={() => setNavigation((current) => closeProfileSettings(current))}
      />
    );
  }

  if (!preferencesLoaded) {
    return (
      <SafeAreaView style={globalStyles.safe}>
        <StatusBar style="dark" />
        <View style={globalStyles.content}>
          <Text style={globalStyles.h2}>Loading BobCart</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (needsOnboarding) {
    return (
      <PreferenceScreen language={language} onSaved={handlePreferencesSaved} />
    );
  }

  if (navigation.preferencesOpen) {
    return (
      <PreferenceScreen
        language={language}
        onBack={() => setNavigation((current) => closePreferences(current))}
        onSaved={handlePreferencesSaved}
      />
    );
  }

  return (
    <SafeAreaView style={globalStyles.safe}>
      <StatusBar style="dark" />
      <MainTopBar
        brandLocation={preferenceSummary.brandLocation}
        language={language}
        onOpenPreferences={() =>
          setNavigation((current) => openPreferences(current))
        }
        onOpenProfile={() =>
          setNavigation((current) => openProfileSettings(current))
        }
        onSetLanguage={setLanguage}
      />
      <ScrollView
        contentContainerStyle={globalStyles.appScroll}
        showsVerticalScrollIndicator={false}
        style={globalStyles.scroll}
      >
        <ActiveMainContent
          actions={actions}
          language={language}
          model={model}
          onPriceEdit={cartState.onPriceEdit}
          onSavePlan={handleSavePlan}
          onSubmitFeedback={handleSubmitFeedback}
          onTogglePantryExcluded={cartState.onTogglePantryExcluded}
          preferenceSummary={preferenceSummary}
          tab={navigation.activeTab}
        />
      </ScrollView>
      <MainBottomNav
        activeTab={navigation.activeTab}
        language={language}
        onSelectTab={(tab) =>
          setNavigation((current) => selectMainTab(current, tab))
        }
      />
    </SafeAreaView>
  );
}
