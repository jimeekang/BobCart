import type { AppLanguage } from '@bobcart/core';

type Confidence = 'high' | 'low' | 'medium';

const aud = (cents: number) => `A$${(cents / 100).toFixed(2)}`;

export const formatAudEstimate = (cents: number, language: AppLanguage) =>
  language === 'ko' ? `${aud(cents)} 예상` : `${aud(cents)} est.`;

export const formatAudBudget = (cents: number) => `A$${cents / 100}`;

export function localizeDealBadge(
  label: string,
  confidence: Confidence,
  language: AppLanguage,
) {
  if (language !== 'ko') return confidence === 'low' ? 'Similar item' : label;
  if (confidence === 'low') return '비슷한 상품';
  const normalized = label.trim().toLowerCase();
  const labels: Record<string, string> = {
    '1/2 price': '반값',
    special: '특가',
    'special buys': '스페셜 바이',
    'super saver': '슈퍼 세일',
  };
  return labels[normalized] ?? label;
}

export function localizeIngredientCategory(
  category: string,
  language: AppLanguage,
) {
  if (language !== 'ko') return category;
  const labels: Record<string, string> = {
    carbs: '탄수화물',
    pantry: '상온 보관',
    protein: '단백질',
    sauces: '소스',
    vegetables: '채소',
  };
  return labels[category] ?? category;
}

export function localizeSubstituteName(name: string, language: AppLanguage) {
  if (language !== 'ko') return name;
  const labels: Record<string, string> = {
    'Chicken thigh': '닭다리살',
    'Tofu firm': '단단한 두부',
    'Weekly special mince': '주간 특가 다짐육',
  };
  return labels[name] ?? name;
}

export function localizeSubstituteNote(note: string, language: AppLanguage) {
  if (language !== 'ko') return note;
  const labels: Record<string, string> = {
    'deal match': '할인 매칭',
    'same recipe': '동일 레시피',
    vegetarian: '채식 옵션',
  };
  return labels[note] ?? note;
}
