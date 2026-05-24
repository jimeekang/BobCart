import type { AuthSession } from '@bobcart/core';

type SupabaseSessionLike = {
  user: {
    email?: string | null;
    id: string;
  };
};

export const toAuthSession = (
  session: SupabaseSessionLike | null,
): AuthSession | null =>
  session
    ? { email: session.user.email ?? null, userId: session.user.id }
    : null;
