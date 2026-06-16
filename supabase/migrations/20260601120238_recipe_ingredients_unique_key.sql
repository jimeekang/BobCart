alter table public.recipe_ingredients
  add constraint recipe_ingredients_recipe_ingredient_key
  unique (recipe_id, ingredient_id);
