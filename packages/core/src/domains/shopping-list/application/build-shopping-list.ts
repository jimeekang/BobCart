import type {
  DealBadge,
  IngredientCategory,
  RetailerCode,
} from '@bobcart/shared';
import type { WeeklyPlan } from '../../meal-planning/application/build-weekly-plan';

export type ShoppingListItem = {
  id: string;
  name: string;
  nameKo: string;
  quantity: string;
  category: IngredientCategory;
  store: RetailerCode;
  estimatedPriceCents: number;
  pantryExcluded: boolean;
  dealBadge?: DealBadge;
};

export type ShoppingListGroup = {
  store: RetailerCode;
  subtotalCents: number;
  items: ShoppingListItem[];
};

export type ShoppingList = {
  planId: string;
  estimatedTotalCents: number;
  groups: ShoppingListGroup[];
};

const isActiveDeal = (
  deal: DealBadge | undefined,
  now = new Date('2026-05-23'),
) => (deal ? new Date(deal.validTo).getTime() >= now.getTime() : false);

const recalc = (
  list: Omit<ShoppingList, 'estimatedTotalCents'>,
): ShoppingList => {
  const groups = list.groups.map((group) => {
    const subtotalCents = group.items.reduce(
      (sum, item) => sum + (item.pantryExcluded ? 0 : item.estimatedPriceCents),
      0,
    );
    return { ...group, subtotalCents };
  });
  return {
    ...list,
    groups,
    estimatedTotalCents: groups.reduce(
      (sum, group) => sum + group.subtotalCents,
      0,
    ),
  };
};

export function buildShoppingList(plan: WeeklyPlan): ShoppingList {
  const items = plan.recipes.flatMap((recipe) =>
    recipe.ingredients.map((ingredient) => ({
      ...ingredient,
      id: `${recipe.id}.${ingredient.key}`,
      pantryExcluded: false,
      dealBadge: isActiveDeal(ingredient.dealBadge)
        ? ingredient.dealBadge
        : undefined,
    })),
  );
  const stores = [...new Set(items.map((item) => item.store))];
  const groups = stores.map((store) => ({
    store,
    subtotalCents: 0,
    items: items.filter((item) => item.store === store),
  }));
  return recalc({ planId: plan.id, groups });
}

export function applyPriceEdit(
  list: ShoppingList,
  itemId: string,
  estimatedPriceCents: number,
): ShoppingList {
  return updateItem(list, itemId, (item) => ({ ...item, estimatedPriceCents }));
}

export function togglePantryExcluded(
  list: ShoppingList,
  itemId: string,
  pantryExcluded: boolean,
): ShoppingList {
  return updateItem(list, itemId, (item) => ({ ...item, pantryExcluded }));
}

const updateItem = (
  list: ShoppingList,
  itemId: string,
  update: (item: ShoppingListItem) => ShoppingListItem,
) =>
  recalc({
    planId: list.planId,
    groups: list.groups.map((group) => ({
      ...group,
      items: group.items.map((item) =>
        item.id === itemId ? update(item) : item,
      ),
    })),
  });
