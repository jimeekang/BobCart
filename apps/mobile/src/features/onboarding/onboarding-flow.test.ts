import { describe, expect, it } from 'vitest';

import { defaultOnboarding } from '@bobcart/core';
import {
  applyLocationDeniedFallback,
  canContinueOnboardingStep,
  getOnboardingActionLabel,
  getOnboardingProgress,
  getOnboardingStep,
  onboardingStepIds,
} from './onboarding-flow';

describe('onboarding flow', () => {
  it('exposes the approved 11 setup steps', () => {
    expect(onboardingStepIds).toHaveLength(11);
    expect(onboardingStepIds[0]).toBe('budget');
    expect(onboardingStepIds[10]).toBe('summary');
    expect(getOnboardingStep(6, 'ko').stepLabel).toBe('7/11단계');
  });

  it('computes bounded progress for the active setup step', () => {
    expect(getOnboardingProgress(0)).toBeCloseTo(1 / 11);
    expect(getOnboardingProgress(10)).toBe(1);
    expect(getOnboardingProgress(99)).toBe(1);
  });

  it('blocks the next action until required step input exists', () => {
    expect(
      canContinueOnboardingStep('stores', {
        ...defaultOnboarding,
        stores: [],
      }),
    ).toBe(false);
    expect(
      canContinueOnboardingStep('taste', {
        ...defaultOnboarding,
        cuisineTags: [],
      }),
    ).toBe(false);
    expect(
      canContinueOnboardingStep('postcode', {
        ...defaultOnboarding,
        postcode: '20',
      }),
    ).toBe(false);
    expect(canContinueOnboardingStep('summary', defaultOnboarding)).toBe(true);
  });

  it('uses next before the summary step and save on the summary step', () => {
    expect(getOnboardingActionLabel(9, false, 'en')).toBe('Next');
    expect(getOnboardingActionLabel(10, false, 'en')).toBe('Save setup');
    expect(getOnboardingActionLabel(10, true, 'ko')).toBe('저장 중');
  });

  it('keeps denied location permission on the postcode fallback path', () => {
    const preferences = applyLocationDeniedFallback(defaultOnboarding);

    expect(preferences.locationMode).toBe('postcode');
    expect(preferences.locationPermission).toBe('denied');
    expect(canContinueOnboardingStep('location-permission', preferences)).toBe(
      true,
    );
  });
});
