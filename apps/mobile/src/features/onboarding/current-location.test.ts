import { describe, expect, it } from 'vitest';

import { defaultOnboarding } from '@bobcart/core';
import { applyCurrentLocationAddress } from './current-location';

describe('applyCurrentLocationAddress', () => {
  it('fills the preference form from the current location address', () => {
    const preferences = applyCurrentLocationAddress(defaultOnboarding, {
      city: 'Haymarket',
      country: 'Australia',
      postalCode: '2000',
      region: 'New South Wales',
    });

    expect(preferences.locationMode).toBe('permission');
    expect(preferences.locationPermission).toBe('granted');
    expect(preferences.suburb).toBe('Haymarket');
    expect(preferences.postcode).toBe('2000');
    expect(preferences.locationState).toBe('New South Wales');
    expect(preferences.locationCountry).toBe('Australia');
  });
});
