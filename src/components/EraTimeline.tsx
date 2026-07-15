/** Horizontally scrollable strip of 6 era chips. */

import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { ERAS } from '../data/content';
import { colors, fonts, radii, softShadowSm, spacing } from '../theme/theme';

export function EraTimeline({
  activeEra,
  onSelect,
}: {
  activeEra: string;
  onSelect: (eraId: string) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {ERAS.map((era) => {
        const active = era.id === activeEra;
        return (
          <Pressable
            key={era.id}
            onPress={() => onSelect(era.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[styles.chip, softShadowSm, active ? styles.chipActive : styles.chipIdle]}
          >
            <Text style={[styles.label, active ? styles.labelActive : styles.labelIdle]}>{era.label}</Text>
            <Text style={[styles.years, active ? styles.yearsActive : styles.yearsIdle]}>{era.years}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.lg,
    minWidth: 116,
    alignItems: 'center',
  },
  chipActive: { backgroundColor: colors.berry },
  chipIdle: { backgroundColor: colors.paper },
  label: { fontFamily: fonts.display, fontSize: 15 },
  labelActive: { color: colors.white },
  labelIdle: { color: colors.ink },
  years: { fontFamily: fonts.bodyMed, fontSize: 11, marginTop: 2 },
  yearsActive: { color: 'rgba(255,255,255,0.85)' },
  yearsIdle: { color: colors.inkMuted },
});
