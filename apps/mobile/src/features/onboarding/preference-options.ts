import type { OnboardingPreferences } from '@bobcart/shared';

export const budgetOptions = [
  { label: 'A$30', value: 3000 },
  { label: 'A$50', value: 5000 },
  { label: 'A$70', value: 7000 },
  { label: 'A$100', value: 10000 },
] as const;

export const mealOptions = [
  { label: '3 meals', value: 3 },
  { label: '5 meals', value: 5 },
  { label: '7 meals', value: 7 },
  { label: '10 meals', value: 10 },
] as const;

export const householdOptions = [
  { label: 'Solo', value: 'solo' },
  { label: 'Couple', value: 'couple' },
  { label: 'Share house', value: 'share_house' },
] as const;

export const storeOptions = [
  { label: 'Coles', value: 'coles' },
  { label: 'Woolworths', value: 'woolworths' },
  { label: 'ALDI', value: 'aldi' },
  { label: 'Asian grocer', value: 'asian_grocer' },
] as const;

export const cuisineOptions = [
  { label: 'Korean', value: 'korean' },
  { label: 'Japanese', value: 'japanese' },
  { label: 'Thai', value: 'thai' },
  { label: 'Chinese', value: 'chinese' },
  { label: 'Vietnamese', value: 'vietnamese' },
  { label: 'Spicy', value: 'spicy' },
  { label: 'Mild', value: 'mild' },
  { label: 'High protein', value: 'high_protein' },
  { label: 'Vegetarian', value: 'vegetarian' },
] as const;

export const dietaryOptions = [
  { label: 'No pork', value: 'no_pork' },
  { label: 'No beef', value: 'no_beef' },
  { label: 'No seafood', value: 'no_seafood' },
  { label: 'No egg', value: 'no_egg' },
  { label: 'No dairy', value: 'no_dairy' },
  { label: 'Nut allergy', value: 'nut_allergy' },
  { label: 'Gluten free', value: 'gluten_free' },
  { label: 'No alcohol', value: 'no_alcohol' },
] as const;

export const kitchenOptions = [
  { label: 'Microwave only', value: 'microwave_only' },
  { label: 'One pan', value: 'one_pan' },
  { label: 'Air fryer', value: 'air_fryer' },
  { label: 'Full kitchen', value: 'full_kitchen' },
] as const;

export const dealOptions = [
  { label: 'Half-price only', value: 'half_price_only' },
  { label: 'Include specials', value: 'include_specials' },
  { label: 'ALDI buys', value: 'aldi_special_buys' },
  { label: 'Similar matches', value: 'similar_matches' },
] as const;

export type StoreCode = OnboardingPreferences['stores'][number];
export type CuisineCode = OnboardingPreferences['cuisineTags'][number];
export type DealCode = OnboardingPreferences['dealPreferences'][number];
export type DietaryCode = OnboardingPreferences['dietaryNeeds'][number];
export type HouseholdCode = OnboardingPreferences['household'];
export type KitchenCode = OnboardingPreferences['kitchenSetups'][number];

export const toggleRequired = <TValue extends string>(
  values: readonly TValue[],
  value: TValue,
) => {
  if (!values.includes(value)) return [...values, value];
  return values.length === 1
    ? [...values]
    : values.filter((item) => item !== value);
};
