export type CsvImportCheck = {
  expectedRows: number;
  primaryKey: string;
  dedupeKey: string;
};

export const finalRecipeImportCheck: CsvImportCheck = {
  expectedRows: 537,
  primaryKey: 'identity__recipe_id',
  dedupeKey: 'identity__source_url',
};

export type CsvRecord = Record<string, string>;

export type IngredientImportSeed = {
  id: string;
  nameEn: string;
  nameKo: string;
  popularityRank: number;
  frequency: number;
  category: string;
  commonDishes: string;
  madeFrom: string;
  taste: string;
};

export type RecipeImportSeed = {
  id: string;
  nameEn: string;
  nameKo: string;
  cuisineEn: string;
  cuisineKo: string;
  ingredientsTextEn: string;
  ingredientsTextKo: string;
  instructionsEn: string;
  instructionsKo: string;
  sourceUrl: string;
  tags: string[];
  needsVerification: boolean;
};

export type RetailerDealImportSeed = {
  id: string;
  retailerCode: 'coles' | 'woolworths' | 'aldi';
  productName: string;
  ingredientName: string;
  matchLabel: string;
  currentPriceCents: number;
  wasPriceCents: number;
  confidence: 'high' | 'medium' | 'low';
  validFrom: string;
  validTo: string;
};

export function parseCsvRecords(csv: string): CsvRecord[] {
  const rows = parseRows(csv);
  const headers = rows[0] ?? [];
  return rows
    .slice(1)
    .map((row) =>
      Object.fromEntries(headers.map((key, index) => [key, row[index] ?? ''])),
    );
}

export function mapIngredientRecord(row: CsvRecord): IngredientImportSeed {
  const nameEn = value(row, 'name_en').trim();
  return {
    id: `ing_${slugify(nameEn)}`,
    category: inferCategory(nameEn),
    commonDishes: value(row, 'common_dishes'),
    frequency: Number(value(row, 'frequency')),
    madeFrom: value(row, 'made_from'),
    nameEn,
    nameKo: value(row, 'name_ko').trim(),
    popularityRank: Number(value(row, 'rank')),
    taste: value(row, 'taste'),
  };
}

export function mapRecipeRecord(row: CsvRecord): RecipeImportSeed {
  return {
    id: value(row, 'identity__recipe_id'),
    cuisineEn: value(row, 'recipe_en__cuisine'),
    cuisineKo: value(row, 'recipe_ko__cuisine'),
    ingredientsTextEn: value(row, 'recipe_en__ingredients'),
    ingredientsTextKo: value(row, 'recipe_ko__ingredients'),
    instructionsEn: value(row, 'recipe_en__instructions'),
    instructionsKo: value(row, 'recipe_ko__instructions'),
    nameEn: value(row, 'recipe_en__name'),
    nameKo: value(row, 'recipe_ko__name'),
    needsVerification: row.verification__needs_verification === 'true',
    sourceUrl: value(row, 'identity__source_url'),
    tags: splitTags(value(row, 'categories__keys')),
  };
}

export function buildRetailerDealSeeds(): RetailerDealImportSeed[] {
  const retailers = ['coles', 'woolworths', 'aldi'] as const;
  const ingredients = ['rice', 'soy sauce', 'tofu', 'eggs', 'mushrooms'];
  return retailers.flatMap((retailerCode, retailerIndex) =>
    Array.from({ length: 20 }, (_, index) => {
      const ingredientName = ingredients[index % ingredients.length]!;
      const base = 320 + index * 35 + retailerIndex * 12;
      const isHalfPrice = index % 4 === 0;
      return {
        id: `deal_${retailerCode}_${String(index + 1).padStart(2, '0')}`,
        confidence:
          index % 5 === 0 ? 'low' : index % 3 === 0 ? 'medium' : 'high',
        currentPriceCents: isHalfPrice ? Math.round(base / 2) : base,
        ingredientName,
        matchLabel: isHalfPrice
          ? '1/2 Price'
          : retailerCode === 'aldi'
            ? 'Super Saver'
            : 'Special',
        productName: `${titleCase(ingredientName)} ${index + 1}`,
        retailerCode,
        validFrom: '2026-05-20',
        validTo: '2026-06-02',
        wasPriceCents: base,
      };
    }),
  );
}

function parseRows(csv: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  const text = csv.replace(/^\ufeff/, '');
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];
    if (quoted && char === '"' && next === '"') {
      field += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (!quoted && char === ',') {
      row.push(field);
      field = '';
    } else if (!quoted && char === '\n') {
      row.push(field.replace(/\r$/, ''));
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += char;
    }
  }
  if (field || row.length) rows.push([...row, field.replace(/\r$/, '')]);
  return rows;
}

const splitTags = (value: string) =>
  value
    .split(';')
    .map((tag) => slugify(tag.trim()))
    .filter(Boolean);

const value = (row: CsvRecord, key: string) => row[key] ?? '';

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');

const titleCase = (value: string) =>
  value.replace(/\b\w/g, (char) => char.toUpperCase());

const inferCategory = (name: string) => {
  const value = name.toLowerCase();
  if (/(sauce|oil|vinegar|salt|sugar|paste)/.test(value)) return 'sauces';
  if (/(rice|noodle|flour|bread)/.test(value)) return 'carbs';
  if (/(chicken|beef|pork|egg|tofu|fish|seafood)/.test(value)) return 'protein';
  if (/(garlic|onion|cabbage|mushroom|vegetable|carrot)/.test(value))
    return 'vegetables';
  return 'pantry';
};
