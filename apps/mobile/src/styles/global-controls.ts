import { StyleSheet } from 'react-native';

import { bobCartTokens as tokens } from './tokens';

const { colors, radius, layout, type, shadow } = tokens;

export const controlStyles = StyleSheet.create({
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
});
