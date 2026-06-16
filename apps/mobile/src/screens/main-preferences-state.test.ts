import { describe, expect, it } from 'vitest';

import { defaultOnboarding } from '@bobcart/core';
import { resolvePreferenceLoadState } from './main-preferences-state';

describe('main preferences state', () => {
  it('requires onboarding when no saved preferences are found', () => {
    const state = resolvePreferenceLoadState(defaultOnboarding, {
      ok: true,
      value: null,
    });

    expect(state.loaded).toBe(true);
    expect(state.needsOnboarding).toBe(true);
    expect(state.preferences).toBe(defaultOnboarding);
  });

  it('uses saved preferences and clears onboarding when load succeeds', () => {
    const saved = { ...defaultOnboarding, budgetCents: 7000 };
    const state = resolvePreferenceLoadState(defaultOnboarding, {
      ok: true,
      value: saved,
    });

    expect(state.loaded).toBe(true);
    expect(state.needsOnboarding).toBe(false);
    expect(state.preferences.budgetCents).toBe(7000);
  });
});
