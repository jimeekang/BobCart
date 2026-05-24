import type { OnboardingPreferences } from '@bobcart/shared';

export type CurrentLocationAddress = {
  readonly city?: string | null;
  readonly country?: string | null;
  readonly district?: string | null;
  readonly isoCountryCode?: string | null;
  readonly name?: string | null;
  readonly postalCode?: string | null;
  readonly region?: string | null;
  readonly subregion?: string | null;
};

export function applyCurrentLocationAddress(
  preferences: OnboardingPreferences,
  address: CurrentLocationAddress,
): OnboardingPreferences {
  return {
    ...preferences,
    locationMode: 'permission',
    locationPermission: 'granted',
    postcode: fourDigitPostcode(address.postalCode) ?? preferences.postcode,
    suburb:
      firstPresent(address.city, address.district, address.subregion) ??
      preferences.suburb,
    locationState: firstPresent(address.region) ?? preferences.locationState,
    locationCountry:
      firstPresent(address.country, countryFromIso(address.isoCountryCode)) ??
      preferences.locationCountry,
  };
}

function firstPresent(...values: readonly (string | null | undefined)[]) {
  return values.map((value) => value?.trim()).find(Boolean);
}

function fourDigitPostcode(value: string | null | undefined) {
  const match = value?.match(/\b\d{4}\b/);
  return match?.[0];
}

function countryFromIso(value: string | null | undefined) {
  return value?.trim().toUpperCase() === 'AU' ? 'Australia' : undefined;
}
