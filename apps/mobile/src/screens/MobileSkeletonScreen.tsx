import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { buildMobileShellState } from '../app-shell';
import { bobCartTokens } from '../styles/tokens';

const shell = buildMobileShellState();

export function MobileSkeletonScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.topBar}>
        <Text style={styles.appName}>{shell.appName}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.headline}>Mobile MVP skeleton</Text>
        <View style={styles.card}>
          <Text style={styles.eyebrow}>{shell.onboarding.eyebrow}</Text>
          <Text style={styles.cardTitle}>{shell.onboarding.title}</Text>
          <Text style={styles.body}>{shell.onboarding.body}</Text>
        </View>
        <View style={[styles.card, styles.warmCard]}>
          <Text style={styles.eyebrow}>{shell.home.eyebrow}</Text>
          <Text style={styles.cardTitle}>{shell.home.title}</Text>
          <Text style={styles.body}>{shell.home.body}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const tokens = bobCartTokens;

const styles = StyleSheet.create({
  appName: {
    color: tokens.colors.brownDark,
    fontSize: 18,
    fontWeight: '800',
  },
  body: {
    color: tokens.colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  card: {
    backgroundColor: tokens.colors.surface,
    borderColor: tokens.colors.border,
    borderRadius: tokens.layout.cardRadius,
    borderWidth: 1,
    padding: 18,
  },
  cardTitle: {
    color: tokens.colors.text,
    fontSize: 21,
    fontWeight: '800',
    marginTop: 6,
  },
  content: {
    flex: 1,
    gap: 14,
    padding: tokens.layout.screenPadding,
  },
  eyebrow: {
    color: tokens.colors.orangeDark,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  headline: {
    color: tokens.colors.text,
    fontSize: tokens.typography.h1Size,
    fontWeight: tokens.typography.h1Weight,
    lineHeight: 36,
    marginBottom: 6,
  },
  safe: {
    backgroundColor: tokens.colors.background,
    flex: 1,
  },
  topBar: {
    height: tokens.layout.topBarHeight,
    justifyContent: 'center',
    paddingHorizontal: tokens.layout.screenPadding,
  },
  warmCard: {
    backgroundColor: tokens.colors.surfaceWarm,
  },
});
