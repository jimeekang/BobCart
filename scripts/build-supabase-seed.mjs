/* global console, process */
import { readFileSync, writeFileSync } from 'node:fs';

const parseCsv = (text) => {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  const source = text.replace(/^\ufeff/, '');
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    const next = source[index + 1];
    if (quoted && char === '"' && next === '"') {
      field += '"';
      index += 1;
    } else if (char === '"') quoted = !quoted;
    else if (!quoted && char === ',') [row, field] = [[...row, field], ''];
    else if (!quoted && char === '\n') {
      rows.push([...row, field.replace(/\r$/, '')]);
      row = [];
      field = '';
    } else field += char;
  }
  if (field || row.length) rows.push([...row, field.replace(/\r$/, '')]);
  const headers = rows[0] ?? [];
  return rows
    .slice(1)
    .map((values) =>
      Object.fromEntries(
        headers.map((key, index) => [key, values[index] ?? '']),
      ),
    );
};

const slug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');

const category = (name) => {
  const value = name.toLowerCase();
  if (/(sauce|oil|vinegar|salt|sugar|paste)/.test(value)) return 'sauces';
  if (/(rice|noodle|flour|bread)/.test(value)) return 'carbs';
  if (/(chicken|beef|pork|egg|tofu|fish|seafood)/.test(value)) return 'protein';
  if (/(garlic|onion|cabbage|mushroom|vegetable|carrot)/.test(value)) {
    return 'vegetables';
  }
  return 'pantry';
};

const quote = (value) => `'${String(value ?? '').replaceAll("'", "''")}'`;

const insertJson = (table, columns, rows, updateColumns = []) => {
  const json = quote(JSON.stringify(rows));
  const shape = columns.map(([name, type]) => `${name} ${type}`).join(',');
  const names = columns.map(([name]) => name).join(',');
  const updates = updateColumns
    .map((name) => `${name}=excluded.${name}`)
    .join(',');
  return `insert into ${table} (${names}) select ${names} from jsonb_to_recordset(${json}::jsonb) as x(${shape}) on conflict (${columns[0][0]}) do update set ${updates};`;
};

const ingredients = parseCsv(
  readFileSync('final data/top200_ingredients.csv', 'utf8'),
).map((row) => ({
  id: `ing_${slug(row.name_en)}`,
  name_en: row.name_en,
  name_ko: row.name_ko,
  category: category(row.name_en),
  popularity_rank: Number(row.rank),
  frequency: Number(row.frequency),
  common_dishes: row.common_dishes,
  made_from: row.made_from,
  taste: row.taste,
}));

const recipes = parseCsv(
  readFileSync('final data/final_recipes_master.csv', 'utf8'),
).map((row) => ({
  id: row.identity__recipe_id,
  name_en: row.recipe_en__name,
  name_ko: row.recipe_ko__name,
  cuisine_en: row.recipe_en__cuisine,
  cuisine_ko: row.recipe_ko__cuisine,
  ingredients_text_en: row.recipe_en__ingredients,
  ingredients_text_ko: row.recipe_ko__ingredients,
  instructions_en: row.recipe_en__instructions,
  instructions_ko: row.recipe_ko__instructions,
  source_url: row.identity__source_url,
  tags: `{${row.categories__keys.split(';').map(slug).filter(Boolean).join(',')}}`,
  budget_band_cents: 3000,
  estimated_total_cents: 1200,
  time_minutes: 20,
  servings: 2,
  needs_verification: row.verification__needs_verification === 'true',
}));

const ingredientColumns = [
  ['id', 'text'],
  ['name_en', 'text'],
  ['name_ko', 'text'],
  ['category', 'text'],
  ['popularity_rank', 'int'],
  ['frequency', 'int'],
  ['common_dishes', 'text'],
  ['made_from', 'text'],
  ['taste', 'text'],
];
const recipeColumns = [
  ['id', 'text'],
  ['name_en', 'text'],
  ['name_ko', 'text'],
  ['cuisine_en', 'text'],
  ['cuisine_ko', 'text'],
  ['ingredients_text_en', 'text'],
  ['ingredients_text_ko', 'text'],
  ['instructions_en', 'text'],
  ['instructions_ko', 'text'],
  ['source_url', 'text'],
  ['tags', 'text[]'],
  ['budget_band_cents', 'int'],
  ['estimated_total_cents', 'int'],
  ['time_minutes', 'int'],
  ['servings', 'int'],
  ['needs_verification', 'boolean'],
];

const sql = [
  insertJson('public.ingredients', ingredientColumns, ingredients, [
    'name_en',
    'name_ko',
  ]),
  ...Array.from({ length: Math.ceil(recipes.length / 50) }, (_, index) =>
    insertJson(
      'public.recipes',
      recipeColumns,
      recipes.slice(index * 50, index * 50 + 50),
      ['name_en', 'name_ko', 'ingredients_text_en', 'ingredients_text_ko'],
    ),
  ),
].join('\n\n');

const outputPath =
  process.env.BOBCART_SEED_SQL_PATH ?? '/private/tmp/bobcart_master_data.sql';
writeFileSync(outputPath, sql);
console.log(
  `Wrote ${ingredients.length} ingredients and ${recipes.length} recipes.`,
);
