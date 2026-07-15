/**
 * CharacterStage — the layered doll.
 *
 * IMPORTANT: these are PLACEHOLDER shapes (Views), standing in for the custom
 * AI-generated art that will be delivered later. They exist to validate three
 * things before real assets arrive:
 *   1. the layer/z-order:  back-hair → skin → bottom → top → shoes → front-hair → accessories
 *   2. the swatch-based recolor flow (tap a swatch, tap a region, region recolors)
 *   3. screen layout and interaction
 *
 * When real art lands, each <Part> region becomes a masked PNG layer (likely
 * tinted with a multiply blend) — the region keys and the config shape stay the
 * same, so the rest of the app should not need to change. See README →
 * "Asset pipeline (open decision)".
 */

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getHair, getOutfit } from '../data/content';
import type { CharacterConfig, RegionKey } from '../data/types';
import { colors, fonts, radii } from '../theme/theme';

type HairSilhouette = 'big' | 'long' | 'updo' | 'wrap' | 'medium';

function hairSilhouette(hairId: string): HairSilhouette {
  if (['afro', 'highpuff', 'twistout', 'jheri', 'bantu'].includes(hairId)) return 'big';
  if (['boxbraids', 'locs', 'cornrows', 'sleekstraight'].includes(hairId)) return 'long';
  if (['slickbun', 'sleekpony', 'twinpuffs'].includes(hairId)) return 'updo';
  if (hairId === 'wrapped') return 'wrap';
  return 'medium';
}

function isDress(outfitId: string): boolean {
  return ['sundaydress', 'poodleskirt', 'modshift', 'puffdress'].includes(outfitId);
}

export function CharacterStage({
  config,
  size = 300,
  onRegionPress,
  showPlaceholderNote = false,
}: {
  config: CharacterConfig;
  size?: number;
  /** When provided, regions become tappable (paint mode). Omit for static thumbnails. */
  onRegionPress?: (region: RegionKey) => void;
  showPlaceholderNote?: boolean;
}) {
  const W = size;
  const H = size * 1.3;
  const cx = W / 2;
  const c = config.colors;
  const hair = hairSilhouette(config.hairId);
  const dress = isDress(config.outfitId);
  const interactive = !!onRegionPress;

  // Shared geometry
  const headD = 0.34 * W;
  const headTop = 0.11 * H;
  const headLeft = cx - headD / 2;

  const torsoW = 0.44 * W;
  const torsoTop = headTop + headD + 0.03 * H;
  const torsoH = 0.2 * H;
  const torsoLeft = cx - torsoW / 2;

  const bottomTop = torsoTop + torsoH - 0.015 * H;

  const Part = ({
    region,
    style,
    children,
    color,
    decorative,
  }: {
    region?: RegionKey;
    style: any;
    children?: React.ReactNode;
    color?: string;
    decorative?: boolean; // never intercepts touches
  }) => {
    const base = [style, color ? { backgroundColor: color } : null];
    if (interactive && region && !decorative) {
      return (
        <Pressable
          onPress={() => onRegionPress!(region)}
          accessibilityRole="button"
          accessibilityLabel={`Color ${region}`}
          style={base}
          hitSlop={2}
        >
          {children}
        </Pressable>
      );
    }
    return (
      <View pointerEvents={decorative ? 'none' : 'auto'} style={base}>
        {children}
      </View>
    );
  };

  // ----- back hair (behind everything) -----
  const backHair = () => {
    if (hair === 'wrap') return null; // head wrap sits on the front layer
    let bw = 0.5 * W;
    let bh = 0.42 * H;
    let top = headTop - 0.04 * H;
    if (hair === 'big') {
      bw = 0.62 * W;
      bh = 0.5 * H;
      top = headTop - 0.06 * H;
    } else if (hair === 'long') {
      bw = 0.5 * W;
      bh = 0.66 * H;
    } else if (hair === 'updo') {
      bw = 0.4 * W;
      bh = 0.3 * H;
      top = headTop - 0.02 * H;
    }
    return (
      <Part
        region="hair"
        color={c.hair}
        style={{
          position: 'absolute',
          width: bw,
          height: bh,
          left: cx - bw / 2,
          top,
          borderRadius: bw / 2,
        }}
      />
    );
  };

  // ----- front hair / bangs / updo accents (above skin) -----
  const frontHair = () => {
    const parts: React.ReactNode[] = [];
    if (hair === 'wrap') {
      // head wrap covering the crown
      parts.push(
        <Part
          key="wrap"
          region="hair"
          color={c.hair}
          style={{
            position: 'absolute',
            width: headD + 8,
            height: 0.15 * H,
            left: headLeft - 4,
            top: headTop - 0.02 * H,
            borderTopLeftRadius: headD,
            borderTopRightRadius: headD,
            borderBottomLeftRadius: 12,
            borderBottomRightRadius: 12,
          }}
        />
      );
    } else {
      // simple bangs arc across the forehead
      parts.push(
        <Part
          key="bangs"
          region="hair"
          color={c.hair}
          style={{
            position: 'absolute',
            width: headD,
            height: 0.1 * H,
            left: headLeft,
            top: headTop - 0.01 * H,
            borderTopLeftRadius: headD,
            borderTopRightRadius: headD,
            borderBottomLeftRadius: headD * 0.6,
            borderBottomRightRadius: headD * 0.6,
          }}
        />
      );
    }
    if (hair === 'updo') {
      // two puffs / bun on top
      const pd = 0.16 * W;
      parts.push(
        <Part
          key="puffL"
          region="hair"
          color={c.hair}
          style={{ position: 'absolute', width: pd, height: pd, left: cx - pd - 6, top: headTop - pd * 0.7, borderRadius: pd }}
        />,
        <Part
          key="puffR"
          region="hair"
          color={c.hair}
          style={{ position: 'absolute', width: pd, height: pd, left: cx + 6, top: headTop - pd * 0.7, borderRadius: pd }}
        />
      );
    }
    return parts;
  };

  // ----- accessories -----
  const accessory = () => {
    const id = config.extraId;
    if (id === 'bow') {
      const bw = 0.2 * W;
      return (
        <Part
          region="bow"
          color={c.bow}
          style={{ position: 'absolute', width: bw, height: bw * 0.6, left: cx - bw / 2, top: headTop - 0.05 * H, borderRadius: 8 }}
        />
      );
    }
    if (id === 'headband') {
      return (
        <Part
          region="bow"
          color={c.bow}
          decorative={false}
          style={{ position: 'absolute', width: headD + 6, height: 0.03 * H, left: headLeft - 3, top: headTop + 0.02 * H, borderRadius: 8 }}
        />
      );
    }
    if (id === 'glasses') {
      const gy = headTop + headD * 0.42;
      const gd = headD * 0.3;
      return (
        <>
          <View pointerEvents="none" style={{ position: 'absolute', width: gd, height: gd, left: cx - gd - 4, top: gy, borderRadius: gd, borderWidth: 3, borderColor: colors.ink }} />
          <View pointerEvents="none" style={{ position: 'absolute', width: gd, height: gd, left: cx + 4, top: gy, borderRadius: gd, borderWidth: 3, borderColor: colors.ink }} />
        </>
      );
    }
    if (id === 'earrings') {
      const ed = 0.05 * W;
      const ey = headTop + headD * 0.62;
      return (
        <>
          <View pointerEvents="none" style={{ position: 'absolute', width: ed, height: ed, left: headLeft - ed / 2, top: ey, borderRadius: ed, backgroundColor: c.bow }} />
          <View pointerEvents="none" style={{ position: 'absolute', width: ed, height: ed, left: headLeft + headD - ed / 2, top: ey, borderRadius: ed, backgroundColor: c.bow }} />
        </>
      );
    }
    return null;
  };

  return (
    <View style={[styles.stage, { width: W, height: H }]}>
      {/* 1. back hair */}
      {backHair()}

      {/* 2. body / skin: head, neck, arms, legs */}
      <Part region="skin" color={c.skin} style={{ position: 'absolute', width: headD, height: headD, left: headLeft, top: headTop, borderRadius: headD }} />
      <Part region="skin" color={c.skin} decorative style={{ position: 'absolute', width: 0.12 * W, height: 0.06 * H, left: cx - 0.06 * W, top: headTop + headD - 6, borderRadius: 8 }} />
      {/* arms */}
      <Part region="skin" color={c.skin} decorative style={{ position: 'absolute', width: 0.09 * W, height: 0.19 * H, left: torsoLeft - 0.06 * W, top: torsoTop + 0.01 * H, borderRadius: 20 }} />
      <Part region="skin" color={c.skin} decorative style={{ position: 'absolute', width: 0.09 * W, height: 0.19 * H, left: torsoLeft + torsoW - 0.03 * W, top: torsoTop + 0.01 * H, borderRadius: 20 }} />
      {/* legs (skin) */}
      <Part region="skin" color={c.skin} decorative style={{ position: 'absolute', width: 0.11 * W, height: 0.2 * H, left: cx - 0.12 * W, top: bottomTop + 0.16 * H, borderRadius: 16 }} />
      <Part region="skin" color={c.skin} decorative style={{ position: 'absolute', width: 0.11 * W, height: 0.2 * H, left: cx + 0.01 * W, top: bottomTop + 0.16 * H, borderRadius: 16 }} />

      {/* 3. outfit bottom */}
      {dress ? (
        <Part
          region="bottom"
          color={c.bottom}
          style={{ position: 'absolute', width: 0.62 * W, height: 0.24 * H, left: cx - 0.31 * W, top: bottomTop, borderTopLeftRadius: 20, borderTopRightRadius: 20, borderBottomLeftRadius: 40, borderBottomRightRadius: 40 }}
        />
      ) : (
        <>
          <Part region="bottom" color={c.bottom} style={{ position: 'absolute', width: 0.16 * W, height: 0.26 * H, left: cx - 0.17 * W, top: bottomTop, borderRadius: 16 }} />
          <Part region="bottom" color={c.bottom} style={{ position: 'absolute', width: 0.16 * W, height: 0.26 * H, left: cx + 0.01 * W, top: bottomTop, borderRadius: 16 }} />
        </>
      )}

      {/* 4. outfit top */}
      <Part region="top" color={c.top} style={{ position: 'absolute', width: torsoW, height: torsoH, left: torsoLeft, top: torsoTop, borderRadius: 22 }} />

      {/* 5. shoes */}
      <Part region="shoes" color={c.shoes} style={{ position: 'absolute', width: 0.14 * W, height: 0.06 * H, left: cx - 0.14 * W, top: bottomTop + 0.35 * H, borderRadius: 12 }} />
      <Part region="shoes" color={c.shoes} style={{ position: 'absolute', width: 0.14 * W, height: 0.06 * H, left: cx, top: bottomTop + 0.35 * H, borderRadius: 12 }} />

      {/* 6. front hair / bangs */}
      {frontHair()}

      {/* 7. accessories */}
      {accessory()}

      {showPlaceholderNote ? (
        <View pointerEvents="none" style={styles.note}>
          <Text style={styles.noteText}>✨ sample art</Text>
        </View>
      ) : null}
    </View>
  );
}

/** Tiny read-only summary of the current selections, for context near the stage. */
export function StageCaption({ config }: { config: CharacterConfig }) {
  const hair = getHair(config.hairId)?.label ?? '';
  const outfit = getOutfit(config.outfitId)?.label ?? '';
  return (
    <Text style={styles.caption} numberOfLines={1}>
      {hair} · {outfit}
    </Text>
  );
}

const styles = StyleSheet.create({
  stage: {
    alignSelf: 'center',
    backgroundColor: colors.paper,
    borderRadius: radii.xl,
    overflow: 'hidden',
  },
  note: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    backgroundColor: 'rgba(58,42,34,0.08)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.pill,
  },
  noteText: { fontFamily: fonts.bodyMed, fontSize: 10, color: colors.inkSoft },
  caption: { fontFamily: fonts.bodyMed, fontSize: 13, color: colors.inkSoft, textAlign: 'center' },
});
