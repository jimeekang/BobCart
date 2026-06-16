import type { AppLanguage } from '@bobcart/core';

const profileSettingsCopy = {
  en: {
    displayName: 'Display name',
    email: 'Email',
    futureModeNote:
      'Later this screen will use the same profile port with the active Supabase session user id.',
    localModeNote:
      'For now, profile edits target the current local test login and are stored on this device.',
    retry: 'Retry',
    saved: 'Profile saved on this device.',
    saving: 'Saving profile',
    saveProfile: 'Save profile',
    supabaseModeNote:
      'Profile edits use the active Supabase session and public.profiles RLS.',
    title: 'Profile settings',
    profileTitle: 'Account profile',
    userId: 'User id',
  },
  ko: {
    displayName: '표시 이름',
    email: '이메일',
    futureModeNote:
      '나중에는 동일한 프로필 저장 경로를 활성 Supabase 세션 사용자 id와 연결합니다.',
    localModeNote:
      '현재 프로필 수정은 로컬 테스트 로그인에 적용되고 이 기기에 저장됩니다.',
    retry: '다시 시도',
    saved: '프로필이 이 기기에 저장되었습니다.',
    saving: '프로필 저장 중',
    saveProfile: '프로필 저장',
    supabaseModeNote:
      '프로필 수정은 활성 Supabase 세션과 public.profiles RLS를 사용합니다.',
    title: '프로필 설정',
    profileTitle: '계정 프로필',
    userId: '사용자 id',
  },
} as const;

export const getProfileSettingsCopy = (language: AppLanguage) =>
  profileSettingsCopy[language];
