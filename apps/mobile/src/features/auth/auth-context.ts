import { createContext, useContext } from 'react';

import type { AuthSession } from '@bobcart/core';
import { localTestCredentials } from './local-test-auth-repository';

export type AuthStatus =
  | 'error'
  | 'loading'
  | 'otpSent'
  | 'signedIn'
  | 'signedOut';

export type AuthMode = 'localTest' | 'supabase';

export type AuthContextValue = {
  authMode: AuthMode | null;
  error: string | null;
  localTestAuthEnabled: boolean;
  localTestCredentials: typeof localTestCredentials;
  refreshSession(): Promise<void>;
  session: AuthSession | null;
  signInWithOtp(email: string): Promise<void>;
  signInWithTestCredentials(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
  status: AuthStatus;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error('useAuth must be used within AuthProvider.');
  }
  return value;
}
