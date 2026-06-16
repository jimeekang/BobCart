import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  applyPriceEdit,
  buildShoppingList,
  togglePantryExcluded,
  type ShoppingList,
  type WeeklyPlan,
} from '@bobcart/core';

type ShoppingListState = {
  planKey: string;
  list: ShoppingList;
};

export function useMainShoppingList(plan: WeeklyPlan) {
  const planKey = useMemo(() => getPlanKey(plan), [plan]);
  const [state, setState] = useState<ShoppingListState>(() => ({
    list: buildShoppingList(plan),
    planKey,
  }));

  useEffect(() => {
    setState({ list: buildShoppingList(plan), planKey });
  }, [plan, planKey]);

  const updateList = useCallback(
    (update: (list: ShoppingList) => ShoppingList) => {
      setState((current) => {
        const list =
          current.planKey === planKey ? current.list : buildShoppingList(plan);
        return { list: update(list), planKey };
      });
    },
    [plan, planKey],
  );

  const onPriceEdit = useCallback(
    (itemId: string, priceCents: number) => {
      updateList((list) => applyPriceEdit(list, itemId, priceCents));
    },
    [updateList],
  );

  const onTogglePantryExcluded = useCallback(
    (itemId: string, pantryExcluded: boolean) => {
      updateList((list) => togglePantryExcluded(list, itemId, pantryExcluded));
    },
    [updateList],
  );

  return {
    onPriceEdit,
    onTogglePantryExcluded,
    shoppingList:
      state.planKey === planKey ? state.list : buildShoppingList(plan),
  };
}

const getPlanKey = (plan: WeeklyPlan) =>
  [
    plan.estimatedTotalCents,
    plan.recipes.map((recipe) => recipe.id).join('|'),
  ].join(':');
