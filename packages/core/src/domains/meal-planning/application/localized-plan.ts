import type { RecipeSeed, WeeklyDealSeed } from '@bobcart/shared';

export type AppLanguage = 'en' | 'ko';

export function localizeRecipe(recipe: RecipeSeed, language: AppLanguage) {
  return {
    ...recipe,
    displayCuisine: language === 'ko' ? recipe.cuisineKo : recipe.cuisine,
    displayName: language === 'ko' ? recipe.nameKo : recipe.name,
    displayShortName: language === 'ko' ? recipe.shortNameKo : recipe.shortName,
    ingredients: recipe.ingredients.map((ingredient) => ({
      ...ingredient,
      displayName: language === 'ko' ? ingredient.nameKo : ingredient.name,
    })),
  };
}

export function localizeDeal(deal: WeeklyDealSeed, language: AppLanguage) {
  return {
    ...deal,
    displayIngredientName:
      language === 'ko' ? deal.ingredientNameKo : deal.ingredientName,
    displayProductName:
      language === 'ko' ? deal.productNameKo : deal.productName,
  };
}
