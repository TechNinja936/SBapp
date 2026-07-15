# Asset & Coloring Pipeline — open questions

The character art is being custom-generated in an AI image tool, **not** built as
code. The scaffold deliberately stops short of the real rendering/recoloring
pipeline and uses placeholder shapes (see `src/components/CharacterStage.tsx`)
so that layer order, screen flow, and the swatch-based recolor interaction can be
validated before real assets exist.

**Before the placeholder shapes are replaced with real art, please confirm the
following.** These answers drive real implementation decisions.

## 1. Art style — flat vs. shaded

Are the assets **flat-color, simple shapes** (good for single-tint recoloring),
or do they have **shading/gradients** (need multiply-blend tinting to preserve
depth)?

## 2. Layering & registration

Are assets delivered as **separate transparent PNG layers per swappable part**
(back-hair / body-skin / outfit-bottom / outfit-top / shoes / front-hair /
accessories), all sharing the **same base body pose and pixel dimensions** so
they stack in register?

The current layer order the app expects (back → front):

```
back-hair → body/skin → outfit-bottom → outfit-top → shoes → front-hair/bangs → accessories
```

## 3. Coloring behavior

Does "coloring" need to be **freeform** (any color, anywhere) or **swatch-based**
(tap a color, tap a region, whole region changes)? The prototype — and this
scaffold — assume **swatch-based**. Please confirm that's still the plan.

## Open technical decision — `@shopify/react-native-skia`

The recommended default (if the above is "shaded PNG layers, swatch-based") is:

> swatch-based recoloring using **react-native-skia's `BlendMode.Multiply`** on
> masked PNG layers — preserves linework and shading while letting the color
> underneath change. Requires each swappable region to be its own
> transparent-background asset, roughly matte/desaturated so the tint reads true.

`react-native-skia` is **not yet installed** — it's the one open technical
decision and should be confirmed with the developer before committing to it.
Alternatives if we want to avoid the extra native dependency:

- **`tintColor` on `<Image>`** — simplest, but a single flat tint; loses shading
  nuance unless art is authored for it.
- **Skia multiply-blend** — best fidelity for shaded art; adds a native dep.

Once these are settled, the plan (per the spec's build order) is to wire up the
pipeline on **one era's assets first**, validate, then scale to all six.

---

### What stays stable regardless of the answers

The rest of the app is built against a stable contract, so swapping in real art
should be largely contained to `CharacterStage.tsx`:

- `CharacterConfig` (era + selections + a color per `RegionKey`)
- `RegionKey` = `'hair' | 'skin' | 'top' | 'bottom' | 'shoes' | 'bow'`
- The store actions (`selectStyle`, `paintRegion`, `surpriseMe`, `saveLook`, …)
