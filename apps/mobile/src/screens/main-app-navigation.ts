import type { MainTabKey } from './main-app-content';

export type MainViewState = {
  readonly activeTab: MainTabKey;
  readonly profileOpen: boolean;
};

export const initialMainViewState: MainViewState = {
  activeTab: 'home',
  profileOpen: false,
};

export function openProfileSettings(state: MainViewState): MainViewState {
  return { ...state, profileOpen: true };
}

export function closeProfileSettings(state: MainViewState): MainViewState {
  return { ...state, profileOpen: false };
}

export function selectMainTab(
  _state: MainViewState,
  activeTab: MainTabKey,
): MainViewState {
  return { activeTab, profileOpen: false };
}
