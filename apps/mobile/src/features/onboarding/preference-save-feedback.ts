type PreferenceStatus = 'empty' | 'error' | 'loading' | 'saved';

export function getPreferenceSaveMessage(
  hasCompletedSave: boolean,
  status: PreferenceStatus,
) {
  if (!hasCompletedSave || status !== 'saved') return null;
  return 'Preferences saved successfully.';
}

export function getPreferenceSaveButtonLabel(isSaving: boolean) {
  return isSaving ? 'Saving preferences' : 'Save preferences';
}
