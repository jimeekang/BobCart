import { useEffect } from 'react';
import * as Linking from 'expo-linking';

import {
  handleSupabaseAuthUrl,
  type SupabaseAuthCallbackPort,
} from './auth-callback';

export function useSupabaseAuthLinking(
  authClient: SupabaseAuthCallbackPort | null,
  onComplete: () => Promise<void>,
  onError: (error: string) => void,
) {
  useEffect(() => {
    if (!authClient) return;

    let mounted = true;
    const completeAuthUrl = async (url: string | null) => {
      if (!url) return;

      const result = await handleSupabaseAuthUrl(authClient, url);
      if (!mounted || !result.handled) return;

      if (!result.ok) {
        onError(result.error);
        return;
      }

      await onComplete();
    };

    void Linking.getInitialURL().then(completeAuthUrl);
    const subscription = Linking.addEventListener('url', ({ url }) => {
      void completeAuthUrl(url);
    });

    return () => {
      mounted = false;
      subscription.remove();
    };
  }, [authClient, onComplete, onError]);
}
