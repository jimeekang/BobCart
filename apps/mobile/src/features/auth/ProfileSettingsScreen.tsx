import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChevronLeft, LogOut, Save } from 'lucide-react-native';

import { refreshProfile, updateProfile, type UserProfile } from '@bobcart/core';
import { profileSettingsCopy } from '../../screens/profile-settings-content';
import { bobCartTokens as tokens, globalStyles } from '../../styles/global';
import { supabase } from '../../config/supabase';
import { useAuth } from './AuthProvider';
import { LocalProfileRepository } from './local-profile-repository';
import {
  SupabaseProfileRepository,
  type SupabaseProfileClient,
} from './supabase-profile-repository';

type ProfileStatus = 'error' | 'loading' | 'ready' | 'saved' | 'saving';

export function ProfileSettingsScreen({ onBack }: { onBack: () => void }) {
  const { authMode, session, signOut } = useAuth();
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
      <View style={globalStyles.topBar}>
        <Pressable onPress={onBack} style={globalStyles.iconButton}>
          <ChevronLeft color={tokens.colors.ink} size={18} />
        </Pressable>
        <Text style={globalStyles.topBarTitle}>
          {profileSettingsCopy.title}
        </Text>
        <Pressable
          onPress={() => void signOut()}
          style={globalStyles.iconButton}
        >
          <LogOut color={tokens.colors.ink} size={18} />
        </Pressable>
      </View>
      <ScrollView
        contentContainerStyle={globalStyles.appScroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[globalStyles.card, globalStyles.stack]}>
          <Text style={globalStyles.tag}>
            {authMode === 'localTest' ? 'LOCAL TEST' : 'SUPABASE'}
          </Text>
          <Text style={globalStyles.h1}>Account profile</Text>
          <Text style={globalStyles.body}>
            {authMode === 'localTest'
              ? profileSettingsCopy.localModeNote
              : profileSettingsCopy.supabaseModeNote}
          </Text>
          <Text style={globalStyles.caption}>
            {profileSettingsCopy.futureModeNote}
          </Text>
        </View>
        <View style={[globalStyles.card, globalStyles.stack]}>
          <Text style={globalStyles.label}>Display name</Text>
          <TextInput
            editable={status !== 'loading' && !saving}
            onChangeText={setDisplayName}
            placeholder="Display name"
            style={globalStyles.field}
            value={displayName}
          />
          <Text style={globalStyles.label}>Email</Text>
          <Text style={globalStyles.body}>
            {profile?.email ?? session?.email}
          </Text>
          <Text style={globalStyles.label}>User id</Text>
          <Text style={globalStyles.caption}>{session?.userId}</Text>
        </View>
        {error ? <Text style={globalStyles.error}>{error}</Text> : null}
        {status === 'saved' ? (
          <Text style={globalStyles.body}>Profile saved on this device.</Text>
        ) : null}
        {status === 'error' ? (
          <Pressable
            onPress={() => void load()}
            style={globalStyles.ctaSecondary}
          >
            <Text style={globalStyles.ctaSecondaryText}>Retry</Text>
          </Pressable>
        ) : null}
        <Pressable onPress={() => void save()} style={globalStyles.cta}>
          <Save color={tokens.colors.onDark} size={18} />
          <Text style={globalStyles.ctaText}>
            {saving ? 'Saving profile' : 'Save profile'}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
