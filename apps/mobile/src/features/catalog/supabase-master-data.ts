import type { RecipeSeed, WeeklyDealSeed } from '@bobcart/shared';

export type MasterData = {
  deals: WeeklyDealSeed[];
  recipes: RecipeSeed[];
};

type QueryResult<T> = Promise<{
  data?: T[] | null;
  error: { message: string } | null;
}>;

type Query = {
  in(column: string, values: string[]): QueryResult<unknown>;
  limit(count: number): QueryResult<unknown>;
  lte(
    column: string,
    value: number,
  ): { limit(count: number): QueryResult<unknown> };
  select(columns: string): Query;
};

export type SupabaseMasterDataClient = {
  from(table: string): Query;
};

type RecipeRow = {
  budget_band_cents: number;
  cuisine_en: string;
  cuisine_ko: string;
  estimated_total_cents: number;
  id: string;
  name_en: string;
  name_ko: string;
  needs_verification: boolean;
  servings: number;
  tags: string[];
  time_minutes: number;
};

type IngredientRow = {
  category: RecipeSeed['ingredients'][number]['category'];
  estimated_price_cents: number;
  ingredient_id: string;
  ingredient_name_en: string;
  ingredient_name_ko: string;
  quantity: string;
  recipe_id: string;
};

type ProductRow = {
  id: string;
  ingredient_name_en: string;
  ingredient_name_ko: string;
  product_name_en: string;
  product_name_ko: string;
  retailer_code: WeeklyDealSeed['retailerCode'];
};

type DealRow = {
  confidence: WeeklyDealSeed['confidence'];
  current_price_cents: number;
  id: string;
  match_label: WeeklyDealSeed['matchLabel'];
  postcode: string | null;
  region_code: string;
  retailer_code: WeeklyDealSeed['retailerCode'];
  retailer_product_id: string;
  source: string;
  source_updated_at: string;
  status: WeeklyDealSeed['status'];
  valid_from: string;
  valid_to: string;
  was_price_cents: number;
};

export async function loadSupabaseMasterData(
  client: SupabaseMasterDataClient,
  budgetCents: number,
): Promise<MasterData> {
  const recipes = await loadRows<RecipeRow>(
    client
      .from('recipes')
      .select('*')
      .lte('budget_band_cents', budgetCents)
      .limit(50),
  );
  const recipeIds = recipes.map((recipe) => recipe.id);
  const ingredients = recipeIds.length
    ? await loadRows<IngredientRow>(
        client
          .from('recipe_ingredients')
          .select('*')
          .in('recipe_id', recipeIds),
      )
    : [];
  const products = await loadRows<ProductRow>(
    client.from('retailer_products').select('*').limit(100),
  );
  const deals = await loadRows<DealRow>(
    client.from('weekly_deals').select('*').limit(100),
  );
  return {
    deals: mapDeals(deals, products),
    recipes: recipes.map((recipe) => mapRecipe(recipe, ingredients)),
  };
}

async function loadRows<T>(query: QueryResult<unknown>): Promise<T[]> {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []) as T[];
}

function mapRecipe(
  row: RecipeRow,
  ingredientRows: IngredientRow[],
): RecipeSeed {
  const ingredients = ingredientRows.filter(
    (item) => item.recipe_id === row.id,
  );
  return {
    budgetBandCents: row.budget_band_cents,
    cuisine: row.cuisine_en,
    cuisineKo: row.cuisine_ko,
    difficulty: row.time_minutes <= 25 ? 'easy' : 'medium',
    id: row.id,
    ingredients: ingredients.map((item) => ({
      category: item.category,
      estimatedPriceCents: item.estimated_price_cents,
      key: item.ingredient_id,
      name: item.ingredient_name_en,
      nameKo: item.ingredient_name_ko,
      quantity: item.quantity,
      store:
        item.category === 'carbs'
          ? 'aldi'
          : item.category === 'vegetables'
            ? 'woolworths'
            : 'coles',
    })),
    name: row.name_en,
    nameKo: row.name_ko,
    servings: row.servings,
    shortName: row.name_en,
    shortNameKo: row.name_ko,
    sourceNeedsVerification: row.needs_verification,
    tags: row.tags,
    timeMinutes: row.time_minutes,
  };
}

function mapDeals(rows: DealRow[], products: ProductRow[]): WeeklyDealSeed[] {
  const productById = new Map(products.map((product) => [product.id, product]));
  return rows.flatMap((row) => {
    const product = productById.get(row.retailer_product_id);
    if (!product) return [];
    return [
      {
        confidence: row.confidence,
        currentPriceCents: row.current_price_cents,
        id: row.id,
        ingredientName: product.ingredient_name_en,
        ingredientNameKo: product.ingredient_name_ko,
        matchLabel: row.match_label,
        postcode: row.postcode ?? undefined,
        productName: product.product_name_en,
        productNameKo: product.product_name_ko,
        regionCode: row.region_code,
        retailerCode: row.retailer_code,
        source: row.source,
        sourceUpdatedAt: row.source_updated_at,
        status: row.status,
        validFrom: row.valid_from,
        validTo: row.valid_to,
        wasPriceCents: row.was_price_cents,
      },
    ];
  });
}
