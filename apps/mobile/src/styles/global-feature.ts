import { StyleSheet } from 'react-native';

import { bobCartTokens as tokens } from './tokens';

const { colors, radius, type } = tokens;

export const featureStyles = StyleSheet.create({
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
