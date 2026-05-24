import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import * as Linking from 'expo-linking';

import {
  refreshSession as refreshSessionUseCase,
  signInWithOtp as signInWithOtpUseCase,
  signOut as signOutUseCase,
  type AuthSession,
} from '@bobcart/core';
import { supabase } from '../../config/supabase';
import { handleSupabaseAuthUrl } from './auth-callback';
import { authCallbackPath } from './routes';
import { SupabaseAuthRepository } from './supabase-auth-repository';

type AuthStatus = 'error' | 'loading' | 'otpSent' | 'signedIn' | 'signedOut';

type AuthContextValue = {
  error: string | null;
  refreshSession(): Promise<void>;
  session: AuthSession | null;
  signInWithOtp(email: string): Promise<void>;
  signOut(): Promise<void>;
  status: AuthStatus;
};

const AuthContext = createContext<AuthContextValue | null>(null);
const repository = supabase ? new SupabaseAuthRepository(supabase.auth) : null;

const toSession = (
  session: { user: { email?: string | null; id: string } } | null,
): AuthSession | null =>
  session
    ? { email: session.user.email ?? null, userId: session.user.id }
    : null;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [error, setError] = useState<string | null>(null);

  const refreshSession = useCallback(async () => {
    if (!repository) {
      setStatus('error');
      setError('Supabase public environment is not configured.');
      return;
    }
    const result = await refreshSessionUseCase(repository);
    if (!result.ok) {
      setStatus('error');
      setError(result.error.message);
      return;
    }
    setError(null);
    setSession(result.value);
    setStatus(result.value ? 'signedIn' : 'signedOut');
  }, []);

  const signInWithOtp = useCallback(async (email: string) => {
    if (!repository) {
      setStatus('error');
      setError('Supabase public environment is not configured.');
      return;
    }
    setStatus('loading');
    const result = await signInWithOtpUseCase(repository, {
      email,
      redirectTo: Linking.createURL(authCallbackPath),
    });
    if (!result.ok) {
      setStatus('error');
      setError(result.error.message);
      return;
    }
    setStatus('otpSent');
    setError(null);
  }, []);

  const signOut = useCallback(async () => {
    if (!repository) return;
    const result = await signOutUseCase(repository);
    if (!result.ok) {
      setStatus('error');
      setError(result.error.message);
      return;
    }
    setSession(null);
    setStatus('signedOut');
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    const subscription = supabase?.auth.onAuthStateChange((_event, next) => {
      const nextSession = toSession(next);
      setSession(nextSession);
      setStatus(nextSession ? 'signedIn' : 'signedOut');
    }).data.subscription;
    return () => subscription?.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase) return;
    const authClient = supabase.auth;

    let mounted = true;
    const completeAuthUrl = async (url: string | null) => {
      if (!url) return;

      const result = await handleSupabaseAuthUrl(authClient, url);
      if (!mounted || !result.handled) return;

      if (!result.ok) {
        setStatus('error');
        setError(result.error);
        return;
      }

      await refreshSession();
    };

    void Linking.getInitialURL().then(completeAuthUrl);
    const subscription = Linking.addEventListener('url', ({ url }) => {
      void completeAuthUrl(url);
    });

    return () => {
      mounted = false;
      subscription.remove();
    };
  }, [refreshSession]);

  const value = useMemo(
    () => ({ error, refreshSession, session, signInWithOtp, signOut, status }),
    [error, refreshSession, session, signInWithOtp, signOut, status],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error('useAuth must be used within AuthProvider.');
  }
  return value;
}
