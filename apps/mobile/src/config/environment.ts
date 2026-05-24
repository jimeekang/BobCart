export const mobilePublicEnvironmentKeys = [
  'EXPO_PUBLIC_SUPABASE_URL',
  'EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
  'EXPO_PUBLIC_SUPABASE_ANON_KEY',
] as const;

export type MobilePublicEnvironmentKey =
  (typeof mobilePublicEnvironmentKeys)[number];

export type MobilePublicEnvironment = Partial<
  Record<MobilePublicEnvironmentKey, string>
>;

export function createMobilePublicEnvironment(
  values: Partial<Record<MobilePublicEnvironmentKey, string | undefined>>,
): MobilePublicEnvironment {
  return Object.fromEntries(
    mobilePublicEnvironmentKeys
      .map((key) => [key, values[key]] as const)
      .filter((entry): entry is readonly [MobilePublicEnvironmentKey, string] =>
        Boolean(entry[1]),
      ),
  );
}

export type SupabasePublicConfig = {
  key: string;
  url: string;
};

export function resolveSupabasePublicConfig(
  environment: MobilePublicEnvironment,
): SupabasePublicConfig | null {
  const url = environment.EXPO_PUBLIC_SUPABASE_URL;
  const key =
    environment.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    environment.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  return url && key ? { key, url } : null;
}
