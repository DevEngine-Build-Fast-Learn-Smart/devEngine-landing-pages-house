import type { ImageKey } from './images.ts'

/**
 * ROAST & RITUAL catalogue. Every product, tasting note, price and availability label is fictional
 * and illustrative. Photographs are generic coffee photography, never the fictional packaging.
 * No origin, certification, freshness, roast-date or review claims are made anywhere.
 */

export type CollectionId = 'beans' | 'ground' | 'brewing'
export type Roast = 'Light' | 'Medium' | 'Medium-Dark' | 'Dark' | 'Decaf'
export type Grind = 'Whole Bean' | 'Coarse' | 'Medium' | 'Fine'
export type BrewId = 'espresso' | 'pour-over' | 'french-press' | 'cold-brew'

export type SizeOption = { label: string; price: number }

export type Product = {
  id: string
  name: string
  collection: CollectionId
  /** Short format label shown under the name, e.g. "Whole bean blend". */
  format: string
  roast?: Roast
  notes: string[]
  blurb: string
  description: string
  images: ImageKey[]
  /** Pack sizes (coffee) or sizes/sets (equipment). Price is per option. */
  sizeLabel: 'Pack size' | 'Size' | 'Set'
  sizes: SizeOption[]
  /** Only for coffee that can be ground to order. Omitted for instant and equipment. */
  grinds?: Grind[]
  brew: BrewId[]
  badge?: 'New' | 'Staff pick' | 'Decaf'
  availability: 'Sample: in stock' | 'Sample: low stock'
}

export const collections: Array<{ id: CollectionId; name: string; line: string; image: ImageKey }> = [
  { id: 'beans', name: 'Coffee Beans', line: 'Whole bean, or ground the way you brew.', image: 'colBeans' },
  { id: 'ground', name: 'Ground & Instant', line: 'Ready to brew on the busiest mornings.', image: 'colGround' },
  { id: 'brewing', name: 'Brewing Essentials', line: 'Simple tools for a better cup at home.', image: 'colBrewing' },
]

export const roastScale: Roast[] = ['Light', 'Medium', 'Medium-Dark', 'Dark']
/** Position on the 4-step meter. Decaf sits at medium and is always labelled in text. */
export const roastStep = (roast: Roast) => (roast === 'Decaf' ? 2 : roastScale.indexOf(roast) + 1)

const ALL_GRINDS: Grind[] = ['Whole Bean', 'Coarse', 'Medium', 'Fine']

export const products: Product[] = [
  {
    id: 'house-no-01',
    name: 'HOUSE NO. 01',
    collection: 'beans',
    format: 'Whole bean blend',
    roast: 'Medium',
    notes: ['Milk chocolate', 'Toasted almond', 'Brown sugar'],
    blurb: 'The everyday cup. Round, sweet and easy with or without milk.',
    description:
      'Our house blend is built for the cup you make without thinking: balanced enough for a morning pour over, sturdy enough for a milky flat white.',
    images: ['pHouse', 'pHouse2'],
    sizeLabel: 'Pack size',
    sizes: [
      { label: '100 g', price: 380 },
      { label: '250 g', price: 690 },
      { label: '500 g', price: 990 },
      { label: '1 kg', price: 1490 },
    ],
    grinds: ALL_GRINDS,
    brew: ['espresso', 'pour-over', 'french-press'],
    badge: 'Staff pick',
    availability: 'Sample: in stock',
  },
  {
    id: 'slow-morning',
    name: 'SLOW MORNING',
    collection: 'beans',
    format: 'Whole bean blend',
    roast: 'Medium-Dark',
    notes: ['Cocoa', 'Caramel', 'Hazelnut'],
    blurb: 'Deep and comforting, for mornings that start gently.',
    description:
      'A fuller, rounder roast with a soft, lingering finish. At its best in a French press or a moka pot on a quiet weekend.',
    images: ['pSlow', 'pSlow2'],
    sizeLabel: 'Pack size',
    sizes: [
      { label: '100 g', price: 390 },
      { label: '250 g', price: 720 },
      { label: '500 g', price: 1050 },
      { label: '1 kg', price: 1500 },
    ],
    grinds: ALL_GRINDS,
    brew: ['french-press', 'espresso'],
    availability: 'Sample: in stock',
  },
  {
    id: 'bright-side',
    name: 'BRIGHT SIDE',
    collection: 'beans',
    format: 'Whole bean blend',
    roast: 'Light',
    notes: ['Citrus peel', 'Black tea', 'Honey'],
    blurb: 'Lively and clean. Made for filter brewing.',
    description:
      'A light roast with a bright, tea-like body. Brew it slowly through paper to bring out its sweetness.',
    images: ['pBright', 'pBright2'],
    sizeLabel: 'Pack size',
    sizes: [
      { label: '100 g', price: 420 },
      { label: '250 g', price: 750 },
      { label: '500 g', price: 1190 },
    ],
    grinds: ALL_GRINDS,
    brew: ['pour-over', 'cold-brew'],
    badge: 'New',
    availability: 'Sample: in stock',
  },
  {
    id: 'long-evening',
    name: 'LONG EVENING',
    collection: 'beans',
    format: 'Whole bean blend',
    roast: 'Dark',
    notes: ['Dark chocolate', 'Molasses', 'Gentle smoke'],
    blurb: 'Bold and syrupy, with a long, dark-chocolate finish.',
    description:
      'Our darkest roast, for those who like their coffee strong and their espresso intense. It holds its own under plenty of milk.',
    images: ['pEvening', 'pEvening2'],
    sizeLabel: 'Pack size',
    sizes: [
      { label: '100 g', price: 360 },
      { label: '250 g', price: 660 },
      { label: '500 g', price: 990 },
      { label: '1 kg', price: 1450 },
    ],
    grinds: ALL_GRINDS,
    brew: ['espresso', 'french-press'],
    availability: 'Sample: in stock',
  },
  {
    id: 'origin-no-04',
    name: 'ORIGIN NO. 04',
    collection: 'beans',
    format: 'Whole bean, rotating feature',
    roast: 'Medium',
    notes: ['Red berry', 'Cacao nib'],
    blurb: 'A rotating feature roast with a juicy, fruit-forward cup.',
    description:
      'The fourth in our numbered feature series. Fruit-forward and layered: brew it as a pour over first, then try it cold.',
    images: ['pOrigin', 'pOrigin2'],
    sizeLabel: 'Pack size',
    sizes: [
      { label: '100 g', price: 450 },
      { label: '250 g', price: 750 },
      { label: '500 g', price: 1290 },
    ],
    grinds: ALL_GRINDS,
    brew: ['pour-over', 'cold-brew'],
    badge: 'New',
    availability: 'Sample: low stock',
  },
  {
    id: 'easy-decaf',
    name: 'EASY DECAF',
    collection: 'beans',
    format: 'Whole bean decaf',
    roast: 'Decaf',
    notes: ['Cocoa', 'Soft caramel'],
    blurb: 'All of the ritual, none of the late-night buzz.',
    description:
      'A gentle, chocolatey decaf for the second cup of the afternoon or the first cup after dinner. Lovely with milk.',
    images: ['pDecaf'],
    sizeLabel: 'Pack size',
    sizes: [
      { label: '100 g', price: 400 },
      { label: '250 g', price: 720 },
      { label: '500 g', price: 1100 },
    ],
    grinds: ALL_GRINDS,
    brew: ['french-press', 'pour-over', 'espresso'],
    badge: 'Decaf',
    availability: 'Sample: in stock',
  },
  {
    id: 'house-ground',
    name: 'HOUSE GROUND',
    collection: 'ground',
    format: 'Ground coffee',
    roast: 'Medium-Dark',
    notes: ['Cocoa', 'Toffee'],
    blurb: 'Pre-ground for the busy kitchen. Pick the grind for your brewer.',
    description:
      'A dependable everyday coffee, ground to suit your brewer. Choose coarse for a press, medium for drip and fine for espresso or moka.',
    images: ['pGround', 'pGround2'],
    sizeLabel: 'Pack size',
    sizes: [
      { label: '250 g', price: 650 },
      { label: '500 g', price: 1050 },
      { label: '1 kg', price: 1490 },
    ],
    grinds: ['Coarse', 'Medium', 'Fine'],
    brew: ['french-press', 'pour-over', 'espresso'],
    availability: 'Sample: in stock',
  },
  {
    id: 'quick-ritual',
    name: 'QUICK RITUAL',
    collection: 'ground',
    format: 'Instant coffee',
    roast: 'Medium',
    notes: ['Caramel', 'Roasted nut'],
    blurb: 'Instant coffee that still feels like a moment.',
    description:
      'Stir into hot water or milk for a smooth cup in seconds. Ideal for the office drawer, travel bag or very early starts.',
    images: ['pInstant', 'pInstant2'],
    sizeLabel: 'Pack size',
    sizes: [
      { label: '100 g', price: 320 },
      { label: '250 g', price: 620 },
    ],
    brew: [],
    availability: 'Sample: in stock',
  },
  {
    id: 'cold-brew-club',
    name: 'COLD BREW CLUB',
    collection: 'ground',
    format: 'Coarse ground for cold brew',
    roast: 'Medium-Dark',
    notes: ['Chocolate milk', 'Smooth'],
    blurb: 'Coarsely ground for an overnight steep. Pour over ice.',
    description:
      'Ground coarse for steeping in cold water. Leave it in the fridge overnight, strain, and keep a jar ready for warm afternoons.',
    images: ['pCold', 'pCold2'],
    sizeLabel: 'Pack size',
    sizes: [
      { label: '250 g', price: 690 },
      { label: '500 g', price: 1150 },
      { label: '1 kg', price: 1500 },
    ],
    grinds: ['Coarse'],
    brew: ['cold-brew'],
    badge: 'New',
    availability: 'Sample: in stock',
  },
  {
    id: 'pour-set',
    name: 'POUR SET',
    collection: 'brewing',
    format: 'Glass pour-over brewer',
    notes: ['Heat-resistant glass', 'Brews 1–4 cups'],
    blurb: 'An hourglass glass brewer for slow, clear pour overs.',
    description:
      'A heat-resistant glass brewer with a wooden collar. Add a paper filter and a medium grind, then pour slowly in circles.',
    images: ['pPour', 'pPour2'],
    sizeLabel: 'Size',
    sizes: [
      { label: '600 ml', price: 1250 },
      { label: '800 ml', price: 1450 },
    ],
    brew: ['pour-over'],
    availability: 'Sample: in stock',
  },
  {
    id: 'press-no-01',
    name: 'PRESS NO. 01',
    collection: 'brewing',
    format: 'French press',
    notes: ['Glass and steel', 'Mesh filter'],
    blurb: 'A classic plunger press for a full, rich cup.',
    description:
      'Borosilicate glass in a steel frame with a fine mesh filter. Coarse grind, four minutes, press gently and pour.',
    images: ['pPress', 'pPress2'],
    sizeLabel: 'Size',
    sizes: [
      { label: '350 ml', price: 1150 },
      { label: '800 ml', price: 1390 },
    ],
    brew: ['french-press', 'cold-brew'],
    badge: 'Staff pick',
    availability: 'Sample: in stock',
  },
  {
    id: 'drip-form',
    name: 'DRIP FORM',
    collection: 'brewing',
    format: 'Ceramic dripper',
    notes: ['Fluted ceramic', 'Single cup'],
    blurb: 'A fluted ceramic dripper for one perfect cup.',
    description:
      'Fluted walls keep the paper filter away from the ceramic for an even, steady flow. It sits on most mugs and carafes.',
    images: ['pDrip'],
    sizeLabel: 'Size',
    sizes: [{ label: 'One size', price: 890 }],
    brew: ['pour-over'],
    availability: 'Sample: low stock',
  },
  {
    id: 'filter-papers',
    name: 'FILTER PAPERS',
    collection: 'brewing',
    format: 'Paper filters',
    notes: ['Fluted shape', 'Unbleached'],
    blurb: 'Fluted paper filters for DRIP FORM and similar drippers.',
    description: 'Unbleached fluted filters. Rinse with hot water before brewing to warm the dripper and remove any paper taste.',
    images: ['pFilters'],
    sizeLabel: 'Pack size',
    sizes: [
      { label: '100 filters', price: 450 },
      { label: '200 filters', price: 790 },
    ],
    brew: ['pour-over'],
    availability: 'Sample: in stock',
  },
  {
    id: 'stone-mug',
    name: 'STONE MUG',
    collection: 'brewing',
    format: 'Stoneware mug',
    notes: ['Hand-glazed finish', '300 ml'],
    blurb: 'A heavy, hand-glazed mug that keeps your coffee warm.',
    description: 'Thick stoneware with a speckled glaze. Each one varies slightly in colour and finish.',
    images: ['pMug'],
    sizeLabel: 'Size',
    sizes: [{ label: '300 ml', price: 650 }],
    brew: [],
    availability: 'Sample: in stock',
  },
  {
    id: 'keep-jar',
    name: 'KEEP JAR',
    collection: 'brewing',
    format: 'Storage jar',
    notes: ['Airtight seal', 'Holds 250 g'],
    blurb: 'An airtight jar to keep beans away from air and light.',
    description: 'A sealed glass storage jar sized for a 250 g pack. Keep it somewhere cool and out of direct sunlight.',
    images: ['pJar'],
    sizeLabel: 'Size',
    sizes: [{ label: 'Holds 250 g', price: 780 }],
    brew: [],
    availability: 'Sample: in stock',
  },
]

const byId = new Map(products.map((product) => [product.id, product]))
export const productById = (id: string) => byId.get(id)

export const collectionName = (id: CollectionId) => collections.find((c) => c.id === id)?.name ?? ''
export const countIn = (id: CollectionId) => products.filter((p) => p.collection === id).length

export type BrewMethod = {
  id: BrewId
  name: string
  image: ImageKey
  line: string
  description: string
  roast: string
  grind: string
  ratio: string
  products: string[]
}

export const brewMethods: BrewMethod[] = [
  {
    id: 'espresso',
    name: 'Espresso',
    image: 'brewEspresso',
    line: 'Short, rich and intense.',
    description: 'Hot water pushed through finely ground coffee under pressure. The base for a flat white, latte or cappuccino.',
    roast: 'Medium to dark',
    grind: 'Fine',
    ratio: 'About 1 : 2, coffee to liquid',
    products: ['long-evening', 'house-no-01', 'house-ground'],
  },
  {
    id: 'pour-over',
    name: 'Pour Over',
    image: 'brewPour',
    line: 'Slow, clear and bright.',
    description: 'Water poured by hand over coffee in a paper filter. It rewards patience with a clean, layered cup.',
    roast: 'Light to medium',
    grind: 'Medium',
    ratio: 'About 1 : 16',
    products: ['bright-side', 'origin-no-04', 'drip-form'],
  },
  {
    id: 'french-press',
    name: 'French Press',
    image: 'brewPress',
    line: 'Full, round and forgiving.',
    description: 'Coarse coffee steeped in hot water, then pressed. The easiest way to a heavy, comforting cup.',
    roast: 'Medium to dark',
    grind: 'Coarse',
    ratio: 'About 1 : 15, steep four minutes',
    products: ['slow-morning', 'press-no-01', 'easy-decaf'],
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    image: 'brewCold',
    line: 'Smooth, mellow and made ahead.',
    description: 'Coarse coffee steeped in cold water for many hours. Low in bitterness and lovely over ice.',
    roast: 'Medium to medium-dark',
    grind: 'Coarse',
    ratio: 'About 1 : 8, steep overnight',
    products: ['cold-brew-club', 'bright-side', 'press-no-01'],
  },
]

export const brewName = (id: BrewId) => brewMethods.find((b) => b.id === id)?.name ?? ''

export const formatBDT = (value: number) => `৳${value.toLocaleString('en-US')}`

/** The lowest price, shown on cards as "from". */
export const fromPrice = (product: Product) => Math.min(...product.sizes.map((s) => s.price))

/** Card defaults: the 250 g pack where offered, whole bean where offered. */
export const defaultSize = (product: Product) => (product.sizes.find((s) => s.label === '250 g') ?? product.sizes[0]).label
export const defaultGrind = (product: Product) =>
  product.grinds ? (product.grinds.includes('Whole Bean') ? 'Whole Bean' : product.grinds[0]) : undefined
