/**
 * My Looks — gallery grid of saved looks (local storage only). Tap to view
 * full-size, with an option to delete. Looks re-render from their saved config,
 * so they stay crisp and need no image files.
 */

import React, { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CharacterStage } from '../components/CharacterStage';
import { Button } from '../components/ui';
import { getEra, getHair } from '../data/content';
import type { SavedLook } from '../data/types';
import type { ScreenProps } from '../navigation/types';
import { useStudioStore } from '../store/useStudioStore';
import { colors, fonts, radii, softShadow, softShadowSm, spacing } from '../theme/theme';

export function MyLooksScreen({ navigation }: ScreenProps<'MyLooks'>) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const savedLooks = useStudioStore((s) => s.savedLooks);
  const deleteLook = useStudioStore((s) => s.deleteLook);
  const [active, setActive] = useState<SavedLook | null>(null);

  const gap = spacing.md;
  const cols = 2;
  const cardW = (width - spacing.lg * 2 - gap * (cols - 1)) / cols;
  const thumbSize = cardW - spacing.md * 2;

  function confirmDelete(look: SavedLook) {
    Alert.alert('Delete this look?', 'This removes it from My Looks. This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteLook(look.id);
          setActive(null);
        },
      },
    ]);
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.md, paddingBottom: insets.bottom + spacing.xxl }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" hitSlop={12}>
            <Text style={styles.back}>‹ Back</Text>
          </Pressable>
          <Text style={styles.title}>My Looks</Text>
          <View style={{ width: 54 }} />
        </View>

        {savedLooks.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>👗✨</Text>
            <Text style={styles.emptyTitle}>No saved looks yet</Text>
            <Text style={styles.emptyText}>Style a character and tap "Save Look" to start your collection.</Text>
            <Button label="Back to the Studio" variant="primary" onPress={() => navigation.goBack()} style={{ marginTop: spacing.lg }} />
          </View>
        ) : (
          <View style={[styles.grid, { gap }]}>
            {savedLooks.map((look) => (
              <Pressable key={look.id} onPress={() => setActive(look)} style={[styles.card, { width: cardW }]}>
                <CharacterStage config={look.config} size={thumbSize} />
                <Text style={styles.cardLabel} numberOfLines={1}>
                  {getEra(look.config.eraId)?.label ?? ''}
                </Text>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Full-size viewer */}
      <Modal visible={!!active} transparent animationType="fade" onRequestClose={() => setActive(null)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            {active ? (
              <>
                <CharacterStage config={active.config} size={Math.min(width - 96, 300)} />
                <Text style={styles.modalTitle}>
                  {getEra(active.config.eraId)?.label} · {getHair(active.config.hairId)?.label}
                </Text>
                <View style={styles.modalActions}>
                  <Button label="Delete" icon="🗑️" variant="ghost" onPress={() => confirmDelete(active)} style={{ flex: 1 }} />
                  <Button label="Done" variant="primary" onPress={() => setActive(null)} style={{ flex: 1 }} />
                </View>
              </>
            ) : null}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: spacing.lg, gap: spacing.lg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.berry, width: 54 },
  title: { fontFamily: fonts.display, fontSize: 22, color: colors.ink },

  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  card: { backgroundColor: colors.paper, borderRadius: radii.lg, padding: spacing.md, alignItems: 'center', ...softShadow },
  cardLabel: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.inkSoft, marginTop: spacing.sm },

  empty: { alignItems: 'center', paddingVertical: spacing.xxl * 1.5, paddingHorizontal: spacing.lg },
  emptyEmoji: { fontSize: 44, marginBottom: spacing.md },
  emptyTitle: { fontFamily: fonts.display, fontSize: 20, color: colors.ink, marginBottom: spacing.xs },
  emptyText: { fontFamily: fonts.body, fontSize: 14, color: colors.inkMuted, textAlign: 'center', lineHeight: 20 },

  modalBackdrop: { flex: 1, backgroundColor: 'rgba(58,42,34,0.55)', alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  modalCard: { backgroundColor: colors.paper, borderRadius: radii.xl, padding: spacing.lg, alignItems: 'center', width: '100%', maxWidth: 380, ...softShadow },
  modalTitle: { fontFamily: fonts.display, fontSize: 18, color: colors.ink, marginTop: spacing.md, textAlign: 'center' },
  modalActions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg, width: '100%' },
});
