import type { OnboardingPreferences, RecipeSeed } from '@bobcart/shared';

export type WeeklyPlan = {
  id: string;
  title: string;
  recipes: RecipeSeed[];
  estimatedTotalCents: number;
  pricePerServeCents: number;
  priceConfidence: 'estimate';
  promptVersion: 'fallback.recipe-seed.v1';
};

const cuisineMatches = (
  recipe: RecipeSeed,
  preferences: OnboardingPreferences,
) => preferences.cuisineTags.some((tag) => recipe.tags.includes(tag));

const respectsRestrictions = (
  recipe: RecipeSeed,
  preferences: OnboardingPreferences,
) => {
  const tags = new Set(recipe.tags);
  return !(
    (preferences.dietaryNeeds.includes('no_pork') &&
      tags.has('contains_pork')) ||
    (preferences.dietaryNeeds.includes('no_beef') &&
      tags.has('contains_beef')) ||
    (preferences.dietaryNeeds.includes('no_seafood') &&
      tags.has('contains_seafood')) ||
    (preferences.dietaryNeeds.includes('no_egg') && tags.has('contains_egg')) ||
    (preferences.dietaryNeeds.includes('no_dairy') &&
      tags.has('contains_milk')) ||
    (preferences.dietaryNeeds.includes('no_alcohol') &&
      tags.has('contains_alcohol'))
  );
};

const recipeCost = (recipe: RecipeSeed) =>
  recipe.ingredients.reduce(
    (sum, ingredient) => sum + ingredient.estimatedPriceCents,
    0,
  );

const pickWithinBudget = (
  recipes: RecipeSeed[],
  preferences: OnboardingPreferences,
) => {
  const picked: RecipeSeed[] = [];
  let totalCents = 0;
  for (const recipe of recipes) {
    const cost = recipeCost(recipe);
    if (totalCents + cost > preferences.budgetCents) continue;
    picked.push(recipe);
    totalCents += cost;
    if (picked.length >= preferences.mealsCount) break;
  }
  return picked;
};

export function buildWeeklyPlan(
  preferences: OnboardingPreferences,
  recipes: RecipeSeed[],
): WeeklyPlan {
  const eligible = recipes.filter(
    (recipe) =>
      recipe.budgetBandCents <= preferences.budgetCents &&
      respectsRestrictions(recipe, preferences),
  );
  const preferred = eligible.filter((recipe) =>
    cuisineMatches(recipe, preferences),
  );
  const pool =
    preferred.length >= preferences.mealsCount ? preferred : eligible;
  const picked = pickWithinBudget(pool, preferences);
  const estimatedTotalCents = picked.reduce(
    (sum, recipe) => sum + recipeCost(recipe),
    0,
  );
  const servings =
    picked.reduce((sum, recipe) => sum + recipe.servings, 0) || 1;

  return {
    id: 'plan_fallback_sydney_2000',
    title: `${picked.length} dinners under A$${preferences.budgetCents / 100}`,
    recipes: picked,
    estimatedTotalCents,
    pricePerServeCents: Math.round(estimatedTotalCents / servings),
    priceConfidence: 'estimate',
    promptVersion: 'fallback.recipe-seed.v1',
  };
}

export function visibleRestrictionLabels(recipe: RecipeSeed): string[] {
  return recipe.tags
    .filter((tag) => tag.startsWith('contains_'))
    .map((tag) => tag.replace('contains_', 'contains ').replaceAll('_', ' '));
}
