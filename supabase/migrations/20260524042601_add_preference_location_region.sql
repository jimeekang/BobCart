alter table public.user_preferences
  add column if not exists location_state text not null default 'New South Wales'
    check (length(trim(location_state)) > 0),
  add column if not exists location_country text not null default 'Australia'
    check (length(trim(location_country)) > 0);

comment on column public.user_preferences.location_state is
  'State or territory used for local deal and store preference matching.';

comment on column public.user_preferences.location_country is
  'Country used for local deal and store preference matching.';
