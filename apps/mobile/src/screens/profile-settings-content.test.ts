import { describe, expect, it } from 'vitest';

import { profileSettingsCopy } from './profile-settings-content';

describe('profile settings content', () => {
  it('documents that editing currently targets the local test login', () => {
    expect(profileSettingsCopy.localModeNote).toContain('local test login');
    expect(profileSettingsCopy.futureModeNote).toContain('Supabase session');
  });
});
