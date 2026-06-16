import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LogOut, Save } from 'lucide-react-native';

import {
  refreshProfile,
  updateProfile,
  type AppLanguage,
  type UserProfile,
} from '@bobcart/core';
import { SubscreenHeader } from '../../components/SubscreenHeader';
import { getProfileSettingsCopy } from '../../screens/profile-settings-content';
import { bobCartTokens as tokens, globalStyles } from '../../styles/global';
import { supabase } from '../../config/supabase';
import { useAuth } from './AuthProvider';
import { LocalProfileRepository } from './local-profile-repository';
import {
  SupabaseProfileRepository,
  type SupabaseProfileClient,
} from './supabase-profile-repository';

type ProfileStatus = 'error' | 'loading' | 'ready' | 'saved' | 'saving';

export function ProfileSettingsScreen({
  language = 'en',
  onBack,
}: {
  language?: AppLanguage;
  onBack: () => void;
}) {
  const { authMode, session, signOut } = useAuth();
  const copy = getProfileSettingsCopy(language);
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [status, setStatus] = useState<ProfileStatus>('loading');
  const repository = useMemo(
    () =>
      authMode === 'localTest' || !supabase
        ? new LocalProfileRepository(AsyncStorage)
        : new SupabaseProfileRepository(
            supabase as unknown as SupabaseProfileClient,
          ),
    [authMode],
  );

  const load = useCallback(async () => {
    setStatus('loading');
    const result = await refreshProfile(repository, session);
    if (!result.ok) {
      setError(result.error.message);
      setStatus('error');
      return;
    }
    if (!result.value) {
      setError('Profile was not found for this signed-in user.');
      setStatus('error');
      return;
    }
    setProfile(result.value);
    setDisplayName(result.value.displayName ?? '');
    setError(null);
    setStatus('ready');
  }, [repository, session]);

  useEffect(() => {
    void load();
  }, [load]);

  const save = async () => {
    setStatus('saving');
    const result = await updateProfile(repository, session, { displayName });
    if (!result.ok) {
      setError(result.error.message);
      setStatus('error');
      return;
    }
    setProfile(result.value);
    setDisplayName(result.value.displayName ?? '');
    setError(null);
    setStatus('saved');
  };

  const saving = status === 'saving';

  return (
    <SafeAreaView style={globalStyles.safe}>
      <StatusBar style="dark" />
      <SubscreenHeader
        onBack={onBack}
        rightAction={
          <Pressable
            onPress={() => void signOut()}
            style={globalStyles.iconButton}
          >
            <LogOut color={tokens.colors.ink} size={18} />
          </Pressable>
        }
        title={copy.title}
      />
      <ScrollView
        contentContainerStyle={globalStyles.appScroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[globalStyles.card, globalStyles.stack]}>
          <Text style={globalStyles.tag}>
            {authMode === 'localTest' ? 'LOCAL TEST' : 'SUPABASE'}
          </Text>
          <Text style={globalStyles.h1}>{copy.profileTitle}</Text>
          <Text style={globalStyles.body}>
            {authMode === 'localTest'
              ? copy.localModeNote
              : copy.supabaseModeNote}
          </Text>
          <Text style={globalStyles.caption}>{copy.futureModeNote}</Text>
        </View>
        <View style={[globalStyles.card, globalStyles.stack]}>
          <Text style={globalStyles.label}>{copy.displayName}</Text>
          <TextInput
            editable={status !== 'loading' && !saving}
            onChangeText={setDisplayName}
            placeholder={copy.displayName}
            style={globalStyles.field}
            value={displayName}
          />
          <Text style={globalStyles.label}>{copy.email}</Text>
          <Text style={globalStyles.body}>
            {profile?.email ?? session?.email}
          </Text>
          <Text style={globalStyles.label}>{copy.userId}</Text>
          <Text style={globalStyles.caption}>{session?.userId}</Text>
        </View>
        {error ? <Text style={globalStyles.error}>{error}</Text> : null}
        {status === 'saved' ? (
          <Text style={globalStyles.body}>{copy.saved}</Text>
        ) : null}
        {status === 'error' ? (
          <Pressable
            onPress={() => void load()}
            style={globalStyles.ctaSecondary}
          >
            <Text style={globalStyles.ctaSecondaryText}>{copy.retry}</Text>
          </Pressable>
        ) : null}
        <Pressable onPress={() => void save()} style={globalStyles.cta}>
          <Save color={tokens.colors.onDark} size={18} />
          <Text style={globalStyles.ctaText}>
            {saving ? copy.saving : copy.saveProfile}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
