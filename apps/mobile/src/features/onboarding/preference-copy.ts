import type { AppLanguage } from '@bobcart/core';

type Option = { label: string; value: number | string };

const screenCopy = {
  en: {
    heading: 'Ready to build your first plan',
    loading: 'Loading saved preferences.',
    locationError:
      'Could not detect your location. Enter suburb, postcode, state, and country manually.',
    noSaved: 'No saved preferences yet.',
    retry: 'Retry',
    storageError: 'Preference storage is not configured.',
    subtitle: 'Review your setup before we generate.',
    title: 'Setup',
  },
  ko: {
    heading: '첫 식단을 만들 준비',
    loading: '저장된 설정을 불러오는 중입니다.',
    locationError:
      '현재 위치를 확인하지 못했습니다. 지역, 우편번호, 주, 국가를 직접 입력해 주세요.',
    noSaved: '아직 저장된 설정이 없습니다.',
    retry: '다시 시도',
    storageError: '설정 저장소가 구성되지 않았습니다.',
    subtitle: '식단을 만들기 전에 설정을 확인해 주세요.',
    title: '설정',
  },
} as const;

const formCopy = {
  en: {
    budget: 'Weekly budget',
    countryPlaceholder: 'Country',
    customBudget: 'Enter custom budget',
    deals: 'Deals',
    dietary: 'Dietary needs',
    kitchen: 'Cooking setup',
    location: 'Location',
    locationButton: 'Set location',
    locationLoading: 'Setting location',
    manualLocationButton: 'Use postcode instead',
    mealsHousehold: 'Meals and household',
    regionSummary: 'Deal region',
    statePlaceholder: 'State',
    stores: 'Stores',
    suburbPlaceholder: 'Suburb',
    taste: 'Cuisine and taste',
  },
  ko: {
    budget: '주간 예산',
    countryPlaceholder: '국가',
    customBudget: '직접 예산 입력',
    deals: '할인 선호',
    dietary: '식단 제한',
    kitchen: '조리 환경',
    location: '지역',
    locationButton: '위치 설정',
    locationLoading: '위치 설정 중',
    manualLocationButton: '우편번호로 계속',
    mealsHousehold: '끼니와 가구',
    regionSummary: '할인 지역',
    statePlaceholder: '주',
    stores: '선호 마트',
    suburbPlaceholder: '지역',
    taste: '요리 취향',
  },
} as const;

const optionLabels: Record<AppLanguage, Record<string, string>> = {
  en: {},
  ko: {
    '3': '3끼',
    '5': '5끼',
    '7': '7끼',
    '10': '10끼',
    aldi_special_buys: 'ALDI 특가',
    asian_grocer: '아시안 마트',
    chinese: '중식',
    couple: '2인',
    air_fryer: '에어프라이어',
    full_kitchen: '전체 주방',
    half_price_only: '반값만',
    high_protein: '고단백',
    include_specials: '특가 포함',
    japanese: '일식',
    korean: '한식',
    microwave_only: '전자레인지',
    mild: '순한 맛',
    no_alcohol: '무알코올',
    no_beef: '소고기 제외',
    no_dairy: '유제품 제외',
    no_egg: '달걀 제외',
    no_pork: '돼지고기 제외',
    no_seafood: '해산물 제외',
    nut_allergy: '견과류 확인',
    gluten_free: '글루텐 프리',
    one_pan: '원팬',
    share_house: '쉐어하우스',
    similar_matches: '비슷한 상품',
    solo: '1인',
    spicy: '매운 맛',
    thai: '태국식',
    vegetarian: '채식',
    vietnamese: '베트남식',
  },
};

export const getPreferenceScreenCopy = (language: AppLanguage) =>
  screenCopy[language];

export const getPreferenceFormCopy = (language: AppLanguage) =>
  formCopy[language];

export const localizePreferenceOptions = <TOption extends Option>(
  options: readonly TOption[],
  language: AppLanguage,
) =>
  options.map((option) => ({
    ...option,
    label: optionLabels[language][String(option.value)] ?? option.label,
  }));
