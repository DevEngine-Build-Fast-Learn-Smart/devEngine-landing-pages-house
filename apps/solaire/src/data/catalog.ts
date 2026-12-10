import type { ImageKey } from './images.ts'

/**
 * SOLAIRE catalogue — a FICTIONAL eyewear store. Every frame, price, colourway and measurement
 * below is illustrative sample content. Photography shows a comparable real frame, never an
 * exact SOLAIRE product. No lens-protection, polarisation, prescription or medical claim is made.
 */

export type StyleId = 'aviator' | 'rectangle' | 'round' | 'cat-eye' | 'oversized' | 'minimal'
export type Family = 'Black' | 'Gold' | 'Silver' | 'Tortoise' | 'Transparent' | 'Neutral'
export type Look = 'Minimal' | 'Classic' | 'Bold' | 'Contemporary'
export type Badge = 'BESTSELLER' | 'NEW ARRIVAL' | 'SIGNATURE'
export type Band = 'Entry' | 'Core' | 'Signature'

export type Swatch = { name: string; hex: string; family?: Family }
/** Frame measurements in millimetres — illustrative, as printed on the inside of a temple arm. */
export type Measure = { lens: number; bridge: number; temple: number; height: number }

export type Product = {
  id: string
  code: string
  /** Model name, e.g. "Classic Aviator". */
  model: string
  style: StyleId
  material: string
  frames: Swatch[]
  tints: Swatch[]
  price: number
  looks: Look[]
  measure: Measure
  description: string
  image: ImageKey
  badge?: Badge
  /** Lower = newer. Only set on recent additions; drives the "New Arrivals" sort. */
  newRank?: number
}

export type Config = { frame: string; tint: string }

export const styles: Array<{ id: StyleId; name: string; label: string; blurb: string; image: ImageKey }> = [
  { id: 'aviator', name: 'Aviator', label: 'AVIATOR', blurb: 'An enduring silhouette with effortless character.', image: 'sAviator' },
  { id: 'rectangle', name: 'Rectangle', label: 'RECTANGLE', blurb: 'Clean lines for a confident contemporary look.', image: 'sRectangle' },
  { id: 'round', name: 'Round', label: 'ROUND', blurb: 'Distinctive proportions with timeless appeal.', image: 'sRound' },
  { id: 'cat-eye', name: 'Cat-eye', label: 'CAT-EYE', blurb: 'Sculptural styling with a bold personality.', image: 'sCatEye' },
  { id: 'oversized', name: 'Oversized', label: 'OVERSIZED', blurb: 'Expressive shapes with a statement presence.', image: 'sOversized' },
  { id: 'minimal', name: 'Minimal', label: 'MINIMAL', blurb: 'Understated frames for everyday styling.', image: 'sMinimal' },
]

export const families: Family[] = ['Black', 'Gold', 'Silver', 'Tortoise', 'Transparent', 'Neutral']
export const looks: Look[] = ['Minimal', 'Classic', 'Bold', 'Contemporary']

/* Shared palettes. Hex values only drive the on-screen swatch; names carry the meaning. */
const F = {
  gold: { name: 'Gold', hex: '#c5a35f', family: 'Gold' },
  champagne: { name: 'Champagne', hex: '#d8c49b', family: 'Gold' },
  silver: { name: 'Silver', hex: '#bfc1c2', family: 'Silver' },
  gunmetal: { name: 'Gunmetal', hex: '#55575a', family: 'Silver' },
  black: { name: 'Black', hex: '#1b1b1b', family: 'Black' },
  matteBlack: { name: 'Matte Black', hex: '#2b2b2a', family: 'Black' },
  tortoise: { name: 'Tortoise', hex: '#7a4a2a', family: 'Tortoise' },
  darkTortoise: { name: 'Dark Tortoise', hex: '#4a2e1f', family: 'Tortoise' },
  havana: { name: 'Havana', hex: '#8a5a34', family: 'Tortoise' },
  crystal: { name: 'Crystal', hex: '#e8e4dc', family: 'Transparent' },
  smokeCrystal: { name: 'Smoke Crystal', hex: '#a9a49b', family: 'Transparent' },
  ivory: { name: 'Ivory', hex: '#efe6d6', family: 'Neutral' },
  sand: { name: 'Sand', hex: '#d6c6ad', family: 'Neutral' },
  burgundy: { name: 'Burgundy', hex: '#6d1f2a', family: 'Neutral' },
  olive: { name: 'Olive', hex: '#5d5a3c', family: 'Neutral' },
} satisfies Record<string, Swatch>

const L = {
  smoke: { name: 'Smoke', hex: '#4a4a48' },
  darkGrey: { name: 'Dark Grey', hex: '#3a3b3c' },
  grey: { name: 'Grey', hex: '#6b6d6e' },
  brown: { name: 'Brown', hex: '#6b4a2f' },
  gradBrown: { name: 'Gradient Brown', hex: 'linear-gradient(180deg, #4b3021, #c9a98a)' },
  gradient: { name: 'Gradient', hex: 'linear-gradient(180deg, #3d3a3a, #c7bfb6)' },
  green: { name: 'Green', hex: '#3e4c3a' },
  blueGrey: { name: 'Blue-grey', hex: '#55626d' },
} satisfies Record<string, Swatch>

export const products: Product[] = [
  {
    id: 'sol-01', code: 'SOL 01', model: 'Aviator', style: 'aviator', material: 'Metal',
    frames: [F.gold, F.silver, F.gunmetal], tints: [L.smoke, L.gradBrown, L.green], price: 4200,
    looks: ['Classic', 'Bold'], measure: { lens: 58, bridge: 14, temple: 140, height: 47 }, badge: 'BESTSELLER',
    description: 'A double-bridge metal aviator with a thin brow bar and slim temples. Warm gold set against a smoke lens.',
    image: 'p01',
  },
  {
    id: 'sol-02', code: 'SOL 02', model: 'Rectangle', style: 'rectangle', material: 'Acetate',
    frames: [F.black, F.darkTortoise, F.olive], tints: [L.darkGrey, L.brown], price: 3600,
    looks: ['Classic', 'Contemporary'], measure: { lens: 52, bridge: 20, temple: 145, height: 42 },
    description: 'A polished acetate rectangle with a softened top line and visible pin detail at the hinge.',
    image: 'p02',
  },
  {
    id: 'sol-03', code: 'SOL 03', model: 'Round', style: 'round', material: 'Metal',
    frames: [F.silver, F.gold, F.gunmetal], tints: [L.brown, L.smoke, L.green], price: 3900,
    looks: ['Classic', 'Bold'], measure: { lens: 49, bridge: 21, temple: 145, height: 47 },
    description: 'A perfect-circle metal frame with an engraved bridge and ridged end pieces — a small detail that reads up close.',
    image: 'p03',
  },
  {
    id: 'sol-04', code: 'SOL 04', model: 'Cat-Eye', style: 'cat-eye', material: 'Acetate',
    frames: [F.tortoise, F.black, F.burgundy], tints: [L.gradBrown, L.smoke], price: 4500,
    looks: ['Bold', 'Contemporary'], measure: { lens: 53, bridge: 19, temple: 140, height: 46 },
    description: 'A rounded cat-eye in patterned acetate, with lifted outer corners and broad temples.',
    image: 'p04',
  },
  {
    id: 'sol-05', code: 'SOL 05', model: 'Oversized', style: 'oversized', material: 'Acetate',
    frames: [F.black, F.darkTortoise], tints: [L.smoke, L.gradient], price: 4800,
    looks: ['Bold'], measure: { lens: 56, bridge: 18, temple: 145, height: 52 },
    description: 'A deep, softly rounded oversized frame with a metal rim tracing the lower lens.',
    image: 'p05',
  },
  {
    id: 'sol-06', code: 'SOL 06', model: 'Minimal', style: 'minimal', material: 'Metal',
    frames: [F.champagne, F.silver, F.gold], tints: [L.grey, L.gradient], price: 2900,
    looks: ['Minimal', 'Contemporary'], measure: { lens: 55, bridge: 17, temple: 140, height: 50 },
    description: 'A light, angular metal frame with a beaded rim edge — barely there, with a quiet sparkle.',
    image: 'p06',
  },
  {
    id: 'sol-07', code: 'SOL 07', model: 'Classic Aviator', style: 'aviator', material: 'Metal',
    frames: [F.matteBlack, F.silver, F.gold], tints: [L.green, L.blueGrey, L.smoke], price: 3200,
    looks: ['Classic', 'Minimal'], measure: { lens: 57, bridge: 15, temple: 140, height: 50 },
    description: 'The aviator in its most familiar form: a teardrop lens, a straight brow bar and adjustable nose pads.',
    image: 'p07',
  },
  {
    id: 'sol-08', code: 'SOL 08', model: 'Everyday Rectangle', style: 'rectangle', material: 'Acetate',
    frames: [F.havana, F.black], tints: [L.brown, L.darkGrey], price: 2600,
    looks: ['Classic', 'Minimal'], measure: { lens: 51, bridge: 19, temple: 145, height: 38 },
    description: 'A compact, slightly narrow rectangle in warm Havana acetate — easy to wear every day.',
    image: 'p08',
  },
  {
    id: 'sol-09', code: 'SOL 09', model: 'Modern Round', style: 'round', material: 'Acetate',
    frames: [F.crystal, F.smokeCrystal, F.havana], tints: [L.smoke, L.brown], price: 4400,
    looks: ['Contemporary', 'Minimal'], measure: { lens: 49, bridge: 20, temple: 145, height: 44 },
    description: 'A soft panto-round in clear acetate, with the metal core wire visible through the temples.',
    image: 'p09', badge: 'NEW ARRIVAL', newRank: 1,
  },
  {
    id: 'sol-10', code: 'SOL 10', model: 'Sculpted Cat-Eye', style: 'cat-eye', material: 'Acetate',
    frames: [F.burgundy, F.black, F.ivory], tints: [L.gradient, L.smoke], price: 5200,
    looks: ['Bold'], measure: { lens: 52, bridge: 18, temple: 140, height: 36 },
    description: 'A sharply winged, narrow cat-eye in deep burgundy acetate — sculptural from every angle.',
    image: 'p10', newRank: 3,
  },
  {
    id: 'sol-11', code: 'SOL 11', model: 'Sport Frame', style: 'rectangle', material: 'Lightweight Composite',
    frames: [F.black, F.gunmetal], tints: [L.grey, L.blueGrey], price: 2400,
    looks: ['Contemporary', 'Minimal'], measure: { lens: 64, bridge: 15, temple: 125, height: 38 },
    description: 'A semi-rimless wrap with a low, continuous brow line and rubber-tipped nose pads.',
    image: 'p11',
  },
  {
    id: 'sol-12', code: 'SOL 12', model: 'Statement Oversized', style: 'oversized', material: 'Acetate',
    frames: [F.ivory, F.sand, F.black], tints: [L.brown, L.gradBrown], price: 5600,
    looks: ['Bold', 'Contemporary'], measure: { lens: 57, bridge: 17, temple: 140, height: 54 },
    description: 'A large, squared butterfly shape in milky ivory acetate, finished with slim metal temples.',
    image: 'p12',
  },
  {
    id: 'sol-13', code: 'SOL 13', model: 'Slim Metal', style: 'minimal', material: 'Metal',
    frames: [F.silver, F.gold], tints: [L.blueGrey, L.gradient], price: 5000,
    looks: ['Minimal', 'Contemporary'], measure: { lens: 54, bridge: 19, temple: 145, height: 48 },
    description: 'A fine round metal frame with a keyhole bridge and soft gradient lenses that fade to clear.',
    image: 'p13', badge: 'NEW ARRIVAL', newRank: 2,
  },
  {
    id: 'sol-14', code: 'SOL 14', model: 'Signature Frame', style: 'round', material: 'Acetate',
    frames: [F.darkTortoise, F.black], tints: [L.smoke, L.brown], price: 6500,
    looks: ['Classic', 'Bold'], measure: { lens: 51, bridge: 21, temple: 145, height: 44 },
    description: 'A browline frame: a heavy acetate brow over a fine metal lower rim. The SOLAIRE signature.',
    image: 'p14', badge: 'SIGNATURE',
  },
]

export const productById = (id: string) => products.find((p) => p.id === id)
export const styleById = (id: StyleId) => styles.find((s) => s.id === id)!

const bdt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
export const formatBDT = (n: number) => `৳${bdt.format(n)}`

export const bandOf = (price: number): Band => (price >= 5000 ? 'Signature' : price >= 3500 ? 'Core' : 'Entry')

export const defaultConfig = (p: Product, frame?: string): Config => ({
  frame: frame && p.frames.some((f) => f.name === frame) ? frame : p.frames[0].name,
  tint: p.tints[0].name,
})

/** Clamp any stored or passed configuration to options this product actually offers. */
export const normalise = (p: Product, c: Partial<Config>): Config => ({
  frame: p.frames.some((f) => f.name === c.frame) ? c.frame! : p.frames[0].name,
  tint: p.tints.some((t) => t.name === c.tint) ? c.tint! : p.tints[0].name,
})

export const isValidConfig = (p: Product, c: Partial<Config>) =>
  p.frames.some((f) => f.name === c.frame) && p.tints.some((t) => t.name === c.tint)

export const describe = (_p: Product, c: Config) => `${c.frame} frame · ${c.tint} lens`
export const descriptor = (p: Product) => `${p.model} · ${p.material}`
export const measureLabel = (m: Measure) => `${m.lens} □ ${m.bridge} — ${m.temple}`
export const countIn = (style: StyleId) => products.filter((p) => p.style === style).length
