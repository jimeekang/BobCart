import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import * as Linking from 'expo-linking';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  refreshSession as refreshSessionUseCase,
  signInWithOtp as signInWithOtpUseCase,
  signOut as signOutUseCase,
  type AuthSession,
} from '@bobcart/core';
import { supabase } from '../../config/supabase';
import { AuthContext, type AuthMode, type AuthStatus } from './auth-context';
import { authCallbackPath } from './routes';
import {
  LocalTestAuthRepository,
  localTestAuthEnabled,
  localTestCredentials,
} from './local-test-auth-repository';
import { SupabaseAuthRepository } from './supabase-auth-repository';
import { toAuthSession } from './supabase-session';
import { useSupabaseAuthLinking } from './useSupabaseAuthLinking';

const repository = supabase ? new SupabaseAuthRepository(supabase.auth) : null;
const localRepository = new LocalTestAuthRepository(AsyncStorage);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [error, setError] = useState<string | null>(null);
  const authModeRef = useRef<AuthMode | null>(null);

  useEffect(() => {
    authModeRef.current = authMode;
  }, [authMode]);

  const commitAuthMode = useCallback((nextMode: AuthMode | null) => {
    authModeRef.current = nextMode;
    setAuthMode(nextMode);
  }, []);

  const refreshSession = useCallback(async () => {
    const localResult = await localRepository.refreshSession();
    if (localResult.ok && localResult.value) {
      commitAuthMode('localTest');
      setError(null);
      setSession(localResult.value);
      setStatus('signedIn');
      return;
    }

    if (!repository) {
      commitAuthMode(null);
      setError(null);
      setSession(null);
      setStatus('signedOut');
      return;
    }
    const result = await refreshSessionUseCase(repository);
    if (!result.ok) {
      setStatus('error');
      setError(result.error.message);
      return;
    }
    commitAuthMode(result.value ? 'supabase' : null);
    setError(null);
    setSession(result.value);
    setStatus(result.value ? 'signedIn' : 'signedOut');
  }, [commitAuthMode]);

  const signInWithOtp = useCallback(
    async (email: string) => {
      if (!repository) {
        setStatus('error');
        setError('Supabase public environment is not configured.');
        return;
      }
      setStatus('loading');
      await localRepository.signOut();
      commitAuthMode(null);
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
    },
    [commitAuthMode],
  );

  const signInWithTestCredentials = useCallback(
    async (email: string, password: string) => {
      setStatus('loading');
      const result = await localRepository.signInWithPassword({
        email,
        password,
      });
      if (!result.ok) {
        setStatus('error');
        setError(result.error.message);
        return;
      }
      commitAuthMode('localTest');
      setError(null);
      setSession(result.value);
      setStatus('signedIn');
    },
    [commitAuthMode],
  );

  const signOut = useCallback(async () => {
    await localRepository.signOut();
    if (repository && authModeRef.current === 'supabase') {
      const result = await signOutUseCase(repository);
      if (!result.ok) {
        setStatus('error');
        setError(result.error.message);
        return;
      }
    }
    commitAuthMode(null);
    setSession(null);
    setStatus('signedOut');
  }, [commitAuthMode]);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    const subscription = supabase?.auth.onAuthStateChange((_event, next) => {
      if (authModeRef.current === 'localTest') return;
      const nextSession = toAuthSession(next);
      commitAuthMode(nextSession ? 'supabase' : null);
      setSession(nextSession);
      setStatus(nextSession ? 'signedIn' : 'signedOut');
    }).data.subscription;
    return () => subscription?.unsubscribe();
  }, [commitAuthMode]);

  const completeSupabaseLink = useCallback(async () => {
    await localRepository.signOut();
    commitAuthMode(null);
    await refreshSession();
  }, [commitAuthMode, refreshSession]);

  const failSupabaseLink = useCallback((nextError: string) => {
    setStatus('error');
    setError(nextError);
  }, []);

  useSupabaseAuthLinking(
    supabase?.auth ?? null,
    completeSupabaseLink,
    failSupabaseLink,
  );

  const value = useMemo(
    () => ({
      authMode,
      error,
      localTestAuthEnabled,
      localTestCredentials,
      refreshSession,
      session,
      signInWithOtp,
      signInWithTestCredentials,
      signOut,
      status,
    }),
    [
      authMode,
      error,
      refreshSession,
      session,
      signInWithOtp,
      signInWithTestCredentials,
      signOut,
      status,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { useAuth } from './auth-context';
