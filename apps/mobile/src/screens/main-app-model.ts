import {
  buildShoppingList,
  buildWeeklyPlan,
  cheaperSubstitutes,
  localizeDeal,
  localizeRecipe,
  rankDealMatches,
  recipeSeed,
  sampleWeeklyDeals,
  type AppLanguage,
  type ShoppingList,
} from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import type { MasterData } from '../features/catalog/supabase-master-data';
import {
  formatAudEstimate,
  localizeDealBadge,
  localizeIngredientCategory,
  localizeSubstituteName,
  localizeSubstituteNote,
} from './main-display-format';

export function getMainAppModel(
  preferences: OnboardingPreferences,
  language: AppLanguage,
  masterData?: MasterData | null,
  shoppingListOverride?: ShoppingList | null,
) {
  const recipes = masterData?.recipes.length
    ? masterData.recipes.filter((recipe) => recipe.ingredients.length > 0)
    : recipeSeed;
  const deals = masterData?.deals.length ? masterData.deals : sampleWeeklyDeals;
  const plan = buildWeeklyPlan(preferences, recipes);
  const shoppingList = shoppingListOverride ?? buildShoppingList(plan);
  const localizedRecipes = plan.recipes.map((recipe) =>
    localizeRecipe(recipe, language),
  );
  const topDeals = ['rice', 'soy sauce', 'tofu'].flatMap((name) =>
    rankDealMatches(name, deals, {
      postcode: preferences.postcode,
      retailers: preferences.stores,
      today: new Date('2026-05-26T00:00:00+10:00'),
    }).slice(0, 1),
  );

  return {
    dealTiles: topDeals.map((deal) => {
      const localized = localizeDeal(deal, language);
      return {
        category: localized.displayIngredientName,
        store: displayRetailer(deal.retailerCode),
        tag: localizeDealBadge(deal.matchLabel, deal.confidence, language),
      };
    }),
    meals: localizedRecipes.map((recipe) => ({
      id: recipe.id,
      meta: `${recipe.timeMinutes} min · ${recipe.displayCuisine}`,
      name: recipe.displayShortName,
    })),
    plan,
    planTotal: formatAudEstimate(plan.estimatedTotalCents, language),
    saleComparisons: getSaleComparisons(preferences, language, deals),
    shoppingGroups: shoppingList.groups.map((group) => ({
      store: displayRetailer(group.store),
      subtotal: formatAudEstimate(group.subtotalCents, language),
      items: group.items.map((item) => ({
        badge: item.dealBadge
          ? localizeDealBadge(
              item.dealBadge.label,
              item.dealBadge.confidence,
              language,
            )
          : localizeIngredientCategory(item.category, language),
        id: item.id,
        name: language === 'ko' ? item.nameKo : item.name,
        pantryExcluded: item.pantryExcluded,
        price: formatAudEstimate(item.estimatedPriceCents, language),
      })),
    })),
    substitutions: shoppingList.groups
      .flatMap((group) => group.items)
      .sort(
        (left, right) => right.estimatedPriceCents - left.estimatedPriceCents,
      )
      .slice(0, 2)
      .flatMap((item) =>
        cheaperSubstitutes(item)
          .slice(0, 1)
          .map((substitute) => ({
            from: language === 'ko' ? item.nameKo : item.name,
            id: `${item.id}.${substitute.id}`,
            note: localizeSubstituteNote(substitute.note, language),
            saving: formatAudEstimate(substitute.savingCents, language),
            to: localizeSubstituteName(substitute.name, language),
          })),
      ),
  };
}

function getSaleComparisons(
  preferences: OnboardingPreferences,
  language: AppLanguage,
  deals: typeof sampleWeeklyDeals,
) {
  return ['rice', 'soy sauce', 'tofu'].map((ingredientName) => {
    const offers = preferences.stores
      .flatMap((retailerCode) =>
        rankDealMatches(ingredientName, deals, {
          postcode: preferences.postcode,
          retailers: [retailerCode],
          today: new Date('2026-06-01T00:00:00+10:00'),
        }).slice(0, 1),
      )
      .map((deal) => ({
        ingredientNameKo: deal.ingredientNameKo,
        label: localizeDealBadge(deal.matchLabel, deal.confidence, language),
        price: formatAudEstimate(deal.currentPriceCents, language),
        productName: language === 'ko' ? deal.productNameKo : deal.productName,
        store: displayRetailer(deal.retailerCode),
      }));
    return {
      ingredientName:
        language === 'ko'
          ? (offers[0]?.ingredientNameKo ?? ingredientName)
          : ingredientName,
      offers,
    };
  });
}

const displayRetailer = (retailer: string) =>
  retailer === 'coles'
    ? 'Coles'
    : retailer === 'woolworths'
      ? 'Woolworths'
      : retailer === 'aldi'
        ? 'ALDI'
        : 'Asian grocer';
