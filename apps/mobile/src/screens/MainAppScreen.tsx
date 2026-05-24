import { useState, type ComponentType } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import {
  Bell,
  Bookmark,
  CalendarDays,
  CircleUserRound,
  Home,
  ShoppingCart,
} from 'lucide-react-native';

import { bobCartTokens as tokens, globalStyles } from '../styles/global';
import { ProfileSettingsScreen } from '../features/auth/ProfileSettingsScreen';
import { CartTabContent } from './CartTabContent';
import { HomeTabContent } from './HomeTabContent';
import { mainAppTabs, type MainTabKey } from './main-app-content';
import {
  closeProfileSettings,
  initialMainViewState,
  openProfileSettings,
  selectMainTab,
} from './main-app-navigation';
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

function ActiveContent({ tab }: { tab: MainTabKey }) {
  if (tab === 'plan') return <PlanTabContent />;
  if (tab === 'cart') return <CartTabContent />;
  if (tab === 'saved') return <SavedTabContent />;
  return <HomeTabContent />;
}

export function MainAppScreen() {
  const [navigation, setNavigation] = useState(initialMainViewState);

  if (navigation.profileOpen) {
    return (
      <ProfileSettingsScreen
        onBack={() => setNavigation((current) => closeProfileSettings(current))}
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
            <Text style={globalStyles.brandSub}>Sydney 2000</Text>
          </View>
        </View>
        <View style={globalStyles.row}>
          <Pressable style={globalStyles.iconButton}>
            <Bell color={tokens.colors.ink} size={18} />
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
        <ActiveContent tab={navigation.activeTab} />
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
