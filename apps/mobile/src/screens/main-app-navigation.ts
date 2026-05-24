import type { MainTabKey } from './main-app-content';

export type MainViewState = {
  readonly activeTab: MainTabKey;
  readonly preferencesOpen: boolean;
  readonly profileOpen: boolean;
};

export const initialMainViewState: MainViewState = {
  activeTab: 'home',
  preferencesOpen: false,
  profileOpen: false,
};

export function openProfileSettings(state: MainViewState): MainViewState {
  return { ...state, preferencesOpen: false, profileOpen: true };
}

export function closeProfileSettings(state: MainViewState): MainViewState {
  return { ...state, profileOpen: false };
}

export function openPreferences(state: MainViewState): MainViewState {
  return { ...state, preferencesOpen: true, profileOpen: false };
}

export function closePreferences(state: MainViewState): MainViewState {
  return { ...state, preferencesOpen: false };
}

export function selectMainTab(
  _state: MainViewState,
  activeTab: MainTabKey,
): MainViewState {
  return { activeTab, preferencesOpen: false, profileOpen: false };
}
