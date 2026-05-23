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
