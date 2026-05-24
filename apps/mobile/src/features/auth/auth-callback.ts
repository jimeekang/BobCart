type AuthError = { message: string };

export type SupabaseAuthCallbackPort = {
  exchangeCodeForSession(code: string): Promise<{
    data: unknown;
    error: AuthError | null;
  }>;
  setSession(session: {
    access_token: string;
    refresh_token: string;
  }): Promise<{ data: unknown; error: AuthError | null }>;
};

export type AuthCallbackResult =
  | { handled: boolean; ok: true }
  | { error: string; handled: true; ok: false };

const readAuthParams = (url: string) => {
  try {
    const parsed = new URL(url);
    const params = new URLSearchParams(parsed.search);
    const hash = parsed.hash.startsWith('#')
      ? parsed.hash.slice(1)
      : parsed.hash;

    new URLSearchParams(hash).forEach((value, key) => {
      params.set(key, value);
    });

    return params;
  } catch {
    return new URLSearchParams();
  }
};

export async function handleSupabaseAuthUrl(
  auth: SupabaseAuthCallbackPort,
  url: string,
): Promise<AuthCallbackResult> {
  const params = readAuthParams(url);
  const authError = params.get('error_description') ?? params.get('error');

  if (authError) {
    return { error: authError, handled: true, ok: false };
  }

  const code = params.get('code');
  if (code) {
    const { error } = await auth.exchangeCodeForSession(code);
    return error
      ? { error: error.message, handled: true, ok: false }
      : { handled: true, ok: true };
  }

  const accessToken = params.get('access_token');
  const refreshToken = params.get('refresh_token');
  if (accessToken && refreshToken) {
    const { error } = await auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    });
    return error
      ? { error: error.message, handled: true, ok: false }
      : { handled: true, ok: true };
  }

  return { handled: false, ok: true };
}
