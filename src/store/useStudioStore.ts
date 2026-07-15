/**
 * App state for Gabby's Style Studio.
 *
 * Zustand keeps this deliberately small and local — no backend, no accounts, no
 * data collection (see Compliance in the README). Saved looks and the current
 * work-in-progress are persisted on-device with AsyncStorage.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  DEFAULT_COLORS,
  ERAS,
  PALETTE,
  SKIN_TONES,
  defaultConfigForEra,
  hairsForEra,
  outfitsForEra,
  shoesForEra,
} from '../data/content';
import { ACCESSORIES } from '../data/content';
import type {
  CharacterConfig,
  RegionKey,
  SavedLook,
  TabKey,
} from '../data/types';

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

type StudioState = {
  config: CharacterConfig;
  activeTab: TabKey;
  activeColor: string;
  savedLooks: SavedLook[];

  // navigation-ish UI state (kept in store so any screen can read it)
  setActiveTab: (tab: TabKey) => void;
  setActiveColor: (color: string) => void;

  // styling
  setEra: (eraId: string) => void;
  selectStyle: (tab: TabKey, id: string) => void;
  paintRegion: (region: RegionKey) => void; // paints with activeColor
  setRegionColor: (region: RegionKey, color: string) => void;

  // whole-look actions
  surpriseMe: () => void;
  reset: () => void;

  // gallery
  saveLook: () => SavedLook;
  deleteLook: (id: string) => void;
};

const initialConfig = defaultConfigForEra(ERAS[0].id);

export const useStudioStore = create<StudioState>()(
  persist(
    (set, get) => ({
      config: initialConfig,
      activeTab: 'hair',
      activeColor: PALETTE[0],
      savedLooks: [],

      setActiveTab: (activeTab) => set({ activeTab }),
      setActiveColor: (activeColor) => set({ activeColor }),

      setEra: (eraId) => {
        const { config } = get();
        if (config.eraId === eraId) return;
        // Preserve the child's chosen colors; swap style selections to this era's
        // first authentic options.
        const hair = hairsForEra(eraId)[0];
        const outfit = outfitsForEra(eraId)[0];
        const shoe = shoesForEra(eraId)[0];
        set({
          config: {
            ...config,
            eraId,
            hairId: hair?.id ?? config.hairId,
            outfitId: outfit?.id ?? config.outfitId,
            shoesId: shoe?.id ?? config.shoesId,
          },
        });
      },

      selectStyle: (tab, id) => {
        const { config } = get();
        const next = { ...config };
        if (tab === 'hair') next.hairId = id;
        else if (tab === 'outfit') next.outfitId = id;
        else if (tab === 'shoes') next.shoesId = id;
        else if (tab === 'extras') next.extraId = id;
        set({ config: next });
      },

      paintRegion: (region) => {
        const { config, activeColor } = get();
        set({ config: { ...config, colors: { ...config.colors, [region]: activeColor } } });
      },

      setRegionColor: (region, color) => {
        const { config } = get();
        set({ config: { ...config, colors: { ...config.colors, [region]: color } } });
      },

      surpriseMe: () => {
        const era = pick(ERAS);
        const hair = pick(hairsForEra(era.id));
        const outfit = pick(outfitsForEra(era.id));
        const shoe = pick(shoesForEra(era.id));
        const extra = pick(ACCESSORIES);
        set({
          config: {
            eraId: era.id,
            hairId: hair.id,
            outfitId: outfit.id,
            shoesId: shoe.id,
            extraId: extra.id,
            colors: {
              hair: pick(PALETTE),
              skin: pick(SKIN_TONES),
              top: pick(PALETTE),
              bottom: pick(PALETTE),
              shoes: pick(PALETTE),
              bow: pick(PALETTE),
            },
          },
        });
      },

      reset: () => set({ config: defaultConfigForEra(ERAS[0].id, DEFAULT_COLORS) }),

      saveLook: () => {
        const { config, savedLooks } = get();
        const look: SavedLook = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          createdAt: Date.now(),
          // deep-ish clone so later edits don't mutate the saved snapshot
          config: { ...config, colors: { ...config.colors } },
        };
        set({ savedLooks: [look, ...savedLooks] });
        return look;
      },

      deleteLook: (id) =>
        set({ savedLooks: get().savedLooks.filter((l) => l.id !== id) }),
    }),
    {
      name: 'gss-studio-v1',
      storage: createJSONStorage(() => AsyncStorage),
      // Persist the child's work + gallery, not transient UI selections.
      partialize: (s) => ({
        config: s.config,
        savedLooks: s.savedLooks,
        activeColor: s.activeColor,
      }),
    }
  )
);
