export const mobilePublicEnvironmentKeys = [
  'EXPO_PUBLIC_SUPABASE_URL',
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
