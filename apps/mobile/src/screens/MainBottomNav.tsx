import { Pressable, Text, View } from 'react-native';
import {
  Bookmark,
  CalendarDays,
  Home,
  ShoppingCart,
} from 'lucide-react-native';

import type { AppLanguage } from '@bobcart/core';
import { bobCartTokens as tokens, globalStyles } from '../styles/global';
import { mainAppTabs, type MainTabKey } from './main-app-content';

const tabIcons = {
  cart: ShoppingCart,
  home: Home,
  plan: CalendarDays,
  saved: Bookmark,
} as const;

export function MainBottomNav({
  activeTab,
  language,
  onSelectTab,
}: {
  readonly activeTab: MainTabKey;
  readonly language: AppLanguage;
  readonly onSelectTab: (tab: MainTabKey) => void;
}) {
  return (
    <View style={globalStyles.bottomNav}>
      {mainAppTabs.map((tab) => {
        const Icon = tabIcons[tab.key];
        const active = tab.key === activeTab;
        const color = active ? tokens.colors.orange : tokens.colors.inkFaint;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onSelectTab(tab.key)}
            style={globalStyles.tabItem}
          >
            <Icon color={color} size={20} />
            <Text
              style={[
                globalStyles.tabLabel,
                active && globalStyles.tabActiveLabel,
              ]}
            >
              {language === 'ko' ? tab.labelKo : tab.labelEn}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
