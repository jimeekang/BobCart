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
  visible_count integer;
  updated_count integer;
begin
  select count(*) into visible_count from public.user_preferences;
  if visible_count != 1 then
    raise exception 'expected one visible preference row, saw %', visible_count;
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
