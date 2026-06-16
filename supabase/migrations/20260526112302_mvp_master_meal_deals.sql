create table if not exists public.ingredients (
  id text primary key,
  name_en text not null,
  name_ko text not null,
  category text not null check (category in ('protein', 'carbs', 'vegetables', 'sauces', 'pantry')),
  popularity_rank integer not null check (popularity_rank > 0),
  frequency integer not null check (frequency >= 0),
  common_dishes text not null,
  made_from text not null,
  taste text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.recipes (
  id text primary key,
  name_en text not null,
  name_ko text not null,
  cuisine_en text not null,
  cuisine_ko text not null,
  ingredients_text_en text not null,
  ingredients_text_ko text not null,
  instructions_en text not null,
  instructions_ko text not null,
  source_url text,
  tags text[] not null default '{}',
  budget_band_cents integer not null check (budget_band_cents > 0),
  estimated_total_cents integer not null check (estimated_total_cents >= 0),
  time_minutes integer not null check (time_minutes > 0),
  servings integer not null check (servings > 0),
  needs_verification boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.recipe_ingredients (
  id uuid primary key default gen_random_uuid(),
  recipe_id text not null references public.recipes(id) on delete cascade,
  ingredient_id text references public.ingredients(id),
  ingredient_name_en text not null,
  ingredient_name_ko text not null,
  quantity text not null default '',
  category text not null check (category in ('protein', 'carbs', 'vegetables', 'sauces', 'pantry')),
  estimated_price_cents integer not null default 0 check (estimated_price_cents >= 0)
);

create table if not exists public.retailer_products (
  id text primary key,
  retailer_code text not null check (retailer_code in ('coles', 'woolworths', 'aldi')),
  product_name_en text not null,
  product_name_ko text not null,
  ingredient_name_en text not null,
  ingredient_name_ko text not null,
  category text not null default 'pantry',
  source_type text not null default 'sample'
);

create table if not exists public.weekly_deals (
  id text primary key,
  retailer_product_id text not null references public.retailer_products(id) on delete cascade,
  retailer_code text not null check (retailer_code in ('coles', 'woolworths', 'aldi')),
  match_label text not null,
  current_price_cents integer not null check (current_price_cents >= 0),
  was_price_cents integer not null check (was_price_cents >= current_price_cents),
  confidence text not null check (confidence in ('high', 'medium', 'low')),
  status text not null check (status in ('active', 'expired')),
  source text not null,
  source_updated_at timestamptz not null,
  valid_from date not null,
  valid_to date not null,
  region_code text not null,
  postcode text check (postcode is null or postcode ~ '^[0-9]{4}$')
);

create table if not exists public.ingredient_product_matches (
  id uuid primary key default gen_random_uuid(),
  ingredient_id text not null references public.ingredients(id) on delete cascade,
  retailer_product_id text not null references public.retailer_products(id) on delete cascade,
  confidence text not null check (confidence in ('high', 'medium', 'low')),
  approved boolean not null default true,
  unique (ingredient_id, retailer_product_id)
);

create table if not exists public.meal_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title_en text not null,
  title_ko text not null,
  recipe_ids text[] not null,
  budget_cents integer not null,
  estimated_total_cents integer not null,
  price_confidence text not null default 'estimate',
  prompt_version text not null default 'fallback.recipe-seed.v1',
  saved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.shopping_lists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  meal_plan_id uuid not null references public.meal_plans(id) on delete cascade,
  estimated_total_cents integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.shopping_list_items (
  id uuid primary key default gen_random_uuid(),
  shopping_list_id uuid not null references public.shopping_lists(id) on delete cascade,
  ingredient_id text references public.ingredients(id),
  name_en text not null,
  name_ko text not null,
  quantity text not null,
  store text not null check (store in ('coles', 'woolworths', 'aldi', 'asian_grocer')),
  category text not null,
  estimated_price_cents integer not null default 0,
  user_price_cents integer,
  pantry_excluded boolean not null default false,
  checked boolean not null default false,
  best_deal_id text references public.weekly_deals(id)
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  meal_plan_id uuid references public.meal_plans(id) on delete set null,
  rating integer check (rating between 1 and 5),
  reason text,
  comment text,
  created_at timestamptz not null default now()
);

create table if not exists public.deal_sync_runs (
  id uuid primary key default gen_random_uuid(),
  retailer_code text not null,
  region_code text not null,
  status text not null,
  raw_payload jsonb,
  created_at timestamptz not null default now()
);

grant select on public.ingredients, public.recipes, public.recipe_ingredients,
  public.retailer_products, public.weekly_deals, public.ingredient_product_matches
  to anon, authenticated;
grant select, insert, update, delete on public.meal_plans, public.shopping_lists,
  public.shopping_list_items, public.feedback to authenticated;

alter table public.ingredients enable row level security;
alter table public.recipes enable row level security;
alter table public.recipe_ingredients enable row level security;
alter table public.retailer_products enable row level security;
alter table public.weekly_deals enable row level security;
alter table public.ingredient_product_matches enable row level security;
alter table public.meal_plans enable row level security;
alter table public.shopping_lists enable row level security;
alter table public.shopping_list_items enable row level security;
alter table public.feedback enable row level security;
alter table public.deal_sync_runs enable row level security;

create policy "public ingredients read" on public.ingredients for select using (true);
create policy "public recipes read" on public.recipes for select using (true);
create policy "public recipe ingredients read" on public.recipe_ingredients for select using (true);
create policy "public retailer products read" on public.retailer_products for select using (true);
create policy "public weekly deals read" on public.weekly_deals for select using (true);
create policy "public ingredient matches read" on public.ingredient_product_matches for select using (approved);

create policy "meal plans own all" on public.meal_plans
  for all to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "shopping lists own all" on public.shopping_lists
  for all to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "shopping items own all" on public.shopping_list_items
  for all to authenticated using (
    exists (select 1 from public.shopping_lists s where s.id = shopping_list_id and s.user_id = (select auth.uid()))
  )
  with check (
    exists (select 1 from public.shopping_lists s where s.id = shopping_list_id and s.user_id = (select auth.uid()))
  );
create policy "feedback own all" on public.feedback
  for all to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
