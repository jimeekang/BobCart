import type { AppLanguage } from '@bobcart/core';

import type { OnboardingStepId } from './onboarding-flow';

type StepCopy = { subtitle: string; title: string };

export const onboardingStepCopy: Record<
  AppLanguage,
  Record<OnboardingStepId, StepCopy>
> = {
  en: {
    budget: {
      subtitle: 'Pick the weekly grocery range we should plan around.',
      title: 'Set your weekly budget',
    },
    'meals-household': {
      subtitle: 'Choose how many dinners and who you are cooking for.',
      title: 'Meals and household',
    },
    stores: {
      subtitle: 'Select the retailers you want BobCart to compare first.',
      title: 'Preferred stores',
    },
    taste: {
      subtitle: 'Tell us the cuisines and taste cues you want to see.',
      title: 'Cuisine and taste',
    },
    dietary: {
      subtitle: 'Mark restrictions we should warn about while planning.',
      title: 'Dietary needs',
    },
    kitchen: {
      subtitle: 'Choose the equipment your recipes should fit.',
      title: 'Cooking setup',
    },
    'location-permission': {
      subtitle: 'Use current location or continue with postcode fallback.',
      title: 'Find local grocery deals',
    },
    postcode: {
      subtitle: 'Save a suburb and postcode for catalogue regions.',
      title: 'Shopping area',
    },
    'store-region': {
      subtitle: 'Review the stores and region used for deal matching.',
      title: 'Store region',
    },
    deals: {
      subtitle: 'Choose which deal types should influence the cart.',
      title: 'Deal display',
    },
    summary: {
      subtitle: 'Confirm the setup before BobCart builds your plan.',
      title: 'Review setup',
    },
  },
  ko: {
    budget: {
      subtitle: '식단을 맞출 주간 장보기 예산을 선택하세요.',
      title: '주간 예산 설정',
    },
    'meals-household': {
      subtitle: '며칠치 저녁과 식사 인원을 선택하세요.',
      title: '끼니와 가구',
    },
    stores: {
      subtitle: '먼저 비교할 마트를 선택하세요.',
      title: '선호 마트',
    },
    taste: {
      subtitle: '보고 싶은 음식 스타일과 취향을 알려주세요.',
      title: '요리 취향',
    },
    dietary: {
      subtitle: '식단을 만들 때 확인해야 할 제한 사항을 선택하세요.',
      title: '식단 제한',
    },
    kitchen: {
      subtitle: '레시피가 맞춰야 할 조리 환경을 선택하세요.',
      title: '조리 환경',
    },
    'location-permission': {
      subtitle: '현재 위치를 쓰거나 우편번호로 계속 진행할 수 있습니다.',
      title: '동네 할인 찾기',
    },
    postcode: {
      subtitle: '카탈로그 지역 확인에 쓸 지역과 우편번호를 저장하세요.',
      title: '장보기 지역',
    },
    'store-region': {
      subtitle: '할인 매칭에 쓸 마트와 지역을 확인하세요.',
      title: '마트 지역',
    },
    deals: {
      subtitle: '장바구니에 반영할 할인 유형을 선택하세요.',
      title: '할인 표시 설정',
    },
    summary: {
      subtitle: '식단을 만들기 전에 설정을 확인하세요.',
      title: '설정 확인',
    },
  },
};

export const onboardingActionCopy = {
  en: { next: 'Next', save: 'Save setup', saving: 'Saving setup' },
  ko: { next: '다음', save: '설정 저장', saving: '저장 중' },
} as const;
