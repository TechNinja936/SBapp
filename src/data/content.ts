/**
 * Starter content for Gabby's Style Studio.
 *
 * The ERAS / HAIRSTYLES / OUTFITS / SHOES / SKIN_TONES data below comes verbatim
 * from the project spec — it has been researched and written already. Do NOT
 * regenerate or embellish the history strings.
 *
 * Shoe history facts (blank in the spec) have been filled with brief, accurate
 * one-liners so shoes can carry history too.
 */

import type { Accessory, CharacterColors, CharacterConfig, Era, StyleItem } from './types';

export const ERAS: Era[] = [
  { id: 'era1', years: '1920s–1950s', label: 'Vintage Glam' },
  { id: 'era2', years: '1960s–1970s', label: 'Natural & Free' },
  { id: 'era3', years: '1980s', label: 'Bold & Big' },
  { id: 'era4', years: '1990s', label: '90s Icon' },
  { id: 'era5', years: '2000s', label: 'Y2K' },
  { id: 'era6', years: '2010s–2020s', label: 'Modern Muse' },
];

export const HAIRSTYLES: StyleItem[] = [
  { id: 'fingerwaves', era: 'era1', label: 'Finger Waves', history: 'Popular in the Harlem Renaissance and Jazz Age, these glossy S-shaped waves were set by hand with a comb and worn for church, dances, and portraits.' },
  { id: 'wrapped', era: 'era1', label: 'Head Wrap', history: 'Head wraps carry deep African roots and were worn for both practicality and pride. In the 1780s, Louisiana law tried to force Black women to cover their hair — they turned it into beautiful, colorful art instead.' },
  { id: 'afro', era: 'era2', label: 'Natural Afro', history: 'The Afro became a powerful symbol of pride during the Civil Rights and Black Power movements of the 1960s–70s, worn naturally as a celebration of Black beauty just as it grows.' },
  { id: 'twinpuffs', era: 'era2', label: 'Twin Puffs', history: 'A beloved everyday style across generations, twin puffs let kids wear their natural curls up, out, and proud for school, play, or picture day.' },
  { id: 'cornrows', era: 'era2', label: 'Cornrows', history: "One of the oldest hairstyles in the world, cornrows have been worn across Africa for thousands of years, with patterns once used to show a person's community, age, or status." },
  { id: 'jheri', era: 'era3', label: 'Jheri Curl', history: 'This shiny, chemically-curled style became a signature 1980s look, popularized in music videos and movies and kept glossy with special activator spray.' },
  { id: 'asymmetricbob', era: 'era3', label: 'Bold Bob', history: 'The 1980s loved bold, confident shapes — asymmetrical cuts let girls experiment with sharp lines and dramatic style, often paired with bright colors.' },
  { id: 'boxbraids', era: 'era4', label: 'Box Braids & Beads', history: 'Box braids have ancient African roots but surged in mainstream popularity in the 1990s, inspired by icons like Janet Jackson — beads at the ends added rhythm, color, and personality.' },
  { id: 'slickbun', era: 'era4', label: 'Slick Bun', history: 'A polished 90s staple, hair was smoothed flat with gel and swirled into "baby hairs" at the edges — a detailed art form all its own.' },
  { id: 'sleekstraight', era: 'era5', label: 'Sleek & Straight', history: 'Y2K style loved a flat-ironed, glass-smooth finish — a sleek look made popular by early-2000s R&B and pop icons.' },
  { id: 'sleekpony', era: 'era5', label: 'Sleek Ponytail', history: 'The high, sleek ponytail was a red-carpet favorite in the 2000s, often finished with a wrapped strand of hair covering the hair tie.' },
  { id: 'twistout', era: 'era6', label: 'Twist Out', history: 'Part of the modern natural hair movement, twist-outs create defined curls without any heat, celebrating textured hair exactly as it grows.' },
  { id: 'bantu', era: 'era6', label: 'Bantu Knots', history: 'Named for the Bantu-speaking peoples of Southern Africa, these coiled knots have been worn for centuries and, when unraveled, leave beautiful defined curls behind.' },
  { id: 'locs', era: 'era6', label: 'Locs', history: 'Locs stretch back thousands of years across many cultures and are worn today as an expression of identity, patience, and natural beauty.' },
  { id: 'highpuff', era: 'era6', label: 'High Puff', history: 'A modern natural-hair favorite, the high puff shows off curl texture and volume while keeping hair up and protected — popular for workouts, school, and everyday wear.' },
];

export const OUTFITS: StyleItem[] = [
  { id: 'sundaydress', era: 'era1', label: 'Sunday Best Dress', history: "Church and community gatherings called for a family's finest outfit — often hand-sewn, carefully pressed, and passed down between sisters." },
  { id: 'poodleskirt', era: 'era1', label: 'Poodle Skirt Set', history: 'A hallmark of 1950s teen style worn to sock hops and diners, the full circle skirt was made for twirling on the dance floor.' },
  { id: 'modshift', era: 'era2', label: 'Mod Shift Dress', history: "Mod fashion brought bold colors, geometric shapes, and shorter hemlines — a bright, confident look that matched the era's spirit of change." },
  { id: 'bellbottomvest', era: 'era2', label: 'Flower Bell-Bottoms', history: 'Bell-bottoms and vests were 70s staples, worn alongside natural Afros as part of a decade that celebrated individuality and self-expression.' },
  { id: 'puffdress', era: 'era3', label: 'Prom Puff Dress', history: 'Big sleeves and dramatic silhouettes matched the 80s "more is more" attitude — worn for parties, proms, and picture-perfect portraits.' },
  { id: 'trackjacket', era: 'era3', label: 'Track Jacket Set', history: "Tracksuits became a symbol of both athletic culture and hip-hop's early rise in the 80s, worn as stylish everyday fashion far beyond the gym." },
  { id: 'overallsturtleneck', era: 'era4', label: 'Overalls & Turtleneck', history: 'Denim overalls were a beloved 90s staple for kids and teens, often worn with one strap left undone as a signature style choice.' },
  { id: 'flannelbaggy', era: 'era4', label: 'Flannel & Baggy Jeans', history: 'Oversized flannel shirts and baggy jeans reflected 90s hip-hop style — relaxed, roomy, and full of confidence.' },
  { id: 'velourset', era: 'era5', label: 'Velour Tracksuit', history: 'The matching velour tracksuit became a Y2K icon, popularized by early-2000s pop culture as a comfortable, stylish everyday uniform.' },
  { id: 'sweaterflare', era: 'era5', label: 'Sweater & Flare Jeans', history: 'Fitted sweaters paired with flare jeans captured early-2000s style — comfortable, but polished for school photos and first days.' },
  { id: 'hoodiejoggers', era: 'era6', label: 'Street Hoodie & Joggers', history: "Oversized hoodies and joggers reflect today's athleisure and streetwear trends — comfortable style worn everywhere from school to sneaker meet-ups." },
  { id: 'cozytunic', era: 'era6', label: 'Cozy Tunic & Leggings', history: 'Long tunics and leggings are a modern go-to for comfort and versatility — easy to dress up with jewelry or keep casual for everyday play.' },
];

export const SHOES: StyleItem[] = [
  { id: 'maryjane', era: 'era1', label: 'Mary Janes', history: 'Mary Janes — rounded shoes with a single strap across the top — were a dress-up favorite worn with Sunday best and school clothes alike.' },
  { id: 'gogoboot', era: 'era2', label: 'Go-Go Boots', history: 'Go-go boots were low-heeled, mid-calf boots that became a bold fashion statement of 1960s youth culture.' },
  { id: 'hightop', era: 'era3', label: 'High-Tops', history: 'High-top basketball sneakers crossed over from the court into everyday 1980s street style.' },
  { id: 'chunkysneaker', era: 'era4', label: 'Chunky Sneakers', history: 'Chunky, cushioned sneakers were a 1990s staple, worn as comfy everyday shoes for school and play.' },
  { id: 'platformsneaker', era: 'era5', label: 'Platform Sneakers', history: 'Platform sneakers added extra height and attitude to Y2K outfits in the early 2000s.' },
  { id: 'slidesandals', era: 'era6', label: 'Slide Sandals', history: 'Slide sandals are an easy, everyday modern shoe — quick to slip on for warm-weather comfort.' },
];

/**
 * Extras / accessories. These are NOT in the researched spec data, so they carry
 * no historical claims — they are simple, era-agnostic decorations. 'none' lets
 * the child clear extras.
 */
export const ACCESSORIES: Accessory[] = [
  { id: 'none', label: 'None', history: '' },
  { id: 'bow', label: 'Hair Bow', history: '' },
  { id: 'earrings', label: 'Earrings', history: '' },
  { id: 'glasses', label: 'Glasses', history: '' },
  { id: 'headband', label: 'Headband', history: '' },
];

/** Inclusive skin-tone swatches (deep → light), from the spec. */
export const SKIN_TONES = [
  '#3A2417',
  '#4B2E1E',
  '#5C3A21',
  '#6E4226',
  '#8D5524',
  '#A9714B',
  '#C68642',
  '#D9A066',
];

/**
 * General coloring palette (hair, clothes, shoes, bows). Warm jewel tones plus a
 * few brights and neutrals — deliberately joyful without being clip-art garish.
 */
export const PALETTE = [
  '#BE3B67', // raspberry
  '#E24B6A', // watermelon
  '#F4795B', // coral
  '#E2A63A', // gold
  '#F6D24B', // sunny yellow
  '#2E8B6B', // emerald
  '#2CA6A4', // teal
  '#5AA9E0', // sky
  '#5C6BC0', // indigo
  '#7E4B8E', // plum
  '#D65DB1', // magenta
  '#8E44AD', // grape
  '#F3E3C6', // cream
  '#7A4A2B', // chestnut
  '#2B2320', // soft black
  '#FBFBF7', // white
];

// ---------------------------------------------------------------------------
// Lookups + helpers
// ---------------------------------------------------------------------------

const HAIR_BY_ID = Object.fromEntries(HAIRSTYLES.map((h) => [h.id, h]));
const OUTFIT_BY_ID = Object.fromEntries(OUTFITS.map((o) => [o.id, o]));
const SHOE_BY_ID = Object.fromEntries(SHOES.map((s) => [s.id, s]));
const ACCESSORY_BY_ID = Object.fromEntries(ACCESSORIES.map((a) => [a.id, a]));

export const hairsForEra = (eraId: string) => HAIRSTYLES.filter((h) => h.era === eraId);
export const outfitsForEra = (eraId: string) => OUTFITS.filter((o) => o.era === eraId);
export const shoesForEra = (eraId: string) => SHOES.filter((s) => s.era === eraId);

export const getEra = (id: string) => ERAS.find((e) => e.id === id);
export const getHair = (id: string) => HAIR_BY_ID[id];
export const getOutfit = (id: string) => OUTFIT_BY_ID[id];
export const getShoe = (id: string) => SHOE_BY_ID[id];
export const getAccessory = (id: string) => ACCESSORY_BY_ID[id];

/** Sensible default colors for a fresh character. */
export const DEFAULT_COLORS: CharacterColors = {
  hair: '#2B2320', // soft black
  skin: '#8D5524', // mid skin tone
  top: '#BE3B67', // raspberry
  bottom: '#5C6BC0', // indigo
  shoes: '#2B2320', // soft black
  bow: '#E2A63A', // gold
};

/**
 * Build a default config for an era: first hair/outfit/shoe of that era, no
 * extras, default colors. Used on first launch and when switching eras.
 */
export function defaultConfigForEra(eraId: string, colors?: CharacterColors): CharacterConfig {
  const hair = hairsForEra(eraId)[0];
  const outfit = outfitsForEra(eraId)[0];
  const shoe = shoesForEra(eraId)[0];
  return {
    eraId,
    hairId: hair?.id ?? HAIRSTYLES[0].id,
    outfitId: outfit?.id ?? OUTFITS[0].id,
    shoesId: shoe?.id ?? SHOES[0].id,
    extraId: 'none',
    colors: colors ? { ...colors } : { ...DEFAULT_COLORS },
  };
}
