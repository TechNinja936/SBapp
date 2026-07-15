/** Small shared UI primitives: buttons, cards, titles. */

import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';

import { colors, fonts, radii, softShadow, softShadowSm, spacing } from '../theme/theme';

type ButtonVariant = 'primary' | 'gold' | 'emerald' | 'ghost';
type ButtonSize = 'md' | 'lg';

const VARIANT_BG: Record<ButtonVariant, string> = {
  primary: colors.berry,
  gold: colors.gold,
  emerald: colors.emerald,
  ghost: colors.paper,
};

const VARIANT_FG: Record<ButtonVariant, string> = {
  primary: colors.white,
  gold: colors.ink,
  emerald: colors.white,
  ghost: colors.ink,
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  style,
  disabled,
}: {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.btn,
        size === 'lg' ? styles.btnLg : styles.btnMd,
        { backgroundColor: VARIANT_BG[variant] },
        variant === 'ghost' && styles.btnGhostBorder,
        softShadowSm,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon ? <Text style={[styles.btnIcon, { color: VARIANT_FG[variant] }]}>{icon}</Text> : null}
      <Text style={[styles.btnLabel, size === 'lg' && styles.btnLabelLg, { color: VARIANT_FG[variant] }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.card, softShadow, style]}>{children}</View>;
}

export function SectionTitle({ children, style }: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.sectionTitle, style]}>{children}</Text>;
}

export function ScreenTitle({ children }: { children: React.ReactNode }) {
  return <Text style={styles.screenTitle}>{children}</Text>;
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
  },
  btnMd: { paddingVertical: 12, paddingHorizontal: 18, minHeight: 46 },
  btnLg: { paddingVertical: 16, paddingHorizontal: 24, minHeight: 58 },
  btnGhostBorder: { borderWidth: 2, borderColor: colors.hairline },
  btnIcon: { fontSize: 18, marginRight: 8 },
  btnLabel: { fontFamily: fonts.bodyBold, fontSize: 15 },
  btnLabelLg: { fontSize: 18, fontFamily: fonts.display },
  pressed: { transform: [{ scale: 0.97 }], opacity: 0.92 },
  disabled: { opacity: 0.5 },

  card: {
    backgroundColor: colors.paper,
    borderRadius: radii.lg,
    padding: spacing.lg,
  },

  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.ink,
  },
  screenTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.ink,
  },
});
