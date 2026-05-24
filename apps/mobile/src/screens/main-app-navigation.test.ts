import { describe, expect, it } from 'vitest';

import {
  closeProfileSettings,
  openProfileSettings,
  selectMainTab,
} from './main-app-navigation';

describe('main app navigation state', () => {
  it('opens profile settings and closes it when a tab is selected', () => {
    const profile = openProfileSettings({
      activeTab: 'home',
      profileOpen: false,
    });
    const plan = selectMainTab(profile, 'plan');

    expect(profile).toEqual({ activeTab: 'home', profileOpen: true });
    expect(plan).toEqual({ activeTab: 'plan', profileOpen: false });
  });

  it('returns to the active tab when profile settings closes', () => {
    expect(
      closeProfileSettings({ activeTab: 'saved', profileOpen: true }),
    ).toEqual({ activeTab: 'saved', profileOpen: false });
  });
});
