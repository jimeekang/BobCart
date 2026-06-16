create or replace function public.save_meal_plan_with_items(
  p_user_id uuid,
  p_title_en text,
  p_title_ko text,
  p_recipe_ids text[],
  p_budget_cents integer,
  p_estimated_total_cents integer,
  p_price_confidence text,
  p_prompt_version text,
  p_items jsonb
)
returns table(meal_plan_id uuid, shopping_list_id uuid)
language plpgsql
security invoker
set search_path = public
as $$
begin
  if auth.uid() is null or auth.uid() <> p_user_id then
    raise insufficient_privilege using message = 'Cannot save another user plan.';
  end if;

  insert into public.meal_plans (
    user_id, title_en, title_ko, recipe_ids, budget_cents,
    estimated_total_cents, price_confidence, prompt_version, saved
  )
  values (
    p_user_id, p_title_en, p_title_ko, p_recipe_ids, p_budget_cents,
    p_estimated_total_cents, p_price_confidence, p_prompt_version, true
  )
  returning id into meal_plan_id;

  insert into public.shopping_lists (
    user_id, meal_plan_id, estimated_total_cents
  )
  values (p_user_id, meal_plan_id, p_estimated_total_cents)
  returning id into shopping_list_id;

  insert into public.shopping_list_items (
    shopping_list_id, ingredient_id, name_en, name_ko, quantity, store,
    category, estimated_price_cents, pantry_excluded, checked
  )
  select
    shopping_list_id,
    x.ingredient_id,
    x.name_en,
    x.name_ko,
    x.quantity,
    x.store,
    x.category,
    x.estimated_price_cents,
    x.pantry_excluded,
    x.checked
  from jsonb_to_recordset(coalesce(p_items, '[]'::jsonb)) as x(
    ingredient_id text,
    name_en text,
    name_ko text,
    quantity text,
    store text,
    category text,
    estimated_price_cents integer,
    pantry_excluded boolean,
    checked boolean
  );

  return next;
end;
$$;

revoke all on function public.save_meal_plan_with_items(
  uuid, text, text, text[], integer, integer, text, text, jsonb
) from anon;

grant execute on function public.save_meal_plan_with_items(
  uuid, text, text, text[], integer, integer, text, text, jsonb
) to authenticated;
