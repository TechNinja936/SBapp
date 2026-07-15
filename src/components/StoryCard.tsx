/**
 * "Story Behind the Style" card — a short, real historical fact for the currently
 * selected hairstyle (and outfit). Content comes straight from the researched
 * data; nothing is invented here.
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { getHair, getOutfit } from '../data/content';
import type { CharacterConfig } from '../data/types';
import { colors, fonts, radii, softShadow, spacing } from '../theme/theme';

export function StoryCard({ config }: { config: CharacterConfig }) {
  const hair = getHair(config.hairId);
  const outfit = getOutfit(config.outfitId);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.kicker}>✨ Story Behind the Style</Text>
      </View>

      {hair ? (
        <View style={styles.block}>
          <Text style={styles.styleName}>{hair.label}</Text>
          <Text style={styles.fact}>{hair.history}</Text>
        </View>
      ) : null}

      {outfit && outfit.history ? (
        <View style={[styles.block, styles.blockDivider]}>
          <Text style={styles.styleName}>{outfit.label}</Text>
          <Text style={styles.fact}>{outfit.history}</Text>
        </View>
      ) : null}
    </View>
  );
}

/** Compact single-line "Did You Know?" caption, updated on era/style change. */
export function DidYouKnow({ config }: { config: CharacterConfig }) {
  const hair = getHair(config.hairId);
  if (!hair) return null;
  return (
    <View style={styles.dyk}>
      <Text style={styles.dykLabel}>Did You Know?</Text>
      <Text style={styles.dykText} numberOfLines={2}>
        {hair.history}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.paper,
    borderRadius: radii.lg,
    padding: spacing.lg,
    ...softShadow,
  },
  header: { marginBottom: spacing.sm },
  kicker: { fontFamily: fonts.display, fontSize: 16, color: colors.berry },
  block: { gap: 4 },
  blockDivider: { marginTop: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.hairline },
  styleName: { fontFamily: fonts.heading, fontSize: 15, color: colors.ink },
  fact: { fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: colors.inkSoft },

  dyk: {
    backgroundColor: 'rgba(226,166,58,0.15)',
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  dykLabel: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.gold, marginBottom: 2 },
  dykText: { fontFamily: fonts.body, fontSize: 13, lineHeight: 18, color: colors.inkSoft },
});
