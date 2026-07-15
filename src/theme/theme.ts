/**
 * Gabby's Style Studio — design tokens.
 *
 * Direction: premium-but-kid-friendly. Warm cream/paper background (never stark
 * white or dark), rich jewel-tone accents used deliberately, soft rounded shapes,
 * chunky tappable targets, gentle shadows instead of hard borders.
 */

export const colors = {
  // Backgrounds
  cream: '#FBF1E1', // warm paper background for the whole app
  paper: '#FFFCF6', // slightly lighter surface for cards/panels
  paperAlt: '#F6EAD6', // subtle inset / track color

  // Ink
  ink: '#3A2A22', // primary warm near-black text
  inkSoft: '#6E5A4E', // secondary text
  inkMuted: '#A38F80', // captions / hints

  // Jewel-tone accents (use deliberately)
  berry: '#BE3B67', // raspberry pink — primary action / active
  berryDeep: '#93254B',
  gold: '#E2A63A', // warm gold — highlights / secondary
  emerald: '#2E8B6B', // emerald — tertiary / success

  // Support
  sky: '#5AA9E0',
  plum: '#7E4B8E',

  // Utility
  white: '#FFFFFF',
  shadow: '#3A2A22',
  hairline: '#EADFCB',
  danger: '#C6462F',
};

export const radii = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 30,
  pill: 999,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

/**
 * Font families. Loaded at runtime via @expo-google-fonts (see App.tsx).
 * Fredoka = rounded friendly display for headers.
 * Nunito  = clean warm body font.
 */
export const fonts = {
  display: 'Fredoka_600SemiBold',
  displayMed: 'Fredoka_500Medium',
  heading: 'Nunito_800ExtraBold',
  bodyBold: 'Nunito_700Bold',
  body: 'Nunito_400Regular',
  bodyMed: 'Nunito_600SemiBold',
};

/** Soft, warm drop shadow used across cards and buttons. */
export const softShadow = {
  shadowColor: colors.shadow,
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.12,
  shadowRadius: 10,
  elevation: 3,
};

export const softShadowSm = {
  shadowColor: colors.shadow,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 5,
  elevation: 2,
};
