/**
 * Home / Character Stage — the main screen.
 *
 * Timeline → character → style tabs → color palette → history, plus the
 * Surprise / Save / Reset actions.
 */

import * as MediaLibrary from 'expo-media-library';
import React, { useRef, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CharacterStage, StageCaption } from '../components/CharacterStage';
import { ColorPalette } from '../components/ColorPalette';
import { EraTimeline } from '../components/EraTimeline';
import { StoryCard } from '../components/StoryCard';
import { StylePicker } from '../components/StylePicker';
import { Button } from '../components/ui';
import { getEra } from '../data/content';
import type { ScreenProps } from '../navigation/types';
import { useStudioStore } from '../store/useStudioStore';
import { colors, fonts, radii, softShadowSm, spacing } from '../theme/theme';

export function HomeScreen({ navigation }: ScreenProps<'Home'>) {
  const insets = useSafeAreaInsets();
  const stageRef = useRef<View>(null);
  const [saving, setSaving] = useState(false);

  const config = useStudioStore((s) => s.config);
  const activeTab = useStudioStore((s) => s.activeTab);
  const activeColor = useStudioStore((s) => s.activeColor);
  const setEra = useStudioStore((s) => s.setEra);
  const setActiveTab = useStudioStore((s) => s.setActiveTab);
  const setActiveColor = useStudioStore((s) => s.setActiveColor);
  const selectStyle = useStudioStore((s) => s.selectStyle);
  const paintRegion = useStudioStore((s) => s.paintRegion);
  const surpriseMe = useStudioStore((s) => s.surpriseMe);
  const reset = useStudioStore((s) => s.reset);
  const saveLook = useStudioStore((s) => s.saveLook);

  const era = getEra(config.eraId);
  const selectedIdForTab =
    activeTab === 'hair'
      ? config.hairId
      : activeTab === 'outfit'
      ? config.outfitId
      : activeTab === 'shoes'
      ? config.shoesId
      : config.extraId;

  async function handleSave() {
    if (saving) return;
    setSaving(true);
    // Always save the look to the in-app gallery (local, no data leaves the device).
    saveLook();
    try {
      // Also export a PNG to the device photo library, if the parent allows it.
      const uri = await captureRef(stageRef, { format: 'png', quality: 1 });
      const perm = await MediaLibrary.requestPermissionsAsync();
      if (perm.granted) {
        await MediaLibrary.saveToLibraryAsync(uri);
        Alert.alert('Saved! ✨', 'Your look was added to My Looks and your photo gallery.');
      } else {
        Alert.alert('Saved! ✨', 'Your look was added to My Looks. (Photo gallery access was not granted.)');
      }
    } catch (e) {
      // Saving to the gallery already succeeded; the photo export is best-effort.
      Alert.alert('Saved! ✨', 'Your look was added to My Looks.');
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    Alert.alert('Start over?', 'This clears the current look back to the default.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: reset },
    ]);
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.sm, paddingBottom: insets.bottom + spacing.xxl }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Gabby's Style Studio</Text>
          <Text style={styles.subtitle}>Style, color & learn across the decades</Text>
        </View>
        <View style={styles.headerBtns}>
          <HeaderPill icon="🖼️" label="My Looks" onPress={() => navigation.navigate('MyLooks')} />
        </View>
      </View>

      {/* Era timeline */}
      <SectionLabel>Pick an era</SectionLabel>
      <EraTimeline activeEra={config.eraId} onSelect={setEra} />
      {era ? <Text style={styles.eraCaption}>{era.label} · {era.years}</Text> : null}

      {/* Character stage */}
      <View ref={stageRef} collapsable={false} style={styles.stageWrap}>
        <CharacterStage config={config} size={280} onRegionPress={paintRegion} showPlaceholderNote />
      </View>
      <StageCaption config={config} />

      {/* Color palette */}
      <View style={styles.paletteWrap}>
        <ColorPalette activeColor={activeColor} onPick={setActiveColor} />
      </View>

      {/* Style picker */}
      <View style={styles.pickerWrap}>
        <StylePicker
          activeTab={activeTab}
          eraId={config.eraId}
          selectedId={selectedIdForTab}
          onTabChange={setActiveTab}
          onSelect={selectStyle}
        />
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <Button label="Surprise Me" icon="🎲" variant="gold" onPress={surpriseMe} style={styles.actionBtn} />
        <Button label={saving ? 'Saving…' : 'Save Look'} icon="💾" variant="emerald" onPress={handleSave} disabled={saving} style={styles.actionBtn} />
      </View>
      <Button label="Reset" icon="↺" variant="ghost" onPress={handleReset} style={styles.resetBtn} />

      {/* Story */}
      <View style={styles.storyWrap}>
        <StoryCard config={config} />
      </View>

      <Button label="About / For Grown-Ups" variant="ghost" onPress={() => navigation.navigate('About')} style={styles.aboutBtn} />
    </ScrollView>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <Text style={styles.sectionLabel}>{children}</Text>;
}

function HeaderPill({ icon, label, onPress }: { icon: string; label: string; onPress: () => void }) {
  return (
    <Button label={label} icon={icon} variant="ghost" onPress={onPress} />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: 0, gap: spacing.md },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  title: { fontFamily: fonts.display, fontSize: 24, color: colors.ink },
  subtitle: { fontFamily: fonts.bodyMed, fontSize: 13, color: colors.inkMuted, marginTop: 2 },
  headerBtns: { flexDirection: 'row', gap: spacing.sm },

  sectionLabel: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.inkSoft, paddingHorizontal: spacing.lg, textTransform: 'uppercase', letterSpacing: 0.5 },
  eraCaption: { fontFamily: fonts.bodyMed, fontSize: 13, color: colors.inkMuted, textAlign: 'center' },

  stageWrap: { alignItems: 'center', marginTop: spacing.xs },
  paletteWrap: { backgroundColor: colors.paper, marginHorizontal: spacing.lg, borderRadius: radii.lg, padding: spacing.md, ...softShadowSm },
  pickerWrap: { marginTop: spacing.xs },

  actions: { flexDirection: 'row', gap: spacing.md, paddingHorizontal: spacing.lg, marginTop: spacing.sm },
  actionBtn: { flex: 1 },
  resetBtn: { marginHorizontal: spacing.lg },

  storyWrap: { paddingHorizontal: spacing.lg, marginTop: spacing.xs },
  aboutBtn: { marginHorizontal: spacing.lg, marginTop: spacing.xs },
});
