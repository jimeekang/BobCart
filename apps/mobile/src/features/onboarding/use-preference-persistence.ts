import { useCallback, useEffect, useState } from 'react';

import {
  defaultOnboarding,
  loadOnboardingPreferences,
  saveOnboardingPreferences,
  type AppLanguage,
} from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import { useAuth } from '../auth/AuthProvider';
import { getPreferenceScreenCopy } from './preference-copy';
import { usePreferenceRepository } from './use-preference-repository';

type FailedOperation = 'load' | 'save' | null;
export type PreferenceStatus = 'empty' | 'error' | 'loading' | 'saved';

export function usePreferencePersistence({
  language,
  onSaved,
}: {
  readonly language: AppLanguage;
  readonly onSaved?: (preferences: OnboardingPreferences) => void;
}) {
  const { authMode, session, signOut } = useAuth();
  const [preferences, setPreferences] = useState(defaultOnboarding);
  const [status, setStatus] = useState<PreferenceStatus>('loading');
  const [isSaving, setIsSaving] = useState(false);
  const [hasCompletedSave, setHasCompletedSave] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [failedOperation, setFailedOperation] = useState<FailedOperation>(null);
  const copy = getPreferenceScreenCopy(language);
  const repository = usePreferenceRepository(authMode);

  const load = useCallback(async () => {
    if (!repository || !session) {
      setStatus('error');
      setError(copy.storageError);
      setFailedOperation('load');
      return;
    }
    setStatus('loading');
    const result = await loadOnboardingPreferences(repository, session.userId);
    if (!result.ok) {
      setStatus('error');
      setError(result.error.message);
      setFailedOperation('load');
      return;
    }
    setPreferences(result.value ?? defaultOnboarding);
    setStatus(result.value ? 'saved' : 'empty');
    setError(null);
  }, [copy.storageError, repository, session]);

  useEffect(() => {
    void load();
  }, [load]);

  const save = useCallback(
    async (nextPreferences: OnboardingPreferences) => {
      if (!repository || !session) {
        setStatus('error');
        setError(copy.storageError);
        setFailedOperation('save');
        return;
      }
      setIsSaving(true);
      setHasCompletedSave(false);
      const result = await saveOnboardingPreferences(repository, {
        preferences: nextPreferences,
        userId: session.userId,
      });
      setIsSaving(false);
      setStatus(result.ok ? 'saved' : 'error');
      setError(result.ok ? null : result.error.message);
      setFailedOperation(result.ok ? null : 'save');
      setHasCompletedSave(result.ok);
      if (result.ok) onSaved?.(nextPreferences);
    },
    [copy.storageError, onSaved, repository, session],
  );

  const retry = () => {
    if (failedOperation === 'save') {
      void save(preferences);
      return;
    }
    void load();
  };

  const clearSaveFeedback = () => setHasCompletedSave(false);

  return {
    clearSaveFeedback,
    error,
    hasCompletedSave,
    isSaving,
    preferences,
    retry,
    save,
    setError,
    setPreferences,
    signOut,
    status,
  };
}
