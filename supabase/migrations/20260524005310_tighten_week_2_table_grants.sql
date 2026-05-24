revoke all on public.profiles from anon;
revoke all on public.user_preferences from anon;
revoke all on public.user_store_preferences from anon;

revoke truncate, references, trigger on public.profiles from authenticated;
revoke truncate, references, trigger on public.user_preferences from authenticated;
revoke truncate, references, trigger on public.user_store_preferences from authenticated;
