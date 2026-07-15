/**
 * Tabbed style picker (Hair / Outfit / Shoes / Extras).
 *
 * Options are filtered to the active era (Extras are era-agnostic). Thumbnails
 * are placeholder swatches for now — they'll become real art previews once
 * assets land.
 */

import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ACCESSORIES, hairsForEra, outfitsForEra, shoesForEra } from '../data/content';
import type { TabKey } from '../data/types';
import { colors, fonts, radii, softShadowSm, spacing } from '../theme/theme';

const TABS: { key: TabKey; label: string; icon: string }[] = [
  { key: 'hair', label: 'Hair', icon: '💇🏾‍♀️' },
  { key: 'outfit', label: 'Outfit', icon: '👗' },
  { key: 'shoes', label: 'Shoes', icon: '👟' },
  { key: 'extras', label: 'Extras', icon: '🎀' },
];

type Option = { id: string; label: string };

function optionsFor(tab: TabKey, eraId: string): Option[] {
  switch (tab) {
    case 'hair':
      return hairsForEra(eraId);
    case 'outfit':
      return outfitsForEra(eraId);
    case 'shoes':
      return shoesForEra(eraId);
    case 'extras':
      return ACCESSORIES;
  }
}

export function StylePicker({
  activeTab,
  eraId,
  selectedId,
  onTabChange,
  onSelect,
}: {
  activeTab: TabKey;
  eraId: string;
  selectedId: string;
  onTabChange: (tab: TabKey) => void;
  onSelect: (tab: TabKey, id: string) => void;
}) {
  const options = optionsFor(activeTab, eraId);

  return (
    <View>
      {/* Tab bar */}
      <View style={styles.tabBar}>
        {TABS.map((t) => {
          const active = t.key === activeTab;
          return (
            <Pressable
              key={t.key}
              onPress={() => onTabChange(t.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              style={[styles.tab, active && styles.tabActive]}
            >
              <Text style={styles.tabIcon}>{t.icon}</Text>
              <Text style={[styles.tabLabel, active ? styles.tabLabelActive : styles.tabLabelIdle]}>{t.label}</Text>
            </Pressable>
          );
        })}
      </View>

      {/* Options */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.optionsRow}
      >
        {options.map((opt) => {
          const active = opt.id === selectedId;
          return (
            <Pressable
              key={opt.id}
              onPress={() => onSelect(activeTab, opt.id)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={styles.option}
            >
              <View style={[styles.thumb, softShadowSm, active && styles.thumbActive]}>
                <Text style={styles.thumbInitial}>{opt.label.charAt(0)}</Text>
              </View>
              <Text style={[styles.optionLabel, active && styles.optionLabelActive]} numberOfLines={2}>
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.paperAlt,
    borderRadius: radii.pill,
    padding: 4,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: radii.pill,
    gap: 4,
  },
  tabActive: { backgroundColor: colors.paper, ...softShadowSm },
  tabIcon: { fontSize: 14 },
  tabLabel: { fontFamily: fonts.bodyBold, fontSize: 13 },
  tabLabelActive: { color: colors.berry },
  tabLabelIdle: { color: colors.inkSoft },

  optionsRow: { paddingHorizontal: spacing.lg, gap: spacing.md, paddingVertical: spacing.xs },
  option: { width: 76, alignItems: 'center' },
  thumb: {
    width: 68,
    height: 68,
    borderRadius: radii.md,
    backgroundColor: colors.paper,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  thumbActive: { borderColor: colors.berry, backgroundColor: '#FCEBF1' },
  thumbInitial: { fontFamily: fonts.display, fontSize: 24, color: colors.inkSoft },
  optionLabel: { fontFamily: fonts.bodyMed, fontSize: 11, color: colors.inkSoft, textAlign: 'center', marginTop: 6 },
  optionLabelActive: { color: colors.ink, fontFamily: fonts.bodyBold },
});
