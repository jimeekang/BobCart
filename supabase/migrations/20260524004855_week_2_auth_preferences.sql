create extension if not exists pgcrypto;

create schema if not exists private;
revoke all on schema private from anon, authenticated;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  budget_cents integer not null check (
    budget_cents between 3000 and 25000 and budget_cents % 100 = 0
  ),
  meals_count integer not null check (meals_count in (3, 5, 7, 10)),
  household text not null check (household in ('solo', 'couple', 'share_house')),
  stores text[] not null check (array_length(stores, 1) >= 1),
  cuisine_tags text[] not null check (array_length(cuisine_tags, 1) >= 1),
  dietary_needs text[] not null default '{}',
  kitchen_setups text[] not null check (array_length(kitchen_setups, 1) >= 1),
  location_mode text not null check (location_mode in ('permission', 'postcode')),
  location_permission text not null check (
    location_permission in ('unknown', 'granted', 'denied')
  ),
  suburb text not null check (length(trim(suburb)) > 0),
  postcode text not null check (postcode ~ '^[0-9]{4}$'),
  location_state text not null default 'New South Wales'
    check (length(trim(location_state)) > 0),
  location_country text not null default 'Australia'
    check (length(trim(location_country)) > 0),
  deal_preferences text[] not null check (array_length(deal_preferences, 1) >= 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_store_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  retailer_code text not null check (
    retailer_code in ('coles', 'woolworths', 'aldi', 'asian_grocer')
  ),
  store_name text not null check (length(trim(store_name)) > 0),
  suburb text not null check (length(trim(suburb)) > 0),
  postcode text not null check (postcode ~ '^[0-9]{4}$'),
  deal_region text not null check (length(trim(deal_region)) > 0),
  distance_km numeric(6, 2) check (distance_km is null or distance_km >= 0),
  selected boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, retailer_code, store_name)
);

grant select, insert, update, delete on public.profiles to authenticated, service_role;
grant select, insert, update, delete on public.user_preferences to authenticated, service_role;
grant select, insert, update, delete on public.user_store_preferences to authenticated, service_role;
revoke all on public.profiles from anon;
revoke all on public.user_preferences from anon;
revoke all on public.user_store_preferences from anon;
revoke truncate, references, trigger on public.profiles from authenticated;
revoke truncate, references, trigger on public.user_preferences from authenticated;
revoke truncate, references, trigger on public.user_store_preferences from authenticated;

alter table public.profiles enable row level security;
alter table public.user_preferences enable row level security;
alter table public.user_store_preferences enable row level security;

create policy "profiles own select" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "profiles own insert" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);
create policy "profiles own update" on public.profiles
  for update to authenticated using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);
create policy "profiles own delete" on public.profiles
  for delete to authenticated using ((select auth.uid()) = id);

create policy "preferences own select" on public.user_preferences
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "preferences own insert" on public.user_preferences
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "preferences own update" on public.user_preferences
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "preferences own delete" on public.user_preferences
  for delete to authenticated using ((select auth.uid()) = user_id);

create policy "store preferences own select" on public.user_store_preferences
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "store preferences own insert" on public.user_store_preferences
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "store preferences own update" on public.user_store_preferences
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "store preferences own delete" on public.user_store_preferences
  for delete to authenticated using ((select auth.uid()) = user_id);

create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function private.handle_new_user_profile()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name')
  )
  on conflict (id) do update set
    email = excluded.email,
    display_name = coalesce(excluded.display_name, public.profiles.display_name),
    updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function private.set_updated_at();
create trigger user_preferences_set_updated_at
  before update on public.user_preferences
  for each row execute function private.set_updated_at();
create trigger user_store_preferences_set_updated_at
  before update on public.user_store_preferences
  for each row execute function private.set_updated_at();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user_profile();
