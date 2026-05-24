begin;

insert into auth.users (id, aud, role, email, created_at, updated_at)
values
  (
    '11111111-1111-4111-8111-111111111111',
    'authenticated',
    'authenticated',
    'owner@example.com',
    now(),
    now()
  ),
  (
    '22222222-2222-4222-8222-222222222222',
    'authenticated',
    'authenticated',
    'other@example.com',
    now(),
    now()
  )
on conflict (id) do nothing;

insert into public.profiles (id, email)
values
  ('11111111-1111-4111-8111-111111111111', 'owner@example.com'),
  ('22222222-2222-4222-8222-222222222222', 'other@example.com')
on conflict (id) do nothing;

insert into public.user_preferences (
  user_id,
  budget_cents,
  meals_count,
  household,
  stores,
  cuisine_tags,
  kitchen_setups,
  location_mode,
  location_permission,
  suburb,
  postcode,
  location_state,
  location_country,
  deal_preferences
)
values
  (
    '11111111-1111-4111-8111-111111111111',
    5000,
    5,
    'couple',
    '{coles,aldi}',
    '{korean}',
    '{one_pan}',
    'postcode',
    'unknown',
    'Sydney',
    '2000',
    'New South Wales',
    'Australia',
    '{include_specials}'
  ),
  (
    '22222222-2222-4222-8222-222222222222',
    7000,
    7,
    'share_house',
    '{woolworths}',
    '{thai}',
    '{full_kitchen}',
    'postcode',
    'denied',
    'Surrey Hills',
    '2010',
    'New South Wales',
    'Australia',
    '{half_price_only}'
  )
on conflict (user_id) do nothing;

set local role authenticated;
select set_config(
  'request.jwt.claim.sub',
  '11111111-1111-4111-8111-111111111111',
  true
);

do $$
declare
  deleted_count integer;
  inserted_count integer;
  visible_count integer;
  owner_profile_name text;
  owner_state text;
  updated_count integer;
begin
  select count(*) into visible_count from public.user_preferences;
  if visible_count != 1 then
    raise exception 'expected one visible preference row, saw %', visible_count;
  end if;

  update public.profiles
  set display_name = 'Owner Shopper'
  where id = '11111111-1111-4111-8111-111111111111';
  get diagnostics updated_count = row_count;
  if updated_count != 1 then
    raise exception 'owner profile update changed % rows', updated_count;
  end if;

  select display_name into owner_profile_name from public.profiles;
  if owner_profile_name != 'Owner Shopper' then
    raise exception 'owner profile read did not see updated display name';
  end if;

  update public.user_preferences
  set suburb = 'Haymarket',
      location_state = 'New South Wales',
      location_country = 'Australia'
  where user_id = '11111111-1111-4111-8111-111111111111';
  get diagnostics updated_count = row_count;
  if updated_count != 1 then
    raise exception 'owner preference update changed % rows', updated_count;
  end if;

  select location_state into owner_state from public.user_preferences;
  if owner_state != 'New South Wales' then
    raise exception 'owner preference region was not saved';
  end if;

  insert into public.user_store_preferences (
    user_id,
    retailer_code,
    store_name,
    suburb,
    postcode,
    deal_region
  )
  values (
    '11111111-1111-4111-8111-111111111111',
    'coles',
    'Coles Haymarket',
    'Haymarket',
    '2000',
    'sydney-cbd'
  );
  get diagnostics inserted_count = row_count;
  if inserted_count != 1 then
    raise exception 'owner store preference insert changed % rows', inserted_count;
  end if;

  delete from public.user_store_preferences
  where user_id = '11111111-1111-4111-8111-111111111111';
  get diagnostics deleted_count = row_count;
  if deleted_count != 1 then
    raise exception 'owner store preference delete changed % rows', deleted_count;
  end if;

  update public.user_preferences
  set suburb = 'Blocked'
  where user_id = '22222222-2222-4222-8222-222222222222';
  get diagnostics updated_count = row_count;
  if updated_count != 0 then
    raise exception 'cross-user update unexpectedly changed % rows', updated_count;
  end if;

  begin
    insert into public.user_store_preferences (
      user_id,
      retailer_code,
      store_name,
      suburb,
      postcode,
      deal_region
    )
    values (
      '22222222-2222-4222-8222-222222222222',
      'coles',
      'Coles Haymarket',
      'Haymarket',
      '2000',
      'sydney-cbd'
    );
    raise exception 'cross-user insert unexpectedly worked';
  exception
    when insufficient_privilege then null;
  end;
end $$;

rollback;
