import { StyleSheet } from 'react-native';

import { bobCartTokens as tokens } from './tokens';

const { colors, space, type } = tokens;

export const authStyles = StyleSheet.create({
  authScroll: {
    gap: 24,
    paddingBottom: 40,
    paddingHorizontal: space.screenX,
    paddingTop: 24,
  },
  authBowlWrap: {
    alignItems: 'center',
  },
  authHeroBlock: {
    gap: 14,
  },
  authHeroBody: {
    maxWidth: 300,
  },
  authPressed: {
    opacity: 0.85,
  },
  authMutedAction: {
    opacity: 0.55,
  },
  authTerms: {
    textAlign: 'center',
  },
  testBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.greenSoft,
    borderRadius: tokens.radius.xs,
    color: colors.green,
    fontFamily: type.family700,
    fontSize: type.nano,
    fontWeight: '700',
    overflow: 'hidden',
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
});
