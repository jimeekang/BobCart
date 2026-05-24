// Design tokens for the BobCart mobile app.
// Sourced 1:1 from the "BobCart Mobile App" design file (Plus Jakarta Sans,
// warm cocoa/orange palette). Keep this file as the single source of truth for
// color, type, radius, spacing, and shadow.

// Font family names follow the @expo-google-fonts/plus-jakarta-sans loader
// convention. Until the font package is loaded (see font handoff), React Native
// gracefully falls back to the system sans-serif and still honors fontWeight.
const sans = 'PlusJakartaSans';

export const bobCartTokens = {
  colors: {
    // Surfaces
    bg: '#FFFFFF',
    bgSoft: '#FAF7F1',
    card: '#FFFFFF',
    cardWarm: '#F7F3EB',
    chip: '#F2EDE3',
    // Ink / text
    ink: '#1F1410',
    cocoa: '#1F1410',
    inkMuted: '#6B5C53',
    inkFaint: '#A4948B',
    onDark: '#FFFFFF',
    onDarkMuted: 'rgba(255,255,255,0.65)',
    // Accent
    orange: '#F18A3C',
    orangeDeep: '#E07330',
    orangeSoft: '#FFEEDD',
    green: '#6F8C5C',
    greenSoft: '#EFF4E8',
    // Lines
    line: '#ECE5DA',
    lineStrong: '#DDD3C4',
  },
  radius: {
    xs: 6,
    sm: 9,
    md: 12,
    lg: 14,
    xl: 18,
    xxl: 22,
    block: 24,
    pill: 999,
  },
  space: {
    screenX: 24,
    gap: 12,
    cardPad: 18,
  },
  layout: {
    ctaHeight: 60,
    statusBarHeight: 54,
  },
  type: {
    family: sans,
    // weight -> resolved family (used once the font package is loaded)
    family500: `${sans}_500Medium`,
    family600: `${sans}_600SemiBold`,
    family700: `${sans}_700Bold`,
    family800: `${sans}_800ExtraBold`,
    hero: 32,
    h1: 36,
    h2: 28,
    h3: 18,
    title: 17,
    body: 15,
    label: 14,
    small: 13,
    micro: 12,
    tiny: 11,
    nano: 10,
    heroTracking: -1.2,
    h1Tracking: -1.4,
  },
  shadow: {
    // 0 1px 2px rgba(40,20,10,0.04), 0 6px 18px rgba(40,20,10,0.05)
    card: {
      shadowColor: '#281408',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.06,
      shadowRadius: 14,
      elevation: 3,
    },
    // dark CTA: 0 10px 24px rgba(31,20,16,0.18)
    cta: {
      shadowColor: '#1F1410',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.18,
      shadowRadius: 20,
      elevation: 8,
    },
  },
} as const;
