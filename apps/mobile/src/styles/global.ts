import { StyleSheet } from 'react-native';

import { bobCartTokens as tokens } from './tokens';

const { colors, radius, space, layout, type, shadow } = tokens;

export const globalStyles = StyleSheet.create({
  // ───────── Layout shells ─────────
  safe: {
    backgroundColor: colors.bg,
    flex: 1,
  },
  screen: {
    backgroundColor: colors.bg,
    flex: 1,
  },
  content: {
    flex: 1,
    gap: 16,
    paddingHorizontal: space.screenX,
    paddingVertical: 24,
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

  // ───────── Top bar ─────────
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

  // ───────── Typography ─────────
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
    fontSize: type.h1,
    fontWeight: '700',
    letterSpacing: type.h1Tracking,
    lineHeight: 38,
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

  // ───────── Cards ─────────
  card: {
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: radius.xxl,
    borderWidth: 1,
    padding: 16,
    ...shadow.card,
  },
  selectedCard: {
    backgroundColor: colors.orangeSoft,
    borderColor: colors.orange,
  },

  // ───────── Chips ─────────
  chip: {
    alignItems: 'center',
    backgroundColor: colors.bg,
    borderColor: colors.line,
    borderRadius: radius.pill,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  chipSelected: {
    backgroundColor: colors.orangeSoft,
    borderColor: colors.orange,
  },
  chipText: {
    color: colors.ink,
    fontFamily: type.family600,
    fontSize: type.micro,
    fontWeight: '600',
  },

  // ───────── Inputs ─────────
  field: {
    backgroundColor: colors.bgSoft,
    borderColor: colors.line,
    borderRadius: radius.xl,
    borderWidth: 1,
    color: colors.ink,
    fontFamily: type.family500,
    fontSize: type.body,
    fontWeight: '500',
    minHeight: 56,
    paddingHorizontal: 18,
  },

  // ───────── CTAs ─────────
  cta: {
    alignItems: 'center',
    backgroundColor: colors.orange,
    borderRadius: radius.xl,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    minHeight: layout.ctaHeight,
    paddingHorizontal: 18,
    ...shadow.cta,
    shadowColor: colors.orange,
  },
  ctaDark: {
    backgroundColor: colors.cocoa,
    shadowColor: colors.cocoa,
  },
  ctaText: {
    color: colors.onDark,
    fontFamily: type.family700,
    fontSize: type.body,
    fontWeight: '700',
  },
  ctaSecondary: {
    alignItems: 'center',
    backgroundColor: colors.bg,
    borderColor: colors.lineStrong,
    borderRadius: radius.xl,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: layout.ctaHeight,
    paddingHorizontal: 18,
    ...shadow.card,
  },
  ctaSecondaryText: {
    color: colors.ink,
    fontFamily: type.family700,
    fontSize: type.label,
    fontWeight: '700',
  },

  // ───────── Dark feature panel ─────────
  warmPanel: {
    backgroundColor: colors.cocoa,
    borderRadius: radius.xxl,
    overflow: 'hidden',
    padding: 22,
  },
  warmPanelTitle: {
    color: colors.onDark,
    fontFamily: type.family700,
    fontSize: type.title,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  warmPanelText: {
    color: colors.onDarkMuted,
    fontFamily: type.family500,
    fontSize: type.micro,
    fontWeight: '500',
    lineHeight: 18,
    marginTop: 6,
  },

  // ───────── Bowl illustration ─────────
  bowl: {
    alignItems: 'center',
    aspectRatio: 1,
    backgroundColor: colors.cardWarm,
    borderRadius: 36,
    justifyContent: 'center',
    overflow: 'hidden',
    width: 200,
  },
  bowlArt: {
    aspectRatio: 1,
    borderRadius: radius.pill,
    width: '76%',
  },
  bowlInner: {
    borderRadius: radius.pill,
    bottom: '18%',
    left: '18%',
    position: 'absolute',
    right: '18%',
    top: '18%',
  },

  // ───────── Tags ─────────
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.orangeSoft,
    borderRadius: radius.xs,
    color: colors.orangeDeep,
    fontFamily: type.family700,
    fontSize: type.nano,
    fontWeight: '700',
    overflow: 'hidden',
    paddingHorizontal: 7,
    paddingVertical: 3,
  },

  // ───────── Brand mark ─────────
  brandMark: {
    alignItems: 'center',
    backgroundColor: colors.orange,
    borderRadius: radius.md,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  brandMarkText: {
    color: colors.onDark,
    fontFamily: type.family800,
    fontSize: type.body,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
});

export { tokens as bobCartTokens };
