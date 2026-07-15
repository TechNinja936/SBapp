# Gabby's Style Studio

A native mobile app (iOS + Android) — a dress-up and coloring app celebrating
Black American girls' hairstyles and fashion across six eras of history, from the
1920s to today. Kids pick a decade, style a character's hair/outfit/shoes for
that era, color everything in, and learn a short, real history fact about each
style they choose.

Built with **React Native + Expo (managed workflow)**. No ads, no accounts, no
data collection in v1.

---

## Status

This is the **v1 scaffold** — the app runs end-to-end today with **placeholder
art** (simple colored shapes) standing in for the custom character art that will
be delivered later.

What works now:

- ✅ Expo app, navigation, and the three screens (Home, My Looks, About)
- ✅ Full data model + era-filtering logic (all 6 eras, 15 hairstyles, 12 outfits, 6 shoes)
- ✅ Layered character stage validating the layer/z-order
- ✅ Swatch-based recoloring (tap a color, tap a region) incl. an inclusive skin-tone row
- ✅ "Story Behind the Style" history card (real, researched facts — nothing invented)
- ✅ Surprise Me, Save Look (in-app gallery + optional export to the photo library), Reset
- ✅ My Looks gallery (local storage only)
- ✅ No-data-collection posture + a For Grown-Ups / privacy screen

What is intentionally **not** built yet: the real art/coloring pipeline. See
[`docs/ASSET_PIPELINE.md`](docs/ASSET_PIPELINE.md) — there are open questions for
the developer, and one open technical decision (react-native-skia) that should be
confirmed before it's committed to.

---

## Getting started

```bash
npm install
npx expo start
```

Then open in Expo Go (or a dev build) on iOS/Android, or press `w` for web.

> Saving a look to the device **photo library** and the recoloring capture use
> native modules; test those on a real device or simulator rather than web.

## Project structure

```
App.tsx                     # font loading + app shell
src/
  data/
    types.ts                # Era, StyleItem, CharacterConfig, SavedLook, …
    content.ts              # ERAS / HAIRSTYLES / OUTFITS / SHOES / SKIN_TONES + helpers
  store/
    useStudioStore.ts       # Zustand store (config, palette, saved looks) + AsyncStorage persistence
  theme/
    theme.ts                # colors, spacing, radii, fonts, shadows
  components/
    CharacterStage.tsx      # the layered doll (PLACEHOLDER art — see docs/ASSET_PIPELINE.md)
    EraTimeline.tsx         # horizontal era chips
    StylePicker.tsx         # Hair / Outfit / Shoes / Extras tabs
    ColorPalette.tsx        # general + skin-tone swatch rows
    StoryCard.tsx           # history card + "Did You Know?" caption
    ui.tsx                  # Button, Card, titles
  screens/
    HomeScreen.tsx          # main character stage
    MyLooksScreen.tsx       # saved-looks gallery
    AboutScreen.tsx         # For Grown-Ups / privacy
  navigation/
    RootNavigator.tsx
    types.ts
```

## Data model

The starter content in `src/data/content.ts` (eras, hairstyles, outfits, shoes,
skin tones) is taken **verbatim** from the researched project spec — it is the
source of truth and should not be regenerated or embellished. Shoe history facts
(blank in the spec) were filled with brief, accurate one-liners.

The character is described by a single serializable `CharacterConfig`
(era + style selections + a color per region). Saved looks store that config —
not a bitmap — so they re-render crisply at any size and survive app updates.

## Compliance (v1)

- Targets Apple's **Kids Category** and Google Play's **Designed for Families**.
- Collects **zero personal data**: no accounts, no ads, no fingerprinting
  analytics, nothing uploaded. This sidesteps COPPA verifiable-parental-consent
  requirements entirely.
- The For Grown-Ups screen states this plainly and holds a slot for the required
  privacy-policy link (`PRIVACY_POLICY_URL` in `src/screens/AboutScreen.tsx`).
- Adding cloud save / accounts later (Phase 2) **would** trigger COPPA — don't add
  them without a verifiable parental-consent flow first.

## Roadmap (Phase 2, data-model-ready)

- Cloud save / accounts (COPPA gating required)
- More accessories, styles, and eras (e.g. pre-1920s)
- Sharing a saved look as an image
- Expanded "learn more" history view per style
