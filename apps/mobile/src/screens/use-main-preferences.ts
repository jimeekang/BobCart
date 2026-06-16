import { useCallback, useEffect, useState } from 'react';

import {
  defaultOnboarding,
  loadOnboardingPreferences,
  type AuthSession,
} from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import type { AuthMode } from '../features/auth/auth-context';
import { usePreferenceRepository } from '../features/onboarding/use-preference-repository';
import { resolvePreferenceLoadState } from './main-preferences-state';

export function useMainPreferences({
  authMode,
  session,
}: {
  readonly authMode: AuthMode | null;
  readonly session: AuthSession | null;
}) {
  const [preferences, setPreferences] =
    useState<OnboardingPreferences>(defaultOnboarding);
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);
  const repository = usePreferenceRepository(authMode);

  const refreshPreferences = useCallback(async () => {
    if (!repository || !session) {
      setPreferencesLoaded(true);
      return;
    }
    const result = await loadOnboardingPreferences(repository, session.userId);
    const nextState = resolvePreferenceLoadState(defaultOnboarding, result);
    setPreferences(nextState.preferences);
    setNeedsOnboarding(nextState.needsOnboarding);
    setPreferencesLoaded(nextState.loaded);
  }, [repository, session]);

  useEffect(() => {
    void refreshPreferences();
  }, [refreshPreferences]);

  const handlePreferencesSaved = useCallback(
    (nextPreferences: OnboardingPreferences) => {
      setPreferences(nextPreferences);
      setNeedsOnboarding(false);
      setPreferencesLoaded(true);
    },
    [],
  );

  return {
    handlePreferencesSaved,
    needsOnboarding,
    preferences,
    preferencesLoaded,
  };
}
