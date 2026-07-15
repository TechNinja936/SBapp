/**
 * Coloring palette. Two swatch rows:
 *   1. general colors  (hair / clothes / shoes / bow)
 *   2. inclusive skin tones — its own dedicated row (8 tones, deep → light)
 *
 * Flow: tap a swatch to make it active, then tap a region on the character to
 * recolor it. The active swatch also shows which region the child last painted.
 */

import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Pressable } from 'react-native';

import { PALETTE, SKIN_TONES } from '../data/content';
import { colors, fonts, radii, softShadowSm, spacing } from '../theme/theme';

function Swatch({
  color,
  active,
  onPress,
}: {
  color: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Color ${color}`}>
      <View style={[styles.swatchOuter, active && styles.swatchActive]}>
        <View style={[styles.swatch, { backgroundColor: color }]} />
      </View>
    </Pressable>
  );
}

export function ColorPalette({
  activeColor,
  onPick,
}: {
  activeColor: string;
  onPick: (color: string) => void;
}) {
  return (
    <View style={styles.wrap}>
      <View style={styles.hintRow}>
        <Text style={styles.hint}>Tap a color, then tap the doll to paint it</Text>
        <View style={[styles.currentDot, { backgroundColor: activeColor }]} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {PALETTE.map((c) => (
          <Swatch key={c} color={c} active={c === activeColor} onPress={() => onPick(c)} />
        ))}
      </ScrollView>

      <Text style={styles.rowLabel}>Skin tones</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {SKIN_TONES.map((c) => (
          <Swatch key={c} color={c} active={c === activeColor} onPress={() => onPick(c)} />
        ))}
      </ScrollView>
    </View>
  );
}

const SW = 34;

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  hintRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  hint: { fontFamily: fonts.bodyMed, fontSize: 12, color: colors.inkMuted },
  currentDot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: colors.white, ...softShadowSm },
  row: { gap: spacing.sm, paddingHorizontal: spacing.xs, paddingVertical: spacing.xs },
  rowLabel: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.inkSoft, marginTop: spacing.xs },
  swatchOuter: {
    width: SW + 8,
    height: SW + 8,
    borderRadius: (SW + 8) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  swatchActive: { borderColor: colors.ink },
  swatch: { width: SW, height: SW, borderRadius: SW / 2, ...softShadowSm },
});
