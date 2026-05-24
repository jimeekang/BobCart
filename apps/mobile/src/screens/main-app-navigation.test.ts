import { describe, expect, it } from 'vitest';

import {
  closeProfileSettings,
  closePreferences,
  openProfileSettings,
  openPreferences,
  selectMainTab,
} from './main-app-navigation';

describe('main app navigation state', () => {
  it('opens profile settings and closes it when a tab is selected', () => {
    const profile = openProfileSettings({
      activeTab: 'home',
      preferencesOpen: false,
      profileOpen: false,
    });
    const plan = selectMainTab(profile, 'plan');

    expect(profile).toEqual({
      activeTab: 'home',
      preferencesOpen: false,
      profileOpen: true,
    });
    expect(plan).toEqual({
      activeTab: 'plan',
      preferencesOpen: false,
      profileOpen: false,
    });
  });

  it('returns to the active tab when profile settings closes', () => {
    expect(
      closeProfileSettings({
        activeTab: 'saved',
        preferencesOpen: false,
        profileOpen: true,
      }),
    ).toEqual({
      activeTab: 'saved',
      preferencesOpen: false,
      profileOpen: false,
    });
  });

  it('opens preferences and closes it back to the active tab', () => {
    const preferences = openPreferences({
      activeTab: 'home',
      preferencesOpen: false,
      profileOpen: false,
    });

    expect(preferences).toEqual({
      activeTab: 'home',
      preferencesOpen: true,
      profileOpen: false,
    });
    expect(closePreferences(preferences)).toEqual({
      activeTab: 'home',
      preferencesOpen: false,
      profileOpen: false,
    });
  });
});
