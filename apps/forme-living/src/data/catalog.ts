/**
 * FORME LIVING centralized product catalog — 31 fictional sample pieces across 6 categories.
 * All prices (BDT ৳), dimensions (cm), weights, assembly details, ratings and delivery estimates
 * are illustrative demonstration data only.
 */

export type CategorySlug = 'sofas-seating' | 'tables' | 'bedroom' | 'lighting' | 'storage' | 'decor'
export type RoomSlug = 'living-room' | 'dining-room' | 'bedroom' | 'home-office' | 'reading-corner'
export type StyleSlug =
  | 'contemporary-minimal'
  | 'warm-modern'
  | 'scandinavian-inspired'
  | 'organic-modern'
  | 'contemporary-classic'
  | 'quiet-luxury'
export type MaterialSlug =
  | 'oak'
  | 'walnut'
  | 'linen'
  | 'boucle'
  | 'travertine'
  | 'metal'
  | 'ceramic'
  | 'natural-fiber'

export type FinishOption = {
  code: string
  name: string
  hex: string
  /** Secondary accent (frame, leg, or shade tone) for dynamic SVG elevation art. */
  accentHex?: string
  group: 'Upholstery' | 'Timber' | 'Stone' | 'Metal' | 'Textile' | 'Ceramic'
  available: boolean
}

export type Dimensions = {
  width: number
  depth: number
  height: number
  diameter?: number
  seatHeight?: number
  seatDepth?: number
  armrestHeight?: number
  tabletopThickness?: number
  clearance?: number
  /** Illustrative sample weight in kg (assembled). */
  weightKg?: number
  /** Illustrative weight capacity note (sample only). */
  capacityNote?: string
  /** Illustrative packaged box dimensions (kept separate from assembled dimensions). */
  packaged: { width: number; depth: number; height: number; boxes: number }
}

export type ConfigOption = {
  label: string
  price: number
  widthOverride?: number
  depthOverride?: number
  heightOverride?: number
}

export type FurnitureShape =
  | 'sofa'
  | 'loveseat'
  | 'lounge-chair'
  | 'accent-chair'
  | 'bench'
  | 'dining-chair'
  | 'dining-table'
  | 'round-table'
  | 'side-table'
  | 'console'
  | 'desk'
  | 'bed'
  | 'bedside'
  | 'dresser'
  | 'floor-lamp'
  | 'table-lamp'
  | 'pendant'
  | 'wall-light'
  | 'shelving'
  | 'sideboard'
  | 'rug'
  | 'vase'
  | 'bowl'
  | 'cushion'
  | 'throw'

export type Product = {
  id: string
  slug: string
  name: string
  subtitle: string
  category: CategorySlug
  subcategory: string
  description: string
  long: string[]
  price: number
  previousPrice?: number
  configs: ConfigOption[]
  finishes: FinishOption[]
  materials: MaterialSlug[]
  styles: StyleSlug[]
  rooms: RoomSlug[]
  collections: string[]
  dimensions: Dimensions
  seatsCount?: number
  shapeType?: 'Rectangular' | 'Round' | 'Curved' | 'Modular'
  mountingType?: 'Floor' | 'Table' | 'Ceiling' | 'Wall'
  bedSize?: 'Queen & King' | 'Single / Companion'
  assembly: string
  care: string
  deliveryEstimate: string
  highlights: string[]
  specs: [string, string][]
  related: string[]
  tags: string[]
  featured?: boolean
  isNew?: boolean
  bestseller?: boolean
  /** Illustrative sample rating — not verified customer reviews. */
  rating?: { score: number; count: number }
  added: string
  shape: FurnitureShape
  tone: 'limestone' | 'ivory' | 'sand' | 'sage' | 'clay' | 'charcoal'
}

export const categories: Array<{
  slug: CategorySlug
  name: string
  short: string
  lead: string
  tone: string
}> = [
  {
    slug: 'sofas-seating',
    name: 'Sofas & Seating',
    short: 'Modular sofas, sculptural lounge chairs and timber benches proportioned for daily comfort.',
    lead: 'Generous seat depths, upright dining ergonomics and low-slung silhouettes upholstered in bouclé, linen and wool-look weaves.',
    tone: 'Soft upholstery & timber frames',
  },
  {
    slug: 'tables',
    name: 'Tables',
    short: 'Architectural dining tables, round stone coffee tables, consoles and writing desks.',
    lead: 'Balanced spans and grounded pedestals designed around everyday gathering, quiet reading and focused work.',
    tone: 'Oak, walnut & travertine finishes',
  },
  {
    slug: 'bedroom',
    name: 'Bedroom',
    short: 'Low upholstered beds, timber frames, bedside tables, dressers and storage benches.',
    lead: 'Restful proportions, breathable linen tones and calm storage forms tailored for quiet mornings.',
    tone: 'Restful proportions',
  },
  {
    slug: 'lighting',
    name: 'Lighting',
    short: 'Sculptural floor lamps, ceramic table lamps, pendants and architectural wall sconces.',
    lead: 'Warm diffused illumination across brushed bronze, matte ceramic and linen shades.',
    tone: '2700K warm ambient glow',
  },
  {
    slug: 'storage',
    name: 'Storage & Shelving',
    short: 'Modular open shelving, fluted sideboards, media cabinets and bookcases.',
    lead: 'Open bays and quiet closed storage calibrated to organise books, ceramics and living essentials.',
    tone: 'Clean architectural bays',
  },
  {
    slug: 'decor',
    name: 'Home Decor & Textiles',
    short: 'Textured rugs, matte stoneware vases, travertine-look bowls, cushions and throws.',
    lead: 'Tactile layers that anchor seating zones and soften stone and timber surfaces.',
    tone: 'Tactile final layers',
  },
]

const f = (
  code: string,
  name: string,
  hex: string,
  group: FinishOption['group'],
  accentHex = '#B28A61',
  available = true,
): FinishOption => ({ code, name, hex, group, accentHex, available })

const UPHOLSTERY_SOFT = [
  f('OAT', 'Oatmeal Bouclé', '#E9E2D6', 'Upholstery', '#B28A61'),
  f('LIN', 'Warm Linen', '#DCD2C3', 'Upholstery', '#72523D'),
  f('SAG', 'Muted Sage Weave', '#A5AC99', 'Upholstery', '#292B27'),
  f('CLY', 'Terracotta Clay', '#B9755C', 'Upholstery', '#72523D'),
  f('CHR', 'Charcoal Wool-Look', '#3D3F39', 'Upholstery', '#72523D', false),
]

const TIMBER_STD = [
  f('OAK', 'Natural White Oak', '#B28A61', 'Timber', '#8D6946'),
  f('WAL', 'Smoked Walnut', '#72523D', 'Timber', '#4E3728'),
  f('ASH', 'Soaped Ash', '#D6CBBE', 'Timber', '#AAA69E'),
]

const STONE_MIX = [
  f('TRV', 'Warm Travertine-Look', '#E4DACB', 'Stone', '#B28A61'),
  f('OAK', 'Natural White Oak', '#B28A61', 'Timber', '#8D6946'),
  f('WAL', 'Smoked Walnut', '#72523D', 'Timber', '#4E3728'),
]

const LAMP_FINISHES = [
  f('BRZ', 'Brushed Bronze', '#A68A68', 'Metal', '#F4EEE4'),
  f('CHR', 'Matte Charcoal', '#292B27', 'Metal', '#F4EEE4'),
  f('IVR', 'Chalk Ceramic', '#EAE4DA', 'Ceramic', '#D6CBBE'),
]

export const products: Product[] = [
  /* ================================================================ 01. SOFAS & SEATING */
  {
    id: 'arden-modular-sofa',
    slug: 'arden-modular-sofa',
    name: 'ARDEN',
    subtitle: 'Modular Three-Seater Sofa',
    category: 'sofas-seating',
    subcategory: 'Modular Sofa',
    description: 'Deep, architectural seating with softly rounded cushions and concealed solid-look oak plinth feet.',
    long: [
      'ARDEN anchors the living room with calm horizontal proportions: a generous 94 cm depth paired with supportive 43 cm seat height.',
      'Available in a compact three-seater footprint or extended chaise configuration, upholstered in sample bouclé, washed linen or sage wool-look weaves.',
    ],
    price: 128000,
    previousPrice: 142000,
    configs: [
      { label: 'Three-Seater (220 cm)', price: 128000 },
      { label: 'Three-Seater + Chaise (285 cm)', price: 168000, widthOverride: 285, depthOverride: 158 },
    ],
    finishes: UPHOLSTERY_SOFT,
    materials: ['boucle', 'linen', 'oak'],
    styles: ['contemporary-minimal', 'warm-modern', 'quiet-luxury'],
    rooms: ['living-room'],
    collections: ['quiet-form', 'living-edit'],
    dimensions: {
      width: 220,
      depth: 94,
      height: 82,
      seatHeight: 43,
      seatDepth: 60,
      armrestHeight: 64,
      clearance: 11,
      weightKg: 68,
      capacityNote: '3–4 sample seats',
      packaged: { width: 224, depth: 98, height: 72, boxes: 2 },
    },
    seatsCount: 3,
    shapeType: 'Modular',
    assembly: 'Two-person link bracket assembly (~20 min sample estimate).',
    care: 'Vacuum lightly with a soft brush nozzle; blot spills immediately with a clean damp cloth.',
    deliveryEstimate: 'Sample scheduled two-person room delivery (7–10 days demo estimate)',
    highlights: ['Modular three-seater or chaise layout', '60 cm lounge seat depth', '11 cm under-frame floor clearance'],
    specs: [
      ['Seating capacity', '3–4 seats (sample spec)'],
      ['Frame construction', 'Kiln-dried timber-look frame with oak feet'],
      ['Cushion feel', 'Medium-soft supportive foam & fibre wrap'],
      ['Packaged boxes', '2 cartons (224 × 98 × 72 cm)'],
    ],
    related: ['noma-coffee-table', 'luma-lounge-chair', 'soft-form-area-rug'],
    tags: ['sofa', 'modular', 'living room', 'boucle', 'linen', 'three seater'],
    featured: true,
    bestseller: true,
    rating: { score: 4.9, count: 142 },
    added: '2026-09-12',
    shape: 'sofa',
    tone: 'limestone',
  },
  {
    id: 'luma-lounge-chair',
    slug: 'luma-lounge-chair',
    name: 'LUMA',
    subtitle: 'Sculptural Lounge Chair',
    category: 'sofas-seating',
    subcategory: 'Lounge Chair',
    description: 'An architectural timber cradle holding a relaxed, deep-pitched cushion for reading corners.',
    long: [
      'LUMA pairs wide chamfered timber armrests with a reclined seat pitch tailored for unhurried reading.',
      'Its compact 78 × 82 cm footprint slips cleanly beside a sofa or beneath an arched floor lamp.',
    ],
    price: 48500,
    configs: [{ label: 'Standard Lounge', price: 48500 }],
    finishes: [
      f('OAT', 'Oak + Oatmeal Bouclé', '#E9E2D6', 'Upholstery', '#B28A61'),
      f('CLY', 'Walnut + Terracotta Linen', '#B9755C', 'Upholstery', '#72523D'),
      f('SAG', 'Oak + Muted Sage', '#A5AC99', 'Upholstery', '#B28A61'),
    ],
    materials: ['oak', 'walnut', 'boucle', 'linen'],
    styles: ['scandinavian-inspired', 'warm-modern', 'organic-modern'],
    rooms: ['living-room', 'reading-corner', 'bedroom'],
    collections: ['quiet-form', 'natural-edit', 'living-edit'],
    dimensions: {
      width: 78,
      depth: 82,
      height: 74,
      seatHeight: 40,
      seatDepth: 54,
      armrestHeight: 58,
      clearance: 21,
      weightKg: 19,
      packaged: { width: 82, depth: 86, height: 78, boxes: 1 },
    },
    seatsCount: 1,
    shapeType: 'Rectangular',
    assembly: 'Delivered assembled in one carton.',
    care: 'Dust timber frame with a dry microfibre cloth; spot clean upholstery.',
    deliveryEstimate: 'Sample parcel/room delivery (4–6 days demo estimate)',
    highlights: ['Wide sculptural timber armrests', 'Deep 54 cm seat pitch', 'Delivered fully assembled'],
    specs: [
      ['Seating capacity', '1 seat'],
      ['Frame', 'Natural oak or smoked walnut finish'],
      ['Seat height', '40 cm relaxed lounge pitch'],
    ],
    related: ['orbit-side-table', 'arc-floor-lamp', 'weave-textured-throw'],
    tags: ['chair', 'lounge chair', 'reading corner', 'oak', 'walnut', 'boucle'],
    featured: true,
    bestseller: true,
    rating: { score: 4.8, count: 96 },
    added: '2026-10-04',
    shape: 'lounge-chair',
    tone: 'sand',
  },
  {
    id: 'solen-accent-chair',
    slug: 'solen-accent-chair',
    name: 'SOLEN',
    subtitle: 'Upholstered Accent Chair',
    category: 'sofas-seating',
    subcategory: 'Accent Chair',
    description: 'Curved wrap-around backrest on slender charcoal or oak legs for living spaces and bedrooms.',
    long: [
      'SOLEN balances a gentle curved silhouette with a nimble 68 cm width that fits compact apartments effortlessly.',
    ],
    price: 36500,
    configs: [
      { label: 'Oak Legs', price: 36500 },
      { label: 'Brushed Metal Legs', price: 38000 },
    ],
    finishes: UPHOLSTERY_SOFT,
    materials: ['linen', 'boucle', 'metal'],
    styles: ['contemporary-minimal', 'contemporary-classic'],
    rooms: ['living-room', 'bedroom', 'reading-corner'],
    collections: ['living-edit', 'restful-room'],
    dimensions: {
      width: 68,
      depth: 72,
      height: 78,
      seatHeight: 44,
      seatDepth: 52,
      armrestHeight: 62,
      clearance: 24,
      weightKg: 14,
      packaged: { width: 72, depth: 76, height: 64, boxes: 1 },
    },
    seatsCount: 1,
    shapeType: 'Curved',
    assembly: 'Attach 4 legs with included hex key (~10 min).',
    care: 'Keep out of prolonged direct sunlight; blot spills gently.',
    deliveryEstimate: 'Sample boxed delivery (3–5 days demo estimate)',
    highlights: ['Compact 68 cm footprint', 'Wrap-around curved backrest', '24 cm airy leg clearance'],
    specs: [
      ['Seating capacity', '1 seat'],
      ['Backrest profile', 'Curved lumbar wrap'],
    ],
    related: ['mira-curved-loveseat', 'glow-table-lamp', 'cloud-cushion-set'],
    tags: ['accent chair', 'curved', 'bedroom', 'living room', 'compact'],
    isNew: true,
    rating: { score: 4.7, count: 54 },
    added: '2026-11-10',
    shape: 'accent-chair',
    tone: 'clay',
  },
  {
    id: 'mira-curved-loveseat',
    slug: 'mira-curved-loveseat',
    name: 'MIRA',
    subtitle: 'Curved Loveseat',
    category: 'sofas-seating',
    subcategory: 'Loveseat',
    description: 'An intimate 164 cm curved two-seater proportioned for smaller living rooms and studio suites.',
    long: [
      'MIRA softens straight architectural walls with a sweeping curved backrest and recessed timber plinth.',
    ],
    price: 94000,
    configs: [{ label: 'Compact Two-Seater (164 cm)', price: 94000 }],
    finishes: UPHOLSTERY_SOFT,
    materials: ['boucle', 'linen'],
    styles: ['organic-modern', 'quiet-luxury'],
    rooms: ['living-room', 'bedroom'],
    collections: ['quiet-form', 'living-edit'],
    dimensions: {
      width: 164,
      depth: 86,
      height: 78,
      seatHeight: 43,
      seatDepth: 56,
      armrestHeight: 68,
      clearance: 6,
      weightKg: 46,
      packaged: { width: 168, depth: 90, height: 76, boxes: 1 },
    },
    seatsCount: 2,
    shapeType: 'Curved',
    assembly: 'Delivered ready to place.',
    care: 'Brush bouclé softly with a garment brush along the nap.',
    deliveryEstimate: 'Sample scheduled delivery (7–10 days demo estimate)',
    highlights: ['Apartment-friendly 164 cm width', 'Sculpted continuous back', 'Two generous seats'],
    specs: [
      ['Seating capacity', '2 seats'],
      ['Base', 'Recessed dark timber plinth'],
    ],
    related: ['noma-coffee-table', 'solen-accent-chair', 'terra-ceramic-vase'],
    tags: ['loveseat', 'sofa', 'two seater', 'small space', 'curved'],
    rating: { score: 4.8, count: 41 },
    added: '2026-08-19',
    shape: 'loveseat',
    tone: 'ivory',
  },
  {
    id: 'ellis-dining-bench',
    slug: 'ellis-dining-bench',
    name: 'ELLIS',
    subtitle: 'Minimal Dining Bench',
    category: 'sofas-seating',
    subcategory: 'Dining Bench',
    description: 'Slender solid-look timber dining bench that tucks neatly beneath the ATELIER dining table.',
    long: [
      'Designed specifically to clear dining table aprons and slide cleanly underneath when not in use.',
    ],
    price: 29500,
    configs: [
      { label: '160 cm (Seats 2–3)', price: 29500 },
      { label: '190 cm (Seats 3–4)', price: 34500, widthOverride: 190 },
    ],
    finishes: TIMBER_STD,
    materials: ['oak', 'walnut'],
    styles: ['scandinavian-inspired', 'contemporary-minimal'],
    rooms: ['dining-room', 'bedroom'],
    collections: ['natural-edit', 'dining-edit'],
    dimensions: {
      width: 160,
      depth: 42,
      height: 45,
      seatHeight: 45,
      clearance: 40,
      weightKg: 16,
      packaged: { width: 165, depth: 46, height: 14, boxes: 1 },
    },
    seatsCount: 3,
    shapeType: 'Rectangular',
    assembly: 'Attach trestle legs (~15 min).',
    care: 'Wipe with a lightly dampened cloth and dry immediately.',
    deliveryEstimate: 'Sample boxed delivery (3–5 days demo estimate)',
    highlights: ['Tucks beneath 210 cm dining tables', 'Chamfered edge detail', 'Optional upholstered seat pad compatible'],
    specs: [
      ['Seating capacity', '2–3 seats (160 cm)'],
      ['Material', 'Oak, walnut or ash finish'],
    ],
    related: ['atelier-dining-table', 'kora-dining-chair', 'forma-pendant-light'],
    tags: ['bench', 'dining bench', 'oak', 'walnut', 'hallway'],
    rating: { score: 4.6, count: 38 },
    added: '2026-07-11',
    shape: 'bench',
    tone: 'sand',
  },
  {
    id: 'kora-dining-chair',
    slug: 'kora-dining-chair',
    name: 'KORA',
    subtitle: 'Timber Dining Chair',
    category: 'sofas-seating',
    subcategory: 'Dining Chair',
    description: 'Steam-bent timber backrest and sculpted seat for long dinners or quiet desk work.',
    long: [
      'Lightweight yet steady, KORA pairs naturally with the ATELIER dining table and LINEA writing desk.',
    ],
    price: 18500,
    configs: [
      { label: 'Single Chair', price: 18500 },
      { label: 'Set of 2 Chairs', price: 36000 },
    ],
    finishes: TIMBER_STD,
    materials: ['oak', 'walnut'],
    styles: ['scandinavian-inspired', 'warm-modern'],
    rooms: ['dining-room', 'home-office'],
    collections: ['dining-edit', 'workspace-edit', 'natural-edit'],
    dimensions: {
      width: 52,
      depth: 54,
      height: 79,
      seatHeight: 46,
      seatDepth: 44,
      clearance: 42,
      weightKg: 6.2,
      packaged: { width: 58, depth: 60, height: 84, boxes: 1 },
    },
    seatsCount: 1,
    shapeType: 'Curved',
    assembly: 'Delivered fully assembled.',
    care: 'Dust gently; wipe spills promptly.',
    deliveryEstimate: 'Sample boxed delivery (3–5 days demo estimate)',
    highlights: ['Ergonomic curved backrest', '46 cm standard dining seat height', 'Stacks up to 3 high'],
    specs: [
      ['Weight', '6.2 kg (sample)'],
      ['Seat height', '46 cm'],
    ],
    related: ['atelier-dining-table', 'ellis-dining-bench', 'linea-writing-desk'],
    tags: ['dining chair', 'chair', 'oak', 'walnut', 'desk chair'],
    bestseller: true,
    rating: { score: 4.8, count: 118 },
    added: '2026-05-22',
    shape: 'dining-chair',
    tone: 'limestone',
  },

  /* ================================================================ 02. TABLES */
  {
    id: 'atelier-dining-table',
    slug: 'atelier-dining-table',
    name: 'ATELIER',
    subtitle: 'Oak Dining Table',
    category: 'tables',
    subcategory: 'Dining Table',
    description: 'Generous architectural dining table with chamfered edges and recessed cylindrical legs.',
    long: [
      'ATELIER gives legroom priority: its recessed legs allow six to eight chairs or a dining bench without corner obstruction.',
    ],
    price: 89000,
    configs: [
      { label: '210 × 95 cm (Seats 6–8)', price: 89000 },
      { label: '240 × 100 cm (Seats 8–10)', price: 104000, widthOverride: 240, depthOverride: 100 },
    ],
    finishes: TIMBER_STD,
    materials: ['oak', 'walnut'],
    styles: ['contemporary-minimal', 'scandinavian-inspired', 'warm-modern'],
    rooms: ['dining-room'],
    collections: ['quiet-form', 'natural-edit', 'dining-edit'],
    dimensions: {
      width: 210,
      depth: 95,
      height: 75,
      tabletopThickness: 3.5,
      clearance: 67,
      weightKg: 62,
      capacityNote: '6–8 sample dining seats',
      packaged: { width: 218, depth: 102, height: 18, boxes: 2 },
    },
    seatsCount: 6,
    shapeType: 'Rectangular',
    assembly: 'Two-person leg bolt assembly (~25 min).',
    care: 'Use coasters and trivets; wipe dry after meals.',
    deliveryEstimate: 'Sample scheduled delivery (7–10 days demo estimate)',
    highlights: ['67 cm under-apron knee clearance', '3.5 cm chamfered tabletop', 'Seats 6–8 in 210 cm span'],
    specs: [
      ['Tabletop thickness', '3.5 cm'],
      ['Under-apron clearance', '67 cm'],
      ['Seating estimate', '6–8 seats (210 cm)'],
    ],
    related: ['kora-dining-chair', 'ellis-dining-bench', 'forma-pendant-light'],
    tags: ['dining table', 'table', 'oak', 'walnut', 'dining room'],
    featured: true,
    bestseller: true,
    rating: { score: 4.9, count: 87 },
    added: '2026-06-15',
    shape: 'dining-table',
    tone: 'sand',
  },
  {
    id: 'noma-coffee-table',
    slug: 'noma-coffee-table',
    name: 'NOMA',
    subtitle: 'Round Coffee Table',
    category: 'tables',
    subcategory: 'Coffee Table',
    description: 'Low-profile 95 cm round coffee table resting on three balanced sculptural legs.',
    long: [
      'A round 95 cm silhouette keeps living-room circulation open around modular sofas while offering generous surface area for books and ceramic trays.',
    ],
    price: 42000,
    configs: [
      { label: '95 cm Diameter', price: 42000 },
      { label: '110 cm Diameter', price: 49500, widthOverride: 110, depthOverride: 110 },
    ],
    finishes: STONE_MIX,
    materials: ['travertine', 'oak', 'walnut'],
    styles: ['organic-modern', 'warm-modern', 'quiet-luxury'],
    rooms: ['living-room'],
    collections: ['quiet-form', 'natural-edit', 'living-edit'],
    dimensions: {
      width: 95,
      depth: 95,
      height: 36,
      diameter: 95,
      tabletopThickness: 3,
      clearance: 31,
      weightKg: 28,
      packaged: { width: 102, depth: 102, height: 16, boxes: 1 },
    },
    shapeType: 'Round',
    assembly: 'Screw-in pillar legs (~10 min).',
    care: 'Wipe stone-look and timber tops with a soft dry or lightly damp cloth.',
    deliveryEstimate: 'Sample boxed delivery (4–6 days demo estimate)',
    highlights: ['Circulation-friendly round footprint', '36 cm low lounge height', 'Travertine-look or timber tops'],
    specs: [
      ['Diameter', '95 cm'],
      ['Height', '36 cm'],
    ],
    related: ['arden-modular-sofa', 'still-decorative-bowl', 'soft-form-area-rug'],
    tags: ['coffee table', 'round', 'travertine', 'oak', 'living room'],
    featured: true,
    rating: { score: 4.8, count: 73 },
    added: '2026-09-20',
    shape: 'round-table',
    tone: 'limestone',
  },
  {
    id: 'orbit-side-table',
    slug: 'orbit-side-table',
    name: 'ORBIT',
    subtitle: 'Sculptural Side Table',
    category: 'tables',
    subcategory: 'Side Table',
    description: 'Compact 44 cm pedestal side table that pairs cleanly beside lounge chairs or low sofas.',
    long: [
      'Crafted as a monolithic drum-and-disc accent table that acts equally well as a plant plinth or tea stand.',
    ],
    price: 21500,
    configs: [{ label: '44 cm Diameter', price: 21500 }],
    finishes: [
      f('TRV', 'Warm Travertine-Look', '#E4DACB', 'Stone', '#AAA69E'),
      f('BRZ', 'Brushed Bronze', '#A68A68', 'Metal', '#72523D'),
      f('WAL', 'Smoked Walnut', '#72523D', 'Timber', '#4E3728'),
    ],
    materials: ['travertine', 'metal', 'walnut'],
    styles: ['contemporary-minimal', 'quiet-luxury'],
    rooms: ['living-room', 'bedroom', 'reading-corner'],
    collections: ['quiet-form', 'natural-edit'],
    dimensions: {
      width: 44,
      depth: 44,
      height: 50,
      diameter: 44,
      tabletopThickness: 2.5,
      weightKg: 12,
      packaged: { width: 50, depth: 50, height: 56, boxes: 1 },
    },
    shapeType: 'Round',
    assembly: 'Delivered ready to place.',
    care: 'Wipe with a soft dry cloth.',
    deliveryEstimate: 'Sample parcel delivery (3–5 days demo estimate)',
    highlights: ['Compact 44 cm footprint', '50 cm arm-reach height', 'Zero assembly required'],
    specs: [
      ['Diameter', '44 cm'],
      ['Height', '50 cm'],
    ],
    related: ['luma-lounge-chair', 'arc-floor-lamp', 'terra-ceramic-vase'],
    tags: ['side table', 'end table', 'plinth', 'travertine', 'bronze'],
    isNew: true,
    rating: { score: 4.7, count: 48 },
    added: '2026-11-18',
    shape: 'side-table',
    tone: 'ivory',
  },
  {
    id: 'aurel-console-table',
    slug: 'aurel-console-table',
    name: 'AUREL',
    subtitle: 'Console Table',
    category: 'tables',
    subcategory: 'Console Table',
    description: 'Slender 36 cm deep hallway or sofa-back console with architectural twin uprights.',
    long: [
      'AUREL adds a calm display ledge to narrow corridors or behind open-plan sofas without crowding walkways.',
    ],
    price: 38000,
    configs: [{ label: '140 × 36 cm', price: 38000 }],
    finishes: TIMBER_STD,
    materials: ['oak', 'walnut'],
    styles: ['contemporary-minimal', 'contemporary-classic'],
    rooms: ['living-room', 'dining-room'],
    collections: ['natural-edit', 'living-edit'],
    dimensions: {
      width: 140,
      depth: 36,
      height: 78,
      tabletopThickness: 3,
      clearance: 70,
      weightKg: 21,
      packaged: { width: 146, depth: 42, height: 14, boxes: 1 },
    },
    shapeType: 'Rectangular',
    assembly: 'Simple leg attachment (~15 min).',
    care: 'Dust regularly with a dry cloth.',
    deliveryEstimate: 'Sample boxed delivery (4–6 days demo estimate)',
    highlights: ['Slim 36 cm hallway depth', '70 cm open lower clearance', 'Matches ATELIER timber tones'],
    specs: [
      ['Depth', '36 cm slim profile'],
      ['Clearance', '70 cm'],
    ],
    related: ['glow-table-lamp', 'terra-ceramic-vase', 'still-decorative-bowl'],
    tags: ['console', 'hallway', 'entryway', 'oak', 'slim'],
    rating: { score: 4.6, count: 31 },
    added: '2026-07-02',
    shape: 'console',
    tone: 'sand',
  },
  {
    id: 'linea-writing-desk',
    slug: 'linea-writing-desk',
    name: 'LINEA',
    subtitle: 'Minimal Writing Desk',
    category: 'tables',
    subcategory: 'Writing Desk',
    description: 'Clean 138 cm worktable with concealed rear cable recess and tactile bevelled drawer.',
    long: [
      'Designed for home offices that share space with bedrooms or living rooms — calm, uncluttered and free of visual hardware.',
    ],
    price: 54000,
    configs: [
      { label: '138 × 65 cm', price: 54000 },
      { label: '160 × 70 cm', price: 62500, widthOverride: 160, depthOverride: 70 },
    ],
    finishes: [
      f('OAK', 'Natural White Oak', '#B28A61', 'Timber', '#292B27'),
      f('WAL', 'Smoked Walnut', '#72523D', 'Timber', '#A68A68'),
    ],
    materials: ['oak', 'walnut', 'metal'],
    styles: ['contemporary-minimal', 'scandinavian-inspired'],
    rooms: ['home-office', 'bedroom'],
    collections: ['workspace-edit', 'quiet-form'],
    dimensions: {
      width: 138,
      depth: 65,
      height: 74,
      tabletopThickness: 2.8,
      clearance: 64,
      weightKg: 31,
      packaged: { width: 144, depth: 71, height: 16, boxes: 1 },
    },
    shapeType: 'Rectangular',
    assembly: 'Attach metal frame legs (~20 min).',
    care: 'Use a desk mat under mice or heavy stationery; wipe dry.',
    deliveryEstimate: 'Sample boxed delivery (4–6 days demo estimate)',
    highlights: ['Concealed rear cable channel', 'Soft-close shallow drawer', '64 cm ergonomic knee clearance'],
    specs: [
      ['Knee clearance', '64 cm'],
      ['Surface', '138 × 65 cm work area'],
    ],
    related: ['lune-desk-lamp', 'kora-dining-chair', 'grid-modular-shelving'],
    tags: ['desk', 'writing desk', 'home office', 'study', 'oak'],
    bestseller: true,
    rating: { score: 4.8, count: 67 },
    added: '2026-08-29',
    shape: 'desk',
    tone: 'limestone',
  },

  /* ================================================================ 03. BEDROOM */
  {
    id: 'sora-upholstered-bed',
    slug: 'sora-upholstered-bed',
    name: 'SORA',
    subtitle: 'Upholstered Bed',
    category: 'bedroom',
    subcategory: 'Upholstered Bed',
    description: 'Low-slung architectural bed with tailored linen headboard and softened corner rails.',
    long: [
      'SORA centres the bedroom with an enveloping upholstered frame and 102 cm headboard height ideal for reading upright.',
    ],
    price: 112000,
    configs: [
      { label: 'Queen (174 × 218 cm)', price: 112000 },
      { label: 'King (204 × 218 cm)', price: 129000, widthOverride: 204 },
    ],
    finishes: UPHOLSTERY_SOFT.slice(0, 4),
    materials: ['linen', 'boucle', 'oak'],
    styles: ['warm-modern', 'quiet-luxury', 'contemporary-minimal'],
    rooms: ['bedroom'],
    collections: ['restful-room', 'quiet-form'],
    dimensions: {
      width: 174,
      depth: 218,
      height: 102,
      clearance: 16,
      weightKg: 74,
      packaged: { width: 215, depth: 108, height: 34, boxes: 3 },
    },
    bedSize: 'Queen & King',
    assembly: 'Two-person rail & slat assembly (~35 min).',
    care: 'Vacuum upholstered headboard gently with soft attachment.',
    deliveryEstimate: 'Sample scheduled delivery (7–10 days demo estimate)',
    highlights: ['Removable sample slat base', 'Queen & King sizes', '16 cm under-bed clearance'],
    specs: [
      ['Headboard height', '102 cm'],
      ['Under-bed clearance', '16 cm'],
      ['Compatible mattress', 'Queen 160 × 200 / King 180 × 200 cm (sample)'],
    ],
    related: ['haven-bedside-table', 'glow-table-lamp', 'alto-storage-bench'],
    tags: ['bed', 'upholstered bed', 'bedroom', 'linen', 'queen', 'king'],
    featured: true,
    bestseller: true,
    rating: { score: 4.9, count: 91 },
    added: '2026-07-24',
    shape: 'bed',
    tone: 'sage',
  },
  {
    id: 'haven-bedside-table',
    slug: 'haven-bedside-table',
    name: 'HAVEN',
    subtitle: 'Bedside Table',
    category: 'bedroom',
    subcategory: 'Nightstand',
    description: 'Clean timber cube bedside table with one soft-close drawer and lower book niche.',
    long: [
      'Sized at 48 cm wide and 52 cm tall so lamps, carafes and reading sit comfortably at mattress height.',
    ],
    price: 26500,
    configs: [{ label: '48 × 42 × 52 cm', price: 26500 }],
    finishes: TIMBER_STD,
    materials: ['oak', 'walnut'],
    styles: ['scandinavian-inspired', 'warm-modern'],
    rooms: ['bedroom'],
    collections: ['restful-room', 'natural-edit'],
    dimensions: {
      width: 48,
      depth: 42,
      height: 52,
      clearance: 12,
      weightKg: 15,
      packaged: { width: 54, depth: 48, height: 58, boxes: 1 },
    },
    bedSize: 'Single / Companion',
    assembly: 'Delivered assembled.',
    care: 'Use coasters for water glasses; wipe dry.',
    deliveryEstimate: 'Sample boxed delivery (3–5 days demo estimate)',
    highlights: ['Soft-close concealed drawer', 'Open lower shelf for books', 'Delivered ready to place'],
    specs: [
      ['Dimensions', '48 × 42 × 52 cm'],
      ['Drawer runners', 'Concealed soft-close sample tracks'],
    ],
    related: ['sora-upholstered-bed', 'glow-table-lamp', 'halo-wall-light'],
    tags: ['bedside table', 'nightstand', 'bedroom', 'oak', 'storage'],
    rating: { score: 4.7, count: 64 },
    added: '2026-06-28',
    shape: 'bedside',
    tone: 'limestone',
  },
  {
    id: 'eira-bed-frame',
    slug: 'eira-bed-frame',
    name: 'EIRA',
    subtitle: 'Minimal Bed Frame',
    category: 'bedroom',
    subcategory: 'Timber Bed',
    description: 'Slender solid-look timber bed frame with angled headboard slats and airy leg profile.',
    long: [
      'EIRA brings lightness to smaller bedrooms with a 20 cm under-bed clearance and slim 168 cm Queen width.',
    ],
    price: 96000,
    configs: [
      { label: 'Queen (168 × 212 cm)', price: 96000 },
      { label: 'King (198 × 212 cm)', price: 112000, widthOverride: 198 },
    ],
    finishes: TIMBER_STD,
    materials: ['oak', 'walnut'],
    styles: ['scandinavian-inspired', 'contemporary-minimal'],
    rooms: ['bedroom'],
    collections: ['restful-room', 'natural-edit'],
    dimensions: {
      width: 168,
      depth: 212,
      height: 94,
      clearance: 20,
      weightKg: 54,
      packaged: { width: 214, depth: 48, height: 24, boxes: 2 },
    },
    bedSize: 'Queen & King',
    assembly: 'Two-person assembly (~30 min).',
    care: 'Dust timber frame regularly.',
    deliveryEstimate: 'Sample scheduled delivery (5–8 days demo estimate)',
    highlights: ['Airy 20 cm under-frame clearance', 'Angled backrest pitch', 'Queen & King spans'],
    specs: [
      ['Headboard height', '94 cm'],
      ['Clearance', '20 cm'],
    ],
    related: ['haven-bedside-table', 'noor-bedroom-dresser', 'soft-form-area-rug'],
    tags: ['bed frame', 'timber bed', 'oak', 'walnut', 'bedroom'],
    isNew: true,
    rating: { score: 4.7, count: 36 },
    added: '2026-11-01',
    shape: 'bed',
    tone: 'sand',
  },
  {
    id: 'noor-bedroom-dresser',
    slug: 'noor-bedroom-dresser',
    name: 'NOOR',
    subtitle: 'Bedroom Dresser',
    category: 'bedroom',
    subcategory: 'Dresser',
    description: 'Six-drawer wide chest of drawers with finger-pull bevels and calm vertical proportion.',
    long: [
      'NOOR offers generous folded garment storage across six smooth-gliding drawers without protruding handles.',
    ],
    price: 78500,
    configs: [{ label: '6-Drawer Wide (150 cm)', price: 78500 }],
    finishes: [
      ...TIMBER_STD.slice(0, 2),
      f('SAG', 'Muted Sage Matte', '#A5AC99', 'Timber', '#72523D'),
    ],
    materials: ['oak', 'walnut'],
    styles: ['contemporary-minimal', 'warm-modern'],
    rooms: ['bedroom'],
    collections: ['restful-room'],
    dimensions: {
      width: 150,
      depth: 48,
      height: 82,
      clearance: 16,
      weightKg: 58,
      packaged: { width: 156, depth: 54, height: 74, boxes: 1 },
    },
    bedSize: 'Single / Companion',
    assembly: 'Attach feet; anti-tip wall strap included (sample safety note).',
    care: 'Wipe with a clean damp cloth and dry.',
    deliveryEstimate: 'Sample scheduled delivery (7–10 days demo estimate)',
    highlights: ['Six spacious drawers', 'Handle-free chamfered pulls', 'Includes sample wall-anchor kit'],
    specs: [
      ['Drawers', '6 equal-depth drawers'],
      ['Safety note', 'Wall anchoring recommended for tall/wide storage'],
    ],
    related: ['sora-upholstered-bed', 'haven-bedside-table', 'still-decorative-bowl'],
    tags: ['dresser', 'chest of drawers', 'bedroom', 'storage', 'oak'],
    rating: { score: 4.8, count: 44 },
    added: '2026-08-05',
    shape: 'dresser',
    tone: 'ivory',
  },
  {
    id: 'alto-storage-bench',
    slug: 'alto-storage-bench',
    name: 'ALTO',
    subtitle: 'Storage Bench',
    category: 'bedroom',
    subcategory: 'Storage Bench',
    description: 'Upholstered end-of-bed bench opening to a lined linen & throw compartment.',
    long: [
      'Pairs naturally at the foot of SORA or EIRA beds while doubling as tucked-away bedding storage.',
    ],
    price: 34500,
    configs: [{ label: '132 × 44 cm', price: 34500 }],
    finishes: UPHOLSTERY_SOFT.slice(0, 4),
    materials: ['linen', 'boucle', 'oak'],
    styles: ['warm-modern', 'quiet-luxury'],
    rooms: ['bedroom', 'living-room'],
    collections: ['restful-room', 'living-edit'],
    dimensions: {
      width: 132,
      depth: 44,
      height: 46,
      seatHeight: 46,
      clearance: 14,
      weightKg: 24,
      packaged: { width: 138, depth: 48, height: 38, boxes: 1 },
    },
    seatsCount: 2,
    bedSize: 'Single / Companion',
    assembly: 'Screw in 4 oak legs (~10 min).',
    care: 'Spot clean upholstery with mild soap solution.',
    deliveryEstimate: 'Sample boxed delivery (4–6 days demo estimate)',
    highlights: ['Soft-close hinged lid', 'Fits Queen & King bed ends', 'Concealed linen storage'],
    specs: [
      ['Interior depth', '22 cm sample storage bay'],
      ['Seat height', '46 cm'],
    ],
    related: ['sora-upholstered-bed', 'weave-textured-throw', 'cloud-cushion-set'],
    tags: ['bench', 'storage bench', 'bedroom', 'linen', 'end of bed'],
    rating: { score: 4.7, count: 29 },
    added: '2026-09-02',
    shape: 'bench',
    tone: 'limestone',
  },

  /* ================================================================ 04. LIGHTING */
  {
    id: 'arc-floor-lamp',
    slug: 'arc-floor-lamp',
    name: 'ARC',
    subtitle: 'Sculptural Floor Lamp',
    category: 'lighting',
    subcategory: 'Floor Lamp',
    description: 'Balanced slender arc with weighted stone-look base and warm diffused dome shade.',
    long: [
      'ARC reaches gracefully over a sofa corner or lounge chair without occupying ceiling wiring.',
    ],
    price: 31000,
    configs: [{ label: '168 cm Tall', price: 31000 }],
    finishes: LAMP_FINISHES.slice(0, 2),
    materials: ['metal', 'travertine'],
    styles: ['contemporary-minimal', 'warm-modern', 'quiet-luxury'],
    rooms: ['living-room', 'reading-corner'],
    collections: ['quiet-form', 'living-edit'],
    dimensions: {
      width: 42,
      depth: 42,
      height: 168,
      diameter: 34,
      weightKg: 11.5,
      packaged: { width: 140, depth: 44, height: 22, boxes: 1 },
    },
    mountingType: 'Floor',
    assembly: '2-piece stem screw assembly (~10 min).',
    care: 'Unplug before dusting with a dry soft cloth.',
    deliveryEstimate: 'Sample boxed delivery (3–5 days demo estimate)',
    highlights: ['Weighted base for stability', 'Warm 2700K LED sample bulb spec', 'Foot dimmer switch'],
    specs: [
      ['Light source (sample)', 'Integrated or E27 2700K warm LED'],
      ['Cord length', '240 cm fabric-braided cord'],
    ],
    related: ['luma-lounge-chair', 'arden-modular-sofa', 'orbit-side-table'],
    tags: ['floor lamp', 'lighting', 'lamp', 'bronze', 'reading corner'],
    featured: true,
    bestseller: true,
    rating: { score: 4.8, count: 79 },
    added: '2026-06-10',
    shape: 'floor-lamp',
    tone: 'charcoal',
  },
  {
    id: 'glow-table-lamp',
    slug: 'glow-table-lamp',
    name: 'GLOW',
    subtitle: 'Table Lamp',
    category: 'lighting',
    subcategory: 'Table Lamp',
    description: 'Sculpted matte stoneware base topped by a wide oatmeal linen drum shade.',
    long: [
      'Throws a gentle downward pool of light across bedside tables, consoles and sideboards.',
    ],
    price: 16500,
    configs: [{ label: '44 cm Tall', price: 16500 }],
    finishes: [
      f('IVR', 'Chalk Stoneware', '#EAE4DA', 'Ceramic', '#F4EEE4'),
      f('CLY', 'Terracotta Ceramic', '#B9755C', 'Ceramic', '#F4EEE4'),
      f('BRZ', 'Warm Bronze', '#A68A68', 'Metal', '#F4EEE4'),
    ],
    materials: ['ceramic', 'linen'],
    styles: ['organic-modern', 'warm-modern', 'scandinavian-inspired'],
    rooms: ['living-room', 'bedroom', 'home-office', 'reading-corner'],
    collections: ['natural-edit', 'restful-room'],
    dimensions: {
      width: 30,
      depth: 30,
      height: 44,
      diameter: 30,
      weightKg: 3.4,
      packaged: { width: 36, depth: 36, height: 48, boxes: 1 },
    },
    mountingType: 'Table',
    assembly: 'Place shade onto harp ring (~2 min).',
    care: 'Dust shade with a lint roller; wipe ceramic dry.',
    deliveryEstimate: 'Sample parcel delivery (2–4 days demo estimate)',
    highlights: ['Tactile ceramic base', 'Diffused linen shade', 'Fits 48 cm bedside tables'],
    specs: [
      ['Shade diameter', '30 cm'],
      ['Light source (sample)', 'E27 2700K warm LED'],
    ],
    related: ['haven-bedside-table', 'aurel-console-table', 'sora-upholstered-bed'],
    tags: ['table lamp', 'ceramic lamp', 'bedroom', 'lighting'],
    bestseller: true,
    rating: { score: 4.9, count: 105 },
    added: '2026-05-14',
    shape: 'table-lamp',
    tone: 'ivory',
  },
  {
    id: 'forma-pendant-light',
    slug: 'forma-pendant-light',
    name: 'FORMA',
    subtitle: 'Pendant Light',
    category: 'lighting',
    subcategory: 'Pendant Light',
    description: 'Wide 46 cm architectural dome pendant casting glare-free light over dining tables.',
    long: [
      'A matte interior reflector directs warm light cleanly onto the tabletop below without shining into seated guests’ eyes.',
    ],
    price: 24000,
    configs: [
      { label: '46 cm Shade', price: 24000 },
      { label: '60 cm Statement Shade', price: 31500, widthOverride: 60, depthOverride: 60 },
    ],
    finishes: LAMP_FINISHES,
    materials: ['metal', 'ceramic'],
    styles: ['contemporary-minimal', 'scandinavian-inspired'],
    rooms: ['dining-room', 'living-room'],
    collections: ['dining-edit', 'quiet-form'],
    dimensions: {
      width: 46,
      depth: 46,
      height: 28,
      diameter: 46,
      weightKg: 3.8,
      packaged: { width: 52, depth: 52, height: 34, boxes: 1 },
    },
    mountingType: 'Ceiling',
    assembly: 'Requires qualified electrical ceiling drop installation (sample note).',
    care: 'Wipe exterior gently with a dry cloth.',
    deliveryEstimate: 'Sample parcel delivery (3–5 days demo estimate)',
    highlights: ['Anti-glare interior diffuser', 'Adjustable 180 cm drop cord', 'Proportioned for dining tables'],
    specs: [
      ['Shade diameter', '46 cm'],
      ['Drop cable', 'Up to 180 cm adjustable'],
    ],
    related: ['atelier-dining-table', 'kora-dining-chair', 'still-decorative-bowl'],
    tags: ['pendant', 'ceiling light', 'dining room', 'lighting'],
    rating: { score: 4.7, count: 47 },
    added: '2026-07-19',
    shape: 'pendant',
    tone: 'sand',
  },
  {
    id: 'halo-wall-light',
    slug: 'halo-wall-light',
    name: 'HALO',
    subtitle: 'Wall Light',
    category: 'lighting',
    subcategory: 'Wall Sconce',
    description: 'Circular architectural sconce that washes surrounding plaster with a soft indirect halo.',
    long: [
      'Ideal in pairs flanking a headboard or along a quiet hallway wall.',
    ],
    price: 13500,
    configs: [{ label: '26 cm Disc', price: 13500 }],
    finishes: LAMP_FINISHES,
    materials: ['metal', 'ceramic'],
    styles: ['contemporary-minimal', 'quiet-luxury'],
    rooms: ['bedroom', 'living-room', 'reading-corner'],
    collections: ['quiet-form', 'restful-room'],
    dimensions: {
      width: 26,
      depth: 14,
      height: 26,
      diameter: 26,
      weightKg: 1.9,
      packaged: { width: 32, depth: 18, height: 32, boxes: 1 },
    },
    mountingType: 'Wall',
    assembly: 'Wall plate mounting (plug-in cord or hardwire sample option).',
    care: 'Dust dry only.',
    deliveryEstimate: 'Sample parcel delivery (2–4 days demo estimate)',
    highlights: ['Indirect glare-free wall wash', 'Compact 14 cm wall projection', 'Warm 2700K LED spec'],
    specs: [
      ['Projection', '14 cm'],
      ['Diameter', '26 cm'],
    ],
    related: ['sora-upholstered-bed', 'haven-bedside-table', 'arc-floor-lamp'],
    tags: ['wall light', 'sconce', 'bedroom', 'hallway', 'minimal'],
    isNew: true,
    rating: { score: 4.8, count: 32 },
    added: '2026-11-15',
    shape: 'wall-light',
    tone: 'limestone',
  },
  {
    id: 'lune-desk-lamp',
    slug: 'lune-desk-lamp',
    name: 'LUNE',
    subtitle: 'Minimal Desk Lamp',
    category: 'lighting',
    subcategory: 'Task Lamp',
    description: 'Pivoting architectural task shade casting focused, warm illumination over worktables.',
    long: [
      'Proportioned with a compact 18 cm base footprint so notebooks and keyboards keep generous room.',
    ],
    price: 14800,
    configs: [{ label: '42 cm Task Lamp', price: 14800 }],
    finishes: [
      f('BRZ', 'Brushed Bronze', '#A68A68', 'Metal', '#72523D'),
      f('CHR', 'Matte Charcoal', '#292B27', 'Metal', '#292B27'),
      f('SAG', 'Muted Sage Powder-Coat', '#A5AC99', 'Metal', '#465548'),
    ],
    materials: ['metal'],
    styles: ['contemporary-minimal', 'scandinavian-inspired'],
    rooms: ['home-office', 'reading-corner'],
    collections: ['workspace-edit'],
    dimensions: {
      width: 24,
      depth: 18,
      height: 42,
      weightKg: 2.3,
      packaged: { width: 28, depth: 22, height: 46, boxes: 1 },
    },
    mountingType: 'Table',
    assembly: 'Delivered ready to plug in.',
    care: 'Wipe with a dry microfibre cloth.',
    deliveryEstimate: 'Sample parcel delivery (2–4 days demo estimate)',
    highlights: ['Swivelling shade head', 'Touch dimmer on base', 'Small 18 cm footprint'],
    specs: [
      ['Height', '42 cm'],
      ['Switch', 'Base touch dimmer (3 levels)'],
    ],
    related: ['linea-writing-desk', 'kora-dining-chair', 'north-open-bookcase'],
    tags: ['desk lamp', 'task light', 'home office', 'study'],
    rating: { score: 4.6, count: 43 },
    added: '2026-08-11',
    shape: 'table-lamp',
    tone: 'sage',
  },

  /* ================================================================ 05. STORAGE & SHELVING */
  {
    id: 'grid-modular-shelving',
    slug: 'grid-modular-shelving',
    name: 'GRID',
    subtitle: 'Modular Shelving',
    category: 'storage',
    subcategory: 'Modular Shelving',
    description: 'Two-bay architectural shelving combining slender metal uprights with wide oak shelves.',
    long: [
      'GRID structures books, ceramic vessels and storage baskets cleanly without visual bulk.',
    ],
    price: 69000,
    configs: [
      { label: 'Double Bay (160 cm)', price: 69000 },
      { label: 'Single Bay (84 cm)', price: 42000, widthOverride: 84 },
    ],
    finishes: [
      f('OAK', 'Oak + Charcoal Uprights', '#B28A61', 'Timber', '#292B27'),
      f('WAL', 'Walnut + Bronze Uprights', '#72523D', 'Timber', '#A68A68'),
      f('SAG', 'Oak + Muted Sage Uprights', '#B28A61', 'Timber', '#465548'),
    ],
    materials: ['oak', 'walnut', 'metal'],
    styles: ['contemporary-minimal', 'scandinavian-inspired'],
    rooms: ['living-room', 'home-office', 'reading-corner'],
    collections: ['workspace-edit', 'quiet-form'],
    dimensions: {
      width: 160,
      depth: 38,
      height: 184,
      clearance: 18,
      weightKg: 44,
      packaged: { width: 188, depth: 42, height: 22, boxes: 2 },
    },
    assembly: 'Two-person assembly (~35 min); wall-anchoring brackets included (sample note).',
    care: 'Dust shelves dry; check brackets annually.',
    deliveryEstimate: 'Sample scheduled delivery (5–8 days demo estimate)',
    highlights: ['Single or double bay configurations', '38 cm depth fits art books & vinyl', 'Open architectural back'],
    specs: [
      ['Shelves', '5 tiers (35 cm clear height per tier)'],
      ['Uprights', 'Powder-coated steel-look posts'],
    ],
    related: ['linea-writing-desk', 'terra-ceramic-vase', 'north-open-bookcase'],
    tags: ['shelving', 'bookcase', 'modular', 'home office', 'living room'],
    featured: true,
    rating: { score: 4.8, count: 59 },
    added: '2026-07-08',
    shape: 'shelving',
    tone: 'limestone',
  },
  {
    id: 'vale-sideboard',
    slug: 'vale-sideboard',
    name: 'VALE',
    subtitle: 'Sideboard',
    category: 'storage',
    subcategory: 'Sideboard',
    description: 'Wide 180 cm dining or living credenza with subtle fluted fronts and tall architectural legs.',
    long: [
      'VALE balances generous concealed tableware or media storage with a 20 cm elevated base that keeps floors visible.',
    ],
    price: 84000,
    configs: [{ label: '180 × 45 cm', price: 84000 }],
    finishes: TIMBER_STD.slice(0, 2),
    materials: ['oak', 'walnut'],
    styles: ['warm-modern', 'contemporary-classic', 'quiet-luxury'],
    rooms: ['dining-room', 'living-room'],
    collections: ['dining-edit', 'quiet-form'],
    dimensions: {
      width: 180,
      depth: 45,
      height: 76,
      clearance: 20,
      weightKg: 54,
      packaged: { width: 186, depth: 51, height: 62, boxes: 1 },
    },
    assembly: 'Attach leg base (~15 min).',
    care: 'Wipe with a lightly dampened cloth and dry promptly.',
    deliveryEstimate: 'Sample scheduled delivery (7–10 days demo estimate)',
    highlights: ['4 soft-close doors with adjustable shelves', 'Subtle fluted timber detailing', '20 cm airy leg clearance'],
    specs: [
      ['Interior layout', '2 wide compartments with adjustable shelf'],
      ['Clearance', '20 cm'],
    ],
    related: ['atelier-dining-table', 'glow-table-lamp', 'still-decorative-bowl'],
    tags: ['sideboard', 'credenza', 'dining room', 'oak', 'walnut', 'storage'],
    bestseller: true,
    rating: { score: 4.9, count: 76 },
    added: '2026-05-30',
    shape: 'sideboard',
    tone: 'sand',
  },
  {
    id: 'north-open-bookcase',
    slug: 'north-open-bookcase',
    name: 'NORTH',
    subtitle: 'Open Bookcase',
    category: 'storage',
    subcategory: 'Bookcase',
    description: 'Tall 100 cm timber bookcase with staggered vertical dividers for visual rhythm.',
    long: [
      'Creates curated niches for upright books, horizontal stacks and sculptural ceramics.',
    ],
    price: 52000,
    configs: [{ label: '100 × 178 cm', price: 52000 }],
    finishes: TIMBER_STD,
    materials: ['oak', 'walnut'],
    styles: ['scandinavian-inspired', 'warm-modern'],
    rooms: ['living-room', 'home-office', 'reading-corner'],
    collections: ['natural-edit', 'workspace-edit'],
    dimensions: {
      width: 100,
      depth: 36,
      height: 178,
      clearance: 14,
      weightKg: 38,
      packaged: { width: 182, depth: 40, height: 18, boxes: 1 },
    },
    assembly: 'Two-person flat-pack assembly (~30 min).',
    care: 'Dust regularly with dry cloth.',
    deliveryEstimate: 'Sample boxed delivery (4–6 days demo estimate)',
    highlights: ['Asymmetric vertical dividers', 'Slim 36 cm depth', 'Includes wall restraint bracket'],
    specs: [
      ['Dimensions', '100 × 36 × 178 cm'],
      ['Tiers', '5 asymmetric bays'],
    ],
    related: ['grid-modular-shelving', 'luma-lounge-chair', 'terra-ceramic-vase'],
    tags: ['bookcase', 'bookshelf', 'storage', 'reading corner', 'oak'],
    rating: { score: 4.7, count: 49 },
    added: '2026-06-21',
    shape: 'shelving',
    tone: 'ivory',
  },
  {
    id: 'frame-media-cabinet',
    slug: 'frame-media-cabinet',
    name: 'FRAME',
    subtitle: 'Media Cabinet',
    category: 'storage',
    subcategory: 'Media Unit',
    description: 'Low 175 cm architectural credenza with ventilated slotted doors and rear cable channels.',
    long: [
      'Built to sit low beneath wall-mounted screens or large artworks while neatly concealing audio hardware.',
    ],
    price: 72000,
    configs: [{ label: '175 × 44 cm', price: 72000 }],
    finishes: [
      ...TIMBER_STD.slice(0, 2),
      f('CHR', 'Charcoal Ash', '#2E302C', 'Timber', '#A68A68'),
    ],
    materials: ['walnut', 'oak'],
    styles: ['contemporary-minimal', 'warm-modern'],
    rooms: ['living-room'],
    collections: ['living-edit', 'quiet-form'],
    dimensions: {
      width: 175,
      depth: 44,
      height: 56,
      clearance: 18,
      weightKg: 42,
      packaged: { width: 180, depth: 49, height: 42, boxes: 1 },
    },
    assembly: 'Attach feet (~15 min).',
    care: 'Wipe dry; keep rear ventilation slots clear.',
    deliveryEstimate: 'Sample scheduled delivery (5–8 days demo estimate)',
    highlights: ['Ventilated slotted door panels', 'Dual rear cable ports', '56 cm low media height'],
    specs: [
      ['Width', '175 cm'],
      ['Height', '56 cm'],
    ],
    related: ['arden-modular-sofa', 'noma-coffee-table', 'arc-floor-lamp'],
    tags: ['media cabinet', 'tv console', 'living room', 'walnut', 'oak'],
    rating: { score: 4.7, count: 35 },
    added: '2026-08-01',
    shape: 'sideboard',
    tone: 'charcoal',
  },
  {
    id: 'cove-storage-unit',
    slug: 'cove-storage-unit',
    name: 'COVE',
    subtitle: 'Storage Unit',
    category: 'storage',
    subcategory: 'Tall Cabinet',
    description: 'Compact 90 cm wide highboard cabinet for dining linens, home office files or bedroom storage.',
    long: [
      'COVE bridges small floor footprints with generous vertical storage behind two quiet timber doors.',
    ],
    price: 59000,
    configs: [{ label: '90 × 112 cm', price: 59000 }],
    finishes: TIMBER_STD,
    materials: ['oak', 'walnut'],
    styles: ['scandinavian-inspired', 'contemporary-minimal'],
    rooms: ['dining-room', 'bedroom', 'home-office'],
    collections: ['workspace-edit', 'restful-room'],
    dimensions: {
      width: 90,
      depth: 42,
      height: 112,
      clearance: 18,
      weightKg: 37,
      packaged: { width: 96, depth: 48, height: 100, boxes: 1 },
    },
    assembly: 'Attach feet (~15 min).',
    care: 'Wipe with a lightly dampened cloth and dry.',
    deliveryEstimate: 'Sample scheduled delivery (5–8 days demo estimate)',
    highlights: ['Compact 90 cm width', 'Three interior shelves', 'Suits dining, bedroom or study'],
    specs: [
      ['Dimensions', '90 × 42 × 112 cm'],
      ['Interior', '3 adjustable shelves'],
    ],
    related: ['linea-writing-desk', 'vale-sideboard', 'glow-table-lamp'],
    tags: ['cabinet', 'storage', 'highboard', 'home office', 'oak'],
    isNew: true,
    rating: { score: 4.6, count: 27 },
    added: '2026-11-05',
    shape: 'sideboard',
    tone: 'sage',
  },

  /* ================================================================ 06. HOME DECOR & TEXTILES */
  {
    id: 'soft-form-area-rug',
    slug: 'soft-form-area-rug',
    name: 'SOFT FORM',
    subtitle: 'Textured Area Rug',
    category: 'decor',
    subcategory: 'Area Rug',
    description: 'Tactile woven wool-look area rug with subtle tonal stripe variation that anchors seating zones.',
    long: [
      'Sized properly in 200 × 300 cm or 160 × 230 cm so front sofa legs rest cleanly on the weave.',
    ],
    price: 39000,
    configs: [
      { label: '200 × 300 cm (Living Standard)', price: 39000 },
      { label: '160 × 230 cm (Compact / Bedroom)', price: 28500, widthOverride: 160, depthOverride: 230 },
    ],
    finishes: [
      f('IVR', 'Warm Limestone Weave', '#EAE3D6', 'Textile', '#D6CBBE'),
      f('SND', 'Natural Sand', '#D6CBBE', 'Textile', '#B9A994'),
      f('SAG', 'Muted Sage Mélange', '#B6BCA9', 'Textile', '#8E9683'),
    ],
    materials: ['natural-fiber'],
    styles: ['warm-modern', 'scandinavian-inspired', 'organic-modern'],
    rooms: ['living-room', 'bedroom', 'dining-room'],
    collections: ['natural-edit', 'living-edit', 'restful-room'],
    dimensions: {
      width: 200,
      depth: 300,
      height: 1.5,
      weightKg: 14,
      packaged: { width: 204, depth: 22, height: 22, boxes: 1 },
    },
    assembly: 'Unroll and allow 24 hours to relax flat.',
    care: 'Vacuum without beater bar; blot spills gently.',
    deliveryEstimate: 'Sample rolled delivery (3–5 days demo estimate)',
    highlights: ['Generous 200 × 300 cm scale', 'Low 1.5 cm pile clears doors & chairs', 'Natural-fibre look texture'],
    specs: [
      ['Pile height', '1.5 cm woven loop'],
      ['Recommended pad', 'Non-slip underlay recommended'],
    ],
    related: ['arden-modular-sofa', 'noma-coffee-table', 'cloud-cushion-set'],
    tags: ['rug', 'area rug', 'textile', 'living room', 'bedroom'],
    featured: true,
    bestseller: true,
    rating: { score: 4.8, count: 88 },
    added: '2026-06-02',
    shape: 'rug',
    tone: 'limestone',
  },
  {
    id: 'terra-ceramic-vase',
    slug: 'terra-ceramic-vase',
    name: 'TERRA',
    subtitle: 'Ceramic Vase',
    category: 'decor',
    subcategory: 'Ceramic Vessel',
    description: 'Sculptural matte stoneware silhouette sized for dried branches or dining table centrepieces.',
    long: [
      'A matte mineral exterior contrasts softly against smooth timber tables and travertine slabs.',
    ],
    price: 5400,
    configs: [{ label: '32 cm Tall', price: 5400 }],
    finishes: [
      f('CLY', 'Terracotta Matte', '#B9755C', 'Ceramic', '#8D543E'),
      f('STN', 'Raw Limestone', '#DDD6C9', 'Ceramic', '#AAA69E'),
      f('CHR', 'Charcoal Stoneware', '#343631', 'Ceramic', '#292B27'),
    ],
    materials: ['ceramic'],
    styles: ['organic-modern', 'warm-modern'],
    rooms: ['living-room', 'dining-room', 'reading-corner'],
    collections: ['natural-edit', 'quiet-form'],
    dimensions: {
      width: 20,
      depth: 20,
      height: 32,
      diameter: 20,
      weightKg: 1.8,
      packaged: { width: 26, depth: 26, height: 38, boxes: 1 },
    },
    assembly: 'Ready to display.',
    care: 'Rinse with lukewarm water and dry thoroughly.',
    deliveryEstimate: 'Sample parcel delivery (2–3 days demo estimate)',
    highlights: ['Matte mineral texture', 'Glazed interior (sample note)', '32 cm sculptural silhouette'],
    specs: [
      ['Diameter', '20 cm'],
      ['Height', '32 cm'],
    ],
    related: ['still-decorative-bowl', 'atelier-dining-table', 'orbit-side-table'],
    tags: ['vase', 'ceramic', 'decor', 'terracotta', 'stoneware'],
    rating: { score: 4.8, count: 61 },
    added: '2026-07-30',
    shape: 'vase',
    tone: 'clay',
  },
  {
    id: 'still-decorative-bowl',
    slug: 'still-decorative-bowl',
    name: 'STILL',
    subtitle: 'Decorative Bowl',
    category: 'decor',
    subcategory: 'Centerpiece Bowl',
    description: 'Wide 32 cm footed sculptural bowl in travertine-look stone or chalk ceramic.',
    long: [
      'Designed as an everyday object keeper on dining tables, coffee tables or entryway consoles.',
    ],
    price: 6200,
    configs: [{ label: '32 cm Diameter', price: 6200 }],
    finishes: [
      f('TRV', 'Warm Travertine-Look', '#E4DACB', 'Stone', '#D6CBBE'),
      f('IVR', 'Chalk Ceramic', '#F0ECE5', 'Ceramic', '#D6CBBE'),
    ],
    materials: ['travertine', 'ceramic'],
    styles: ['contemporary-minimal', 'quiet-luxury'],
    rooms: ['dining-room', 'living-room'],
    collections: ['quiet-form', 'dining-edit'],
    dimensions: {
      width: 32,
      depth: 32,
      height: 11,
      diameter: 32,
      weightKg: 2.6,
      packaged: { width: 38, depth: 38, height: 16, boxes: 1 },
    },
    assembly: 'Ready to display.',
    care: 'Wipe with a soft damp cloth; dry promptly.',
    deliveryEstimate: 'Sample parcel delivery (2–3 days demo estimate)',
    highlights: ['Footed architectural silhouette', 'Wide 32 cm scale', 'Pairs with NOMA & ATELIER tables'],
    specs: [
      ['Diameter', '32 cm'],
      ['Height', '11 cm'],
    ],
    related: ['noma-coffee-table', 'terra-ceramic-vase', 'aurel-console-table'],
    tags: ['bowl', 'decor', 'travertine', 'ceramic', 'centerpiece'],
    rating: { score: 4.7, count: 45 },
    added: '2026-08-24',
    shape: 'bowl',
    tone: 'ivory',
  },
  {
    id: 'cloud-cushion-set',
    slug: 'cloud-cushion-set',
    name: 'CLOUD',
    subtitle: 'Cushion Set',
    category: 'decor',
    subcategory: 'Cushions',
    description: 'Matched pair of 50 × 50 cm cushions in textured bouclé and washed linen covers.',
    long: [
      'Adds layered warmth and contrast across sofas, curved loveseats and upholstered beds.',
    ],
    price: 6800,
    configs: [{ label: 'Set of 2 (50 × 50 cm)', price: 6800 }],
    finishes: UPHOLSTERY_SOFT.slice(0, 4),
    materials: ['boucle', 'linen'],
    styles: ['warm-modern', 'scandinavian-inspired'],
    rooms: ['living-room', 'bedroom', 'reading-corner'],
    collections: ['living-edit', 'restful-room'],
    dimensions: {
      width: 50,
      depth: 50,
      height: 14,
      weightKg: 1.6,
      packaged: { width: 52, depth: 52, height: 18, boxes: 1 },
    },
    assembly: 'Zippered removable covers.',
    care: 'Cold gentle wash on covers (sample care note); reshape cushion.',
    deliveryEstimate: 'Sample parcel delivery (2–3 days demo estimate)',
    highlights: ['Concealed zip closure', 'Includes two matched cushions', 'Coordinates with ARDEN & SORA fabrics'],
    specs: [
      ['Dimensions', '50 × 50 cm each'],
      ['Quantity', 'Set of 2'],
    ],
    related: ['arden-modular-sofa', 'weave-textured-throw', 'sora-upholstered-bed'],
    tags: ['cushion', 'pillow', 'linen', 'boucle', 'textile'],
    rating: { score: 4.8, count: 72 },
    added: '2026-09-10',
    shape: 'cushion',
    tone: 'sand',
  },
  {
    id: 'weave-textured-throw',
    slug: 'weave-textured-throw',
    name: 'WEAVE',
    subtitle: 'Textured Throw',
    category: 'decor',
    subcategory: 'Throw Blanket',
    description: 'Generous 140 × 200 cm basketweave throw with knotted natural-fibre fringe.',
    long: [
      'Drapes cleanly over lounge chair arms or across the foot of a bed for tactile contrast.',
    ],
    price: 7900,
    configs: [{ label: '140 × 200 cm', price: 7900 }],
    finishes: [
      f('OAT', 'Oatmeal', '#EAE3D6', 'Textile', '#D6CBBE'),
      f('SAG', 'Muted Sage', '#A5AC99', 'Textile', '#8E9683'),
      f('CLY', 'Warm Clay', '#C9A28B', 'Textile', '#B9755C'),
    ],
    materials: ['natural-fiber', 'linen'],
    styles: ['organic-modern', 'scandinavian-inspired', 'warm-modern'],
    rooms: ['living-room', 'bedroom', 'reading-corner'],
    collections: ['natural-edit', 'restful-room'],
    dimensions: {
      width: 140,
      depth: 200,
      height: 1,
      weightKg: 1.1,
      packaged: { width: 38, depth: 30, height: 10, boxes: 1 },
    },
    assembly: 'Ready to drape.',
    care: 'Gentle cold wash and air dry flat.',
    deliveryEstimate: 'Sample parcel delivery (2–3 days demo estimate)',
    highlights: ['Loose tactile basketweave', '140 × 200 cm drape', 'Natural fringe detail'],
    specs: [
      ['Dimensions', '140 × 200 cm'],
      ['Weave', 'Open textured basketweave'],
    ],
    related: ['luma-lounge-chair', 'cloud-cushion-set', 'alto-storage-bench'],
    tags: ['throw', 'blanket', 'textile', 'reading corner', 'bedroom'],
    isNew: true,
    rating: { score: 4.9, count: 51 },
    added: '2026-11-12',
    shape: 'throw',
    tone: 'sage',
  },
]

const byId = new Map(products.map((p) => [p.id, p]))
const bySlug = new Map(products.map((p) => [p.slug, p]))

export const productById = (id: string) => byId.get(id)
export const productBySlug = (slug: string) => bySlug.get(slug)
export const categoryBySlug = (slug?: string) => categories.find((c) => c.slug === slug)
export const productsIn = (slug: CategorySlug) => products.filter((p) => p.category === slug)
export const productsInRoom = (room: RoomSlug) => products.filter((p) => p.rooms.includes(room))

export const defaultFinish = (product: Product) =>
  product.finishes.find((fin) => fin.available)?.code ?? product.finishes[0]?.code ?? ''

export const finishOf = (product: Product, code?: string) =>
  product.finishes.find((fin) => fin.code === code) ?? product.finishes[0]

export const activeDimensions = (product: Product, configLabel?: string): Dimensions => {
  const cfg = product.configs.find((c) => c.label === configLabel) ?? product.configs[0]
  return {
    ...product.dimensions,
    width: cfg?.widthOverride ?? product.dimensions.width,
    depth: cfg?.depthOverride ?? product.dimensions.depth,
    height: cfg?.heightOverride ?? product.dimensions.height,
  }
}

export const formatDims = (dims: Dimensions) =>
  dims.diameter ? `Ø${dims.diameter} × H ${dims.height} cm` : `${dims.width} × ${dims.depth} × ${dims.height} cm`

const formatter = new Intl.NumberFormat('en-IN')
/** Sample BDT price formatting, e.g. "৳1,28,000". */
export const money = (value: number) => `৳${formatter.format(Math.round(value))}`
