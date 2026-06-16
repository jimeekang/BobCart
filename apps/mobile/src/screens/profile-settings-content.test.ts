import { describe, expect, it } from 'vitest';

import { getProfileSettingsCopy } from './profile-settings-content';

describe('profile settings content', () => {
  it('documents that editing currently targets the local test login', () => {
    const profileSettingsCopy = getProfileSettingsCopy('en');

    expect(profileSettingsCopy.localModeNote).toContain('local test login');
    expect(profileSettingsCopy.futureModeNote).toContain('Supabase session');
  });

  it('localizes Korean profile settings title', () => {
    expect(getProfileSettingsCopy('ko').title).toBe('프로필 설정');
  });
});
