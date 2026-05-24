import { describe, expect, it } from 'vitest';

import {
  getPreferenceSaveButtonLabel,
  getPreferenceSaveMessage,
} from './preference-save-feedback';

describe('getPreferenceSaveMessage', () => {
  it('shows a success message only after a completed save', () => {
    expect(getPreferenceSaveMessage(false, 'saved')).toBeNull();
    expect(getPreferenceSaveMessage(true, 'saved')).toBe(
      'Preferences saved successfully.',
    );
  });

  it('does not show the saving label during initial preference loading', () => {
    expect(getPreferenceSaveButtonLabel(false)).toBe('Save preferences');
    expect(getPreferenceSaveButtonLabel(true)).toBe('Saving preferences');
  });
});
