import { StyleSheet } from 'react-native';

import { bobCartTokens as tokens } from './tokens';

const { colors, space, type } = tokens;

export const foundationStyles = StyleSheet.create({
  safe: {
    backgroundColor: colors.bg,
    flex: 1,
  },
  screen: {
    backgroundColor: colors.bg,
    flex: 1,
  },
  content: {
    flexGrow: 1,
    gap: 16,
    paddingHorizontal: space.screenX,
    paddingVertical: 24,
  },
  scroll: {
    flex: 1,
  },
  stack: {
    gap: space.gap,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  rowWrap: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    height: 44,
    justifyContent: 'space-between',
    paddingHorizontal: space.screenX,
  },
  topBarTitle: {
    color: colors.ink,
    fontFamily: type.family700,
    fontSize: type.body,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  eyebrow: {
    color: colors.orangeDeep,
    fontFamily: type.family700,
    fontSize: type.tiny,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  hero: {
    color: colors.ink,
    fontFamily: type.family700,
    fontSize: type.hero,
    fontWeight: '700',
    letterSpacing: type.heroTracking,
    lineHeight: 36,
  },
  heroAccent: {
    color: colors.orange,
  },
  h1: {
    color: colors.ink,
    fontFamily: type.family700,
    fontSize: type.h2,
    fontWeight: '700',
    letterSpacing: -0.8,
    lineHeight: 32,
  },
  h2: {
    color: colors.ink,
    fontFamily: type.family700,
    fontSize: type.h3,
    fontWeight: '700',
    letterSpacing: -0.4,
    lineHeight: 24,
  },
  body: {
    color: colors.inkMuted,
    fontFamily: type.family500,
    fontSize: type.label,
    fontWeight: '500',
    lineHeight: 21,
  },
  label: {
    color: colors.ink,
    fontFamily: type.family700,
    fontSize: type.small,
    fontWeight: '700',
  },
  caption: {
    color: colors.inkFaint,
    fontFamily: type.family500,
    fontSize: type.tiny,
    fontWeight: '500',
  },
  error: {
    color: colors.orangeDeep,
    fontFamily: type.family700,
    fontSize: type.small,
    fontWeight: '700',
  },
  success: {
    color: colors.green,
    fontFamily: type.family700,
    fontSize: type.small,
    fontWeight: '700',
  },
});
