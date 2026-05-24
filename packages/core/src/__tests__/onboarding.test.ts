import { describe, expect, it } from 'vitest';
import { defaultOnboarding, summarizePreferences } from '../index';

describe('onboarding preferences', () => {
  it('keeps location denial compatible with postcode fallback', () => {
    const summary = summarizePreferences({
      ...defaultOnboarding,
      locationMode: 'postcode',
      postcode: '2000',
      locationPermission: 'denied',
    });

    expect(summary.location).toBe('Sydney, New South Wales, Australia, 2000');
    expect(summary.warning).toContain('postcode');
  });

  it('shows selected stores and deal settings in summary copy', () => {
    const summary = summarizePreferences(defaultOnboarding);

    expect(summary.stores).toContain('Coles');
    expect(summary.deals).toContain('half-price');
  });
});
