/** Core content + app types for Gabby's Style Studio. */

export type Era = { id: string; years: string; label: string };

export type StyleItem = {
  id: string;
  era: string;
  label: string;
  history: string;
};

/** Extras / accessories. Not tied to an era; purely decorative. */
export type Accessory = {
  id: string;
  label: string;
  history: string;
};

/** Recolorable regions on the character. */
export type RegionKey = 'hair' | 'skin' | 'top' | 'bottom' | 'shoes' | 'bow';

/** Style-picker tabs. */
export type TabKey = 'hair' | 'outfit' | 'shoes' | 'extras';

export type CharacterColors = Record<RegionKey, string>;

/** A complete, serializable description of a styled character. */
export type CharacterConfig = {
  eraId: string;
  hairId: string;
  outfitId: string;
  shoesId: string;
  extraId: string; // accessory id, or 'none'
  colors: CharacterColors;
};

/**
 * A saved look. We store the full config (not a bitmap) so looks re-render
 * crisply at any size and survive app updates — the exported PNG is a separate,
 * optional save to the device photo library.
 */
export type SavedLook = {
  id: string;
  createdAt: number;
  config: CharacterConfig;
};
