import type { AuthSession } from '@bobcart/core';
import type { AuthStatus } from './auth-context';

export type AuthProviderSnapshot = {
  readonly error?: string | null;
  readonly emailSignUpCompleted?: boolean;
  readonly loading?: boolean;
  readonly needsEmailConfirmation?: boolean;
  readonly session?: AuthSession | null;
};

export function authProviderStatusFromSnapshot(
  snapshot: AuthProviderSnapshot,
): AuthStatus {
  if (snapshot.loading) return 'loading';
  if (snapshot.error) return 'error';
  if (snapshot.emailSignUpCompleted) return 'signedUp';
  if (snapshot.needsEmailConfirmation) return 'confirmationRequired';
  return snapshot.session ? 'signedIn' : 'signedOut';
}
