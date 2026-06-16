import type { AppLanguage } from '@bobcart/core';

type PreferenceStatus = 'empty' | 'error' | 'loading' | 'saved';

export function getPreferenceSaveMessage(
  hasCompletedSave: boolean,
  status: PreferenceStatus,
  language: AppLanguage = 'en',
) {
  if (!hasCompletedSave || status !== 'saved') return null;
  return language === 'ko'
    ? '설정이 저장되었습니다.'
    : 'Preferences saved successfully.';
}

export function getPreferenceSaveButtonLabel(
  isSaving: boolean,
  language: AppLanguage = 'en',
) {
  if (language === 'ko') return isSaving ? '설정 저장 중' : '설정 저장';
  return isSaving ? 'Saving preferences' : 'Save preferences';
}
