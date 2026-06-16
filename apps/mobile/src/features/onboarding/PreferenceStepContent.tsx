import type { AppLanguage } from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import { PreferenceChoiceSteps } from './PreferenceChoiceSteps';
import { PreferenceLocationSteps } from './PreferenceLocationSteps';
import { PreferenceSummaryStep } from './PreferenceSummaryStep';
import type { OnboardingStepId } from './onboarding-flow';

type Props = {
  readonly language: AppLanguage;
  readonly locationStatus: 'idle' | 'loading';
  readonly onChange: (preferences: OnboardingPreferences) => void;
  readonly onUseCurrentLocation: () => void;
  readonly onUsePostcodeFallback: () => void;
  readonly preferences: OnboardingPreferences;
  readonly stepId: OnboardingStepId;
};

export function PreferenceStepContent({
  language,
  locationStatus,
  onChange,
  onUseCurrentLocation,
  onUsePostcodeFallback,
  preferences,
  stepId,
}: Props) {
  if (stepId === 'summary') {
    return (
      <PreferenceSummaryStep language={language} preferences={preferences} />
    );
  }

  if (
    stepId === 'location-permission' ||
    stepId === 'postcode' ||
    stepId === 'store-region'
  ) {
    return (
      <PreferenceLocationSteps
        language={language}
        locationStatus={locationStatus}
        onChange={onChange}
        onUseCurrentLocation={onUseCurrentLocation}
        onUsePostcodeFallback={onUsePostcodeFallback}
        preferences={preferences}
        stepId={stepId}
      />
    );
  }

  return (
    <PreferenceChoiceSteps
      language={language}
      onChange={onChange}
      preferences={preferences}
      stepId={stepId}
    />
  );
}
