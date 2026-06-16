import type { AppLanguage } from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import {
  onboardingActionCopy,
  onboardingStepCopy,
} from './onboarding-flow-copy';

export const onboardingStepIds = [
  'budget',
  'meals-household',
  'stores',
  'taste',
  'dietary',
  'kitchen',
  'location-permission',
  'postcode',
  'store-region',
  'deals',
  'summary',
] as const;

export type OnboardingStepId = (typeof onboardingStepIds)[number];

const hasRequiredText = (value: string) => value.trim().length > 0;
const hasPostcode = (value: string) => /^\d{4}$/.test(value.trim());
const hasChoice = (value: readonly unknown[]) => value.length > 0;

export function getOnboardingStep(index: number, language: AppLanguage) {
  const safeIndex = Math.min(Math.max(index, 0), onboardingStepIds.length - 1);
  const id = onboardingStepIds[safeIndex];
  const currentStep = safeIndex + 1;
  const totalSteps = onboardingStepIds.length;
  return {
    ...onboardingStepCopy[language][id],
    currentStep,
    id,
    stepLabel:
      language === 'ko'
        ? `${currentStep}/${totalSteps}단계`
        : `Step ${currentStep} of ${totalSteps}`,
    totalSteps,
  };
}

export function getOnboardingProgress(index: number) {
  const current = Math.min(Math.max(index + 1, 1), onboardingStepIds.length);
  return current / onboardingStepIds.length;
}

export function isFinalOnboardingStep(index: number) {
  return index >= onboardingStepIds.length - 1;
}

export function getOnboardingActionLabel(
  index: number,
  isSaving: boolean,
  language: AppLanguage,
) {
  if (isSaving) return onboardingActionCopy[language].saving;
  return isFinalOnboardingStep(index)
    ? onboardingActionCopy[language].save
    : onboardingActionCopy[language].next;
}

export function applyLocationDeniedFallback(
  preferences: OnboardingPreferences,
): OnboardingPreferences {
  return {
    ...preferences,
    locationMode: 'postcode',
    locationPermission: 'denied',
  };
}

export function canContinueOnboardingStep(
  step: OnboardingStepId,
  preferences: OnboardingPreferences,
) {
  switch (step) {
    case 'budget':
      return (
        preferences.budgetCents >= 3000 &&
        preferences.budgetCents <= 25000 &&
        preferences.budgetCents % 100 === 0
      );
    case 'meals-household':
      return Boolean(preferences.mealsCount && preferences.household);
    case 'stores':
      return hasChoice(preferences.stores);
    case 'taste':
      return hasChoice(preferences.cuisineTags);
    case 'dietary':
      return true;
    case 'kitchen':
      return hasChoice(preferences.kitchenSetups);
    case 'location-permission':
      return (
        preferences.locationMode === 'postcode' ||
        preferences.locationPermission === 'granted'
      );
    case 'postcode':
      return (
        hasRequiredText(preferences.suburb) &&
        hasPostcode(preferences.postcode) &&
        hasRequiredText(preferences.locationState) &&
        hasRequiredText(preferences.locationCountry)
      );
    case 'store-region':
      return hasChoice(preferences.stores) && hasPostcode(preferences.postcode);
    case 'deals':
      return hasChoice(preferences.dealPreferences);
    case 'summary':
      return true;
  }
}
