begin;

insert into auth.users (id, aud, role, email, created_at, updated_at)
values
  ('33333333-3333-4333-8333-333333333333', 'authenticated', 'authenticated', 'mvp-owner@example.com', now(), now()),
  ('44444444-4444-4444-8444-444444444444', 'authenticated', 'authenticated', 'mvp-other@example.com', now(), now())
on conflict (id) do nothing;

insert into public.profiles (id, email)
values
  ('33333333-3333-4333-8333-333333333333', 'mvp-owner@example.com'),
  ('44444444-4444-4444-8444-444444444444', 'mvp-other@example.com')
on conflict (id) do nothing;

insert into public.ingredients (
  id, name_en, name_ko, category, popularity_rank, frequency,
  common_dishes, made_from, taste
)
values (
  'ing_rls_test_rice', 'rice', '쌀', 'carbs', 999, 1,
  'test', 'grain', 'neutral'
)
on conflict (id) do nothing;

set local role authenticated;
select set_config('request.jwt.claim.sub', '33333333-3333-4333-8333-333333333333', true);

do $$
declare
  visible_master_count integer;
  changed_count integer;
  owner_plan_id uuid;
  owner_list_id uuid;
  rpc_plan_id uuid;
  rpc_list_id uuid;
begin
  select count(*) into visible_master_count from public.ingredients;
  if visible_master_count < 1 then
    raise exception 'expected public ingredients to be readable';
  end if;

  insert into public.meal_plans (
    user_id, title_en, title_ko, recipe_ids, budget_cents, estimated_total_cents
  )
  values (
    '33333333-3333-4333-8333-333333333333',
    'Budget plan',
    '예산 플랜',
    '{rcp_90038cdb6769}',
    3000,
    1200
  )
  returning id into owner_plan_id;

  update public.meal_plans
  set saved = true
  where id = owner_plan_id;
  get diagnostics changed_count = row_count;
  if changed_count != 1 then
    raise exception 'owner meal plan update changed % rows', changed_count;
  end if;

  update public.meal_plans
  set saved = true
  where user_id = '44444444-4444-4444-8444-444444444444';
  get diagnostics changed_count = row_count;
  if changed_count != 0 then
    raise exception 'cross-user meal plan update changed % rows', changed_count;
  end if;

  insert into public.shopping_lists (
    user_id, meal_plan_id, estimated_total_cents
  )
  values (
    '33333333-3333-4333-8333-333333333333',
    owner_plan_id,
    1200
  )
  returning id into owner_list_id;

  insert into public.shopping_list_items (
    shopping_list_id, ingredient_id, name_en, name_ko, quantity,
    store, category, estimated_price_cents
  )
  values (
    owner_list_id, null, 'rice', '쌀', '1 kg',
    'coles', 'carbs', 400
  );

  insert into public.feedback (
    user_id, meal_plan_id, rating, reason, comment
  )
  values (
    '33333333-3333-4333-8333-333333333333',
    owner_plan_id,
    4,
    'mvp_mock_deals',
    'Useful mock comparison flow.'
  );

  select meal_plan_id, shopping_list_id
  into rpc_plan_id, rpc_list_id
  from public.save_meal_plan_with_items(
    '33333333-3333-4333-8333-333333333333',
    'RPC Budget plan',
    'RPC 예산 플랜',
    '{rcp_90038cdb6769}',
    3000,
    1200,
    'estimate',
    'fallback.recipe-seed.v1',
    jsonb_build_array(jsonb_build_object(
      'ingredient_id', null,
      'name_en', 'tofu',
      'name_ko', '두부',
      'quantity', '450g',
      'store', 'coles',
      'category', 'protein',
      'estimated_price_cents', 400,
      'pantry_excluded', true,
      'checked', false
    ))
  );

  if rpc_plan_id is null or rpc_list_id is null then
    raise exception 'rpc save did not return ids';
  end if;

  begin
    perform public.save_meal_plan_with_items(
      '44444444-4444-4444-8444-444444444444',
      'Blocked plan',
      '차단 플랜',
      '{rcp_90038cdb6769}',
      3000,
      1200,
      'estimate',
      'fallback.recipe-seed.v1',
      '[]'::jsonb
    );
    raise exception 'cross-user rpc save unexpectedly worked';
  exception
    when insufficient_privilege then null;
  end;

  begin
    insert into public.ingredients (
      id, name_en, name_ko, category, popularity_rank, frequency,
      common_dishes, made_from, taste
    )
    values (
      'ing_client_blocked', 'blocked', '차단', 'pantry', 1000, 0,
      'blocked', 'blocked', 'blocked'
    );
    raise exception 'client master insert unexpectedly worked';
  exception
    when insufficient_privilege then null;
  end;
end $$;

rollback;
