import type { ShoppingListItem } from '../../shopping-list/application/build-shopping-list';

export type SubstituteOption = {
  id: string;
  name: string;
  estimatedPriceCents: number;
  savingCents: number;
  note: string;
  restrictionConflict: boolean;
};

export function cheaperSubstitutes(item: ShoppingListItem): SubstituteOption[] {
  const options = [
    ['chicken-thigh', 'Chicken thigh', 970, 'same recipe'],
    ['tofu-firm', 'Tofu firm', 740, 'vegetarian'],
    ['weekly-mince', 'Weekly special mince', 1020, 'deal match'],
  ] as const;

  return options
    .map(([id, name, price, note]) => ({
      id,
      name,
      estimatedPriceCents: price,
      savingCents: Math.max(0, item.estimatedPriceCents - price),
      note,
      restrictionConflict: false,
    }))
    .sort((a, b) => b.savingCents - a.savingCents);
}
