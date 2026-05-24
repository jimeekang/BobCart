import { StyleSheet } from 'react-native';

import { bobCartTokens as tokens } from './tokens';

export const globalStyles = StyleSheet.create({
  body: {
    color: tokens.colors.textMuted,
    fontSize: tokens.typography.bodySize,
    lineHeight: 21,
  },
  card: {
    backgroundColor: tokens.colors.surface,
    borderColor: tokens.colors.border,
    borderRadius: tokens.layout.cardRadius,
    borderWidth: 1,
    padding: 18,
  },
  chip: {
    alignItems: 'center',
    borderColor: tokens.colors.border,
    borderRadius: tokens.layout.chipRadius,
    borderWidth: 1,
    minHeight: 40,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  chipSelected: {
    backgroundColor: tokens.colors.peachTint,
    borderColor: tokens.colors.orange,
  },
  chipText: {
    color: tokens.colors.brown,
    fontSize: 13,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    gap: 16,
    padding: tokens.layout.screenPadding,
  },
  cta: {
    alignItems: 'center',
    backgroundColor: tokens.colors.orange,
    borderRadius: 999,
    minHeight: tokens.layout.ctaHeight,
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  ctaDark: {
    backgroundColor: tokens.colors.brownDark,
  },
  ctaText: {
    color: tokens.colors.surface,
    fontSize: 15,
    fontWeight: '800',
  },
  error: {
    color: tokens.colors.orangeDark,
    fontSize: 13,
    fontWeight: '700',
  },
  field: {
    backgroundColor: tokens.colors.surfaceWarm,
    borderColor: tokens.colors.border,
    borderRadius: tokens.layout.inputRadius,
    borderWidth: 1,
    color: tokens.colors.text,
    fontSize: 15,
    minHeight: 52,
    paddingHorizontal: 16,
  },
  h1: {
    color: tokens.colors.text,
    fontSize: tokens.typography.h1Size,
    fontWeight: tokens.typography.h1Weight,
    lineHeight: 36,
  },
  h2: {
    color: tokens.colors.text,
    fontSize: 21,
    fontWeight: '800',
    lineHeight: 27,
  },
  label: {
    color: tokens.colors.brown,
    fontSize: tokens.typography.labelSize,
    fontWeight: '800',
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
    gap: 10,
  },
  safe: {
    backgroundColor: tokens.colors.background,
    flex: 1,
  },
  selectedCard: {
    backgroundColor: tokens.colors.peachTint,
    borderColor: tokens.colors.orange,
  },
  stack: {
    gap: 12,
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    height: tokens.layout.topBarHeight,
    justifyContent: 'space-between',
    paddingHorizontal: tokens.layout.screenPadding,
  },
  topBarTitle: {
    color: tokens.colors.brownDark,
    fontSize: 16,
    fontWeight: '800',
  },
  warmPanel: {
    backgroundColor: tokens.colors.brown,
    borderRadius: tokens.layout.cardRadius,
    padding: 18,
  },
  warmPanelText: {
    color: tokens.colors.surfaceWarm,
    fontSize: 13,
    lineHeight: 19,
  },
  warmPanelTitle: {
    color: tokens.colors.surface,
    fontSize: 18,
    fontWeight: '800',
  },
});

export { tokens as bobCartTokens };
