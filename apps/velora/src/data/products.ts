import type { ImageKey } from './images.ts'

/**
 * VELORA demo catalogue. Fictional products with illustrative prices (USD).
 * No real inventory exists; "unavailable" combinations only demonstrate how the
 * interface handles them.
 */

export type CategoryId =
  | 'new-arrivals'
  | 'ready-to-wear'
  | 'outerwear'
  | 'knitwear'
  | 'tailoring'
  | 'dresses'
  | 'bags'
  | 'accessories'
  | 'footwear'

export interface ProductColor {
  id: string
  name: string
  hex: string
}

export interface Product {
  id: string
  name: string
  description: string
  /** Primary category, used for card metadata. */
  category: Exclude<CategoryId, 'new-arrivals'>
  /** Every category the product appears in (filters). */
  categories: CategoryId[]
  price: number
  sizes: string[]
  colors: ProductColor[]
  /** [colorId, size] pairs shown as unavailable in the demo. */
  unavailable?: [string, string][]
  /** First image is the main view; the colourway shown in photography is `colors[0]`. */
  images: ImageKey[]
  badge?: string
  material: string
  details: string[]
  /** Higher = newer (for "Newest" sort). */
  added: number
  /** Lower = earlier in "Featured" sort. */
  featured: number
}

const C = {
  black: { id: 'black', name: 'Black', hex: '#1b1a18' },
  camel: { id: 'camel', name: 'Camel', hex: '#b48a5e' },
  ivory: { id: 'ivory', name: 'Ivory', hex: '#efe9df' },
  stone: { id: 'stone', name: 'Stone', hex: '#c9c1b4' },
  chocolate: { id: 'chocolate', name: 'Chocolate', hex: '#4a3328' },
  taupe: { id: 'taupe', name: 'Taupe', hex: '#9a8c7c' },
  oxblood: { id: 'oxblood', name: 'Oxblood', hex: '#6b2f38' },
  cognac: { id: 'cognac', name: 'Cognac', hex: '#8a5532' },
  grey: { id: 'grey', name: 'Grey Melange', hex: '#9b9a97' },
  champagne: { id: 'champagne', name: 'Champagne', hex: '#d8bf9f' },
} satisfies Record<string, ProductColor>

const LETTER = ['XS', 'S', 'M', 'L', 'XL']
const EU = ['34', '36', '38', '40', '42', '44']

export const products: Product[] = [
  {
    id: 'sculpted-coat',
    name: 'The Sculpted Coat',
    description: 'A long, double-faced wool coat cut with a softly rounded shoulder and a clean, collarless line.',
    category: 'outerwear',
    categories: ['new-arrivals', 'ready-to-wear', 'outerwear'],
    price: 1890,
    sizes: LETTER,
    colors: [C.camel, C.black],
    unavailable: [['black', 'XS']],
    images: ['coatA', 'coatB'],
    badge: 'New season',
    material: 'Double-faced wool blend',
    details: ['Collarless neckline', 'Concealed button closure', 'Clean-finished edges', 'Mid-calf length'],
    added: 12,
    featured: 1,
  },
  {
    id: 'tailored-blazer',
    name: 'No. 04 Tailored Blazer',
    description: 'A single-breasted blazer with a lightly structured shoulder and a long, narrow lapel.',
    category: 'tailoring',
    categories: ['new-arrivals', 'ready-to-wear', 'tailoring'],
    price: 1290,
    sizes: EU,
    colors: [C.stone, C.black],
    images: ['blazerA', 'blazerB'],
    badge: 'New season',
    material: 'Wool twill',
    details: ['Single-breasted', 'Notch lapel', 'Two flap pockets', 'Half-lined'],
    added: 11,
    featured: 2,
  },
  {
    id: 'form-knit',
    name: 'The Form Knit',
    description: 'A generous, rib-knit sweater with a sculpted volume and a softly rolled neckline.',
    category: 'knitwear',
    categories: ['new-arrivals', 'ready-to-wear', 'knitwear'],
    price: 690,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [C.ivory, C.chocolate],
    unavailable: [['chocolate', 'L']],
    images: ['knitA', 'knitB'],
    material: 'Wool and alpaca blend',
    details: ['Rib-knit texture', 'Dropped shoulder', 'Relaxed fit'],
    added: 10,
    featured: 4,
  },
  {
    id: 'fluid-trousers',
    name: 'Fluid Wide-Leg Trousers',
    description: 'High-waisted trousers with a long, fluid wide leg that falls cleanly to the floor.',
    category: 'tailoring',
    categories: ['new-arrivals', 'ready-to-wear', 'tailoring'],
    price: 620,
    sizes: EU,
    colors: [C.ivory, C.taupe],
    images: ['trousersA', 'trousersB'],
    material: 'Fluid crêpe',
    details: ['High waist', 'Wide leg', 'Side pockets', 'Full length'],
    added: 6,
    featured: 7,
  },
  {
    id: 'silk-shirt',
    name: 'The Essential Silk Shirt',
    description: 'A relaxed shirt in fluid silk satin with covered buttons and a softly dropped shoulder.',
    category: 'ready-to-wear',
    categories: ['new-arrivals', 'ready-to-wear'],
    price: 540,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [C.champagne, C.black],
    images: ['shirtA', 'shirtB'],
    material: 'Silk satin',
    details: ['Covered buttons', 'Curved hem', 'Relaxed fit'],
    added: 9,
    featured: 6,
  },
  {
    id: 'structured-tote',
    name: 'Structured Leather Tote',
    description: 'An architectural tote in pebbled leather with clean, squared edges and long, slender handles.',
    category: 'bags',
    categories: ['new-arrivals', 'bags', 'accessories'],
    price: 1650,
    sizes: ['One size'],
    colors: [C.taupe, C.black],
    images: ['toteA', 'toteB'],
    badge: 'New season',
    material: 'Pebbled leather',
    details: ['Open top with magnetic closure', 'Interior slip pocket', 'Fits a 14-inch laptop'],
    added: 8,
    featured: 3,
  },
  {
    id: 'column-dress',
    name: 'The Everyday Slip Dress',
    description: 'A bias-cut slip dress in satin that falls in a clean line from narrow straps.',
    category: 'dresses',
    categories: ['ready-to-wear', 'dresses'],
    price: 890,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [C.ivory, C.black],
    images: ['dressA', 'dressB'],
    material: 'Satin',
    details: ['Bias cut', 'Adjustable straps', 'V neckline'],
    added: 5,
    featured: 8,
  },
  {
    id: 'ankle-boots',
    name: 'Soft Leather Ankle Boots',
    description: 'A slim ankle boot in supple leather with a folded suede cuff and a slender heel.',
    category: 'footwear',
    categories: ['new-arrivals', 'footwear'],
    price: 980,
    sizes: ['36', '37', '38', '39', '40', '41'],
    colors: [C.cognac, C.chocolate],
    unavailable: [['chocolate', '36']],
    images: ['bootsA', 'bootsB'],
    material: 'Leather with suede cuff',
    details: ['Folded suede cuff', 'Slender heel', 'Rounded toe'],
    added: 7,
    featured: 5,
  },
  {
    id: 'leather-belt',
    name: 'Minimal Leather Belt',
    description: 'A slender belt with a polished, low-profile buckle — the quiet finish to tailoring.',
    category: 'accessories',
    categories: ['accessories'],
    price: 320,
    sizes: ['75 cm', '85 cm', '95 cm'],
    colors: [C.black, C.cognac],
    images: ['beltA', 'beltB'],
    material: 'Vegetable-tanned leather',
    details: ['25 mm width', 'Polished buckle', 'Painted edges'],
    added: 3,
    featured: 11,
  },
  {
    id: 'cashmere-crew',
    name: 'Signature Cashmere Crew',
    description: 'A fine-gauge crewneck with a close, clean fit — a wardrobe constant in every season.',
    category: 'knitwear',
    categories: ['new-arrivals', 'ready-to-wear', 'knitwear'],
    price: 780,
    sizes: LETTER,
    colors: [C.grey, C.camel],
    images: ['cashmereA', 'cashmereB'],
    material: 'Cashmere',
    details: ['Fine gauge', 'Ribbed trims', 'Regular fit'],
    added: 4,
    featured: 9,
  },
  {
    id: 'draped-gown',
    name: 'The Draped Evening Dress',
    description: 'An off-shoulder evening dress with a long, close line to the floor.',
    category: 'dresses',
    categories: ['ready-to-wear', 'dresses'],
    price: 2150,
    sizes: ['XS', 'S', 'M'],
    colors: [C.black, C.oxblood],
    unavailable: [['oxblood', 'XS']],
    images: ['gownA', 'gownB'],
    badge: 'Evening',
    material: 'Silk-blend jersey',
    details: ['Off-shoulder neckline', 'Floor length', 'Concealed side zip'],
    added: 2,
    featured: 10,
  },
  {
    id: 'travel-bag',
    name: 'VELORA Travel Bag',
    description: 'A soft, generous weekender with rolled handles and a detachable shoulder strap.',
    category: 'bags',
    categories: ['bags', 'accessories'],
    price: 2450,
    sizes: ['One size'],
    colors: [C.cognac, C.black],
    images: ['travelA', 'travelB'],
    material: 'Waxed leather',
    details: ['Two-way zip', 'Detachable strap', 'Interior zip pocket'],
    added: 1,
    featured: 12,
  },
]

export const productById = (id: string) => products.find((p) => p.id === id)

export const isUnavailable = (product: Product, colorId: string, size: string) =>
  !!product.unavailable?.some(([c, s]) => c === colorId && s === size)

/** All distinct colours and sizes in the catalogue, for filter options. */
export const allColors: ProductColor[] = [...new Map(products.flatMap((p) => p.colors).map((c) => [c.id, c])).values()]
export const allSizes: string[] = [...new Set(products.flatMap((p) => p.sizes))]
