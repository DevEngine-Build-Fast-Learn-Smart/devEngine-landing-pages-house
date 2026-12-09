import type { ImageKey } from './images.ts'

/**
 * ROOTED catalogue. Products, sizes, pot prices and availability are fictional SAMPLE content.
 * Botanical care data is different: it is only filled in where a cited source supports it
 * (RHS plant/houseplant pages, ASPCA toxic and non-toxic plants list — see docs/research/rooted.md).
 * Where a source could not be confirmed the field is null and the UI says "not verified".
 * No air-purifying, organic, disease-free, survival or growth guarantees are made anywhere.
 */

export type CategoryId = 'plants' | 'small' | 'planters' | 'care'
export type Light = 'Low indirect light' | 'Medium indirect light' | 'Bright indirect light' | 'Direct sunlight'
export type Difficulty = 'Beginner Friendly' | 'Easy Care' | 'Moderate Care' | 'Advanced Care'
export type PotMode = 'Plant only' | 'Nursery pot' | 'Ceramic pot'
export type Space = 'Living Room' | 'Bedroom' | 'Desk' | 'Balcony' | 'Workspace'
export type Swatch = { name: string; hex: string }
export type Source = { label: string; url: string }

/** Sample listing sizes. Plant height is measured from the soil line; pot sizes are inner diameters. */
export type SizeOption = { label: string; price: number; plantHeight?: string; potSize?: string; detail?: string }

export type PetSafety =
  | { status: 'toxic'; note: string; source: Source }
  | { status: 'non-toxic'; note: string; source: Source }
  | { status: 'unverified' }

export type Care = {
  /** Light levels supported by the cited source. null → not verified, so the plant finder never matches on it. */
  light: Light[] | null
  lightNote: string
  water: string
  humidity?: string
  difficulty: Difficulty | null
  placement: string
  notes: string[]
  sources: Source[]
}

export type Product = {
  id: string
  name: string
  botanical?: string
  category: CategoryId
  type: string
  blurb: string
  description: string
  images: ImageKey[]
  sizeLabel: 'Plant size' | 'Planter size' | 'Capacity' | 'Set'
  sizes: SizeOption[]
  /** Pot configuration for plants: add-on prices. ceramic[i] matches sizes[i]. */
  pots?: { nursery: number; ceramic: number[] }
  finishes?: Swatch[]
  care?: Care
  pet?: PetSafety
  details: Array<{ label: string; value: string }>
  spaces: Space[]
  badge?: 'New' | 'Staff pick' | 'Bestseller (sample)'
  tags: string[]
  related: string[]
}

export type Config = { size: string; pot?: PotMode; finish?: string }

export const SOURCES = {
  rhsGuide: { label: 'RHS — Houseplants growing guide', url: 'https://www.rhs.org.uk/plants/types/houseplants/growing-guide' },
  rhsBest: { label: 'RHS — Choosing the best houseplants', url: 'https://www.rhs.org.uk/plants/types/houseplants/choosing-the-best' },
  rhsPothos: { label: 'RHS — Epipremnum aureum', url: 'https://www.rhs.org.uk/plants/91403/Epipremnum-aureum/Details' },
  rhsSnake: { label: 'RHS — Sansevieria trifasciata', url: 'https://www.rhs.org.uk/plants/16430/Sansevieria-trifasciata/Details' },
  rhsSpider: { label: "RHS — Chlorophytum comosum 'Variegatum'", url: 'https://www.rhs.org.uk/plants/91043/Chlorophytum-comosum-Variegatum-(v)/Details' },
  rhsAloe: { label: 'RHS — Aloe vera', url: 'https://www.rhs.org.uk/plants/981/Aloe-vera/Details' },
  aspcaMonstera: { label: 'ASPCA — Cutleaf Philodendron (Monstera deliciosa)', url: 'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/cutleaf-philodendron' },
  aspcaSnake: { label: 'ASPCA — Snake Plant', url: 'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/snake-plant' },
  aspcaPothos: { label: 'ASPCA — Golden Pothos', url: 'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/golden-pothos' },
  aspcaLily: { label: 'ASPCA — Peace Lily', url: 'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/peace-lily' },
  aspcaSpider: { label: 'ASPCA — Spider Plant', url: 'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/spider-plant' },
  aspcaAloe: { label: 'ASPCA — Aloe', url: 'https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/aloe' },
  aspcaJade: { label: 'ASPCA — Jade Plant', url: 'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/jade-plant' },
  aspcaHaworthia: { label: 'ASPCA — Haworthia', url: 'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/haworthia' },
} satisfies Record<string, Source>

const S = SOURCES

/** General RHS watering rule, used where no species-level guidance was confirmed. */
const GENERAL_WATER = 'General guidance (RHS): don’t water on a fixed schedule — check first, and water when the surface of the compost has become dry. A drier pot feels lighter.'
const GENERAL_NOTES = [
  'Use a container with a drainage hole; roots can suffer if the pot stands in water (RHS).',
  'Light, airflow and temperature differ from home to home — including between Dhaka apartments — so watch the plant rather than the calendar.',
]

export const finishes = {
  stone: { name: 'Stone', hex: '#BEB5A7' },
  ivory: { name: 'Ivory', hex: '#F1EDE2' },
  terracotta: { name: 'Terracotta', hex: '#B9755D' },
  charcoal: { name: 'Charcoal', hex: '#2D332E' },
  sand: { name: 'Sand', hex: '#DCCFBB' },
} satisfies Record<string, Swatch>

const f = finishes
const POT_FINISHES = [f.stone, f.ivory, f.terracotta, f.charcoal, f.sand]

export const categories: Array<{ id: CategoryId; name: string; short: string; line: string; image: ImageKey }> = [
  { id: 'plants', name: 'Indoor Plants', short: 'Indoor Plants', line: 'Statement leaves and easy-going foliage for rooms of every brightness.', image: 'colIndoor' },
  { id: 'small', name: 'Small Plants & Succulents', short: 'Small Plants', line: 'Compact growers for sills, shelves and the corner of a desk.', image: 'colSmall' },
  { id: 'planters', name: 'Planters & Pots', short: 'Planters', line: 'Ceramic and terracotta, chosen to sit quietly beside the leaves.', image: 'colPlanters' },
  { id: 'care', name: 'Gardening Essentials', short: 'Care Essentials', line: 'The few tools a small indoor garden actually needs.', image: 'colCare' },
]

export const products: Product[] = [
  {
    id: 'monstera',
    name: 'MONSTERA DELICIOSA',
    botanical: 'Monstera deliciosa',
    category: 'plants',
    type: 'Statement leaf plant',
    blurb: 'Broad, glossy leaves that develop their familiar splits as the plant matures.',
    description:
      'A large-leaved climber that brings real presence to a room. Young plants may show few or no leaf splits; the photograph shows the species, not the individual plant you would receive.',
    images: ['pMonstera', 'pMonstera2'],
    sizeLabel: 'Plant size',
    sizes: [
      { label: 'Small', price: 1450, plantHeight: '35–45 cm', potSize: '14 cm nursery pot' },
      { label: 'Medium', price: 2650, plantHeight: '60–75 cm', potSize: '19 cm nursery pot' },
      { label: 'Large', price: 4850, plantHeight: '100–120 cm', potSize: '24 cm nursery pot' },
    ],
    pots: { nursery: 60, ceramic: [950, 1350, 1950] },
    finishes: POT_FINISHES,
    care: {
      light: null,
      lightNote: 'Light requirement not yet verified against our cited species sources. Ask for species-specific guidance before choosing a spot.',
      water: GENERAL_WATER,
      difficulty: null,
      placement: 'A roomy spot where the leaves have space to spread.',
      notes: GENERAL_NOTES,
      sources: [S.rhsGuide],
    },
    pet: { status: 'toxic', note: 'Listed by the ASPCA (as Cutleaf Philodendron, Monstera deliciosa) as toxic to dogs and cats — insoluble calcium oxalates.', source: S.aspcaMonstera },
    details: [
      { label: 'Growth habit', value: 'Climbing; benefits from a support as it grows' },
      { label: 'Height shown', value: 'Plant height from the soil line, excluding pot' },
    ],
    spaces: ['Living Room'],
    badge: 'Staff pick',
    tags: ['monstera', 'swiss cheese plant', 'large', 'statement', 'leaf', 'living room'],
    related: ['stoneform', 'pour', 'zz-plant'],
  },
  {
    id: 'snake-plant',
    name: 'SNAKE PLANT',
    botanical: 'Sansevieria trifasciata (syn. Dracaena trifasciata)',
    category: 'plants',
    type: 'Upright architectural plant',
    blurb: 'Stiff, banded upright leaves with a clean, sculptural outline.',
    description:
      'Tall sword-shaped leaves that hold their shape in a corner or beside a sofa. The RHS describes it as tolerant of neglect and lists it among plants for lower light.',
    images: ['pSnake', 'pSnake2'],
    sizeLabel: 'Plant size',
    sizes: [
      { label: 'Small', price: 950, plantHeight: '30–40 cm', potSize: '12 cm nursery pot' },
      { label: 'Medium', price: 1650, plantHeight: '50–65 cm', potSize: '17 cm nursery pot' },
      { label: 'Large', price: 2950, plantHeight: '80–95 cm', potSize: '21 cm nursery pot' },
    ],
    pots: { nursery: 60, ceramic: [850, 1150, 1650] },
    finishes: POT_FINISHES,
    care: {
      light: ['Low indirect light', 'Medium indirect light', 'Bright indirect light'],
      lightNote: 'RHS: grow in bright filtered light, avoiding full summer sun; also listed for low light and fluctuating temperatures.',
      water: 'Well-drained compost (RHS). Check before watering and let the surface dry; the RHS advises protecting it from excess wet when growth slows.',
      difficulty: 'Beginner Friendly',
      placement: 'Floor corners, beside furniture, or a bedroom away from harsh direct sun.',
      notes: ['RHS notes it is tolerant of neglect.', ...GENERAL_NOTES],
      sources: [S.rhsSnake, S.rhsBest, S.rhsGuide],
    },
    pet: { status: 'toxic', note: 'Listed by the ASPCA as toxic to dogs and cats — saponins.', source: S.aspcaSnake },
    details: [
      { label: 'Growth habit', value: 'Upright rosettes of stiff leaves' },
      { label: 'Height shown', value: 'Plant height from the soil line, excluding pot' },
    ],
    spaces: ['Living Room', 'Bedroom', 'Workspace'],
    badge: 'Bestseller (sample)',
    tags: ['snake plant', 'sansevieria', 'dracaena', 'mother in law', 'low light', 'upright', 'beginner'],
    related: ['terra', 'zz-plant', 'pour'],
  },
  {
    id: 'zz-plant',
    name: 'ZZ PLANT',
    botanical: 'Zamioculcas zamiifolia',
    category: 'plants',
    type: 'Glossy foliage plant',
    blurb: 'Rows of waxy, deep-green leaflets on arching stems.',
    description: 'Neat, glossy foliage that reads almost lacquered in soft light. A tidy, upright shape for shelves, consoles and floor pots.',
    images: ['pZz', 'pZz2'],
    sizeLabel: 'Plant size',
    sizes: [
      { label: 'Small', price: 1250, plantHeight: '30–40 cm', potSize: '14 cm nursery pot' },
      { label: 'Medium', price: 2250, plantHeight: '55–70 cm', potSize: '19 cm nursery pot' },
    ],
    pots: { nursery: 60, ceramic: [950, 1350] },
    finishes: POT_FINISHES,
    care: {
      light: null,
      lightNote: 'Light requirement not yet verified against our cited species sources.',
      water: GENERAL_WATER,
      difficulty: null,
      placement: 'Shelves, consoles and floor pots indoors.',
      notes: GENERAL_NOTES,
      sources: [S.rhsGuide],
    },
    pet: { status: 'unverified' },
    details: [
      { label: 'Growth habit', value: 'Upright, arching stems' },
      { label: 'Height shown', value: 'Plant height from the soil line, excluding pot' },
    ],
    spaces: ['Living Room', 'Workspace'],
    tags: ['zz plant', 'zamioculcas', 'glossy', 'foliage'],
    related: ['snake-plant', 'stoneform', 'green-kit'],
  },
  {
    id: 'golden-pothos',
    name: 'GOLDEN POTHOS',
    botanical: 'Epipremnum aureum',
    category: 'plants',
    type: 'Trailing indoor plant',
    blurb: 'Heart-shaped, gold-marbled leaves on long trailing stems.',
    description:
      'A climber that trails beautifully from a shelf or hanging planter, or can be trained up a support. Listed by the RHS among plants for low light and fluctuating temperatures.',
    images: ['pPothos', 'pPothos2'],
    sizeLabel: 'Plant size',
    sizes: [
      { label: 'Mini', price: 650, plantHeight: 'Trails 15–25 cm', potSize: '10 cm nursery pot' },
      { label: 'Small', price: 950, plantHeight: 'Trails 30–45 cm', potSize: '12 cm nursery pot' },
      { label: 'Medium', price: 1550, plantHeight: 'Trails 60–80 cm', potSize: '15 cm nursery pot' },
    ],
    pots: { nursery: 50, ceramic: [650, 850, 1050] },
    finishes: POT_FINISHES,
    care: {
      light: ['Low indirect light', 'Medium indirect light', 'Bright indirect light'],
      lightNote: 'RHS: full or bright filtered light; also listed among plants for low light and fluctuating temperatures.',
      water: 'Prefers moist but well-drained compost (RHS). Check the surface before watering rather than following a schedule.',
      difficulty: 'Easy Care',
      placement: 'High shelves, hanging planters or a desk where the stems can trail.',
      notes: ['The RHS notes it is harmful if eaten and a skin and eye irritant.', ...GENERAL_NOTES],
      sources: [S.rhsPothos, S.rhsBest, S.rhsGuide],
    },
    pet: { status: 'toxic', note: 'Listed by the ASPCA as toxic to dogs and cats — insoluble calcium oxalates.', source: S.aspcaPothos },
    details: [
      { label: 'Growth habit', value: 'Trailing or climbing' },
      { label: 'Length shown', value: 'Approximate trail length from the pot rim' },
    ],
    spaces: ['Living Room', 'Bedroom', 'Desk', 'Workspace'],
    badge: 'New',
    tags: ['pothos', 'devils ivy', 'money plant', 'trailing', 'hanging', 'low light'],
    related: ['root-pot', 'pour', 'spider-plant'],
  },
  {
    id: 'peace-lily',
    name: 'PEACE LILY',
    botanical: 'Spathiphyllum wallisii',
    category: 'plants',
    type: 'Flowering indoor plant',
    blurb: 'Dark, glossy leaves with white hooded spathes when in flower.',
    description:
      'Generous green foliage with elegant white spathes. The RHS names it its best houseplant to give a friend. Flowering is seasonal and not guaranteed at delivery.',
    images: ['pLily', 'pLily2'],
    sizeLabel: 'Plant size',
    sizes: [
      { label: 'Small', price: 1150, plantHeight: '30–40 cm', potSize: '12 cm nursery pot' },
      { label: 'Medium', price: 1850, plantHeight: '50–60 cm', potSize: '17 cm nursery pot' },
    ],
    pots: { nursery: 60, ceramic: [850, 1150] },
    finishes: POT_FINISHES,
    care: {
      light: null,
      lightNote: 'Light requirement not yet verified against our cited species sources.',
      water: GENERAL_WATER,
      humidity: 'Many tropical houseplants need higher humidity; grouping plants or standing the pot on a tray of moist gravel can help (RHS general guidance).',
      difficulty: null,
      placement: 'Side tables and sideboards indoors.',
      notes: GENERAL_NOTES,
      sources: [S.rhsBest, S.rhsGuide],
    },
    pet: { status: 'toxic', note: 'Listed by the ASPCA as toxic to dogs and cats — insoluble calcium oxalates.', source: S.aspcaLily },
    details: [
      { label: 'Growth habit', value: 'Clump-forming' },
      { label: 'Height shown', value: 'Plant height from the soil line, excluding pot' },
    ],
    spaces: ['Living Room', 'Bedroom'],
    tags: ['peace lily', 'spathiphyllum', 'flowering', 'white flower', 'gift'],
    related: ['terra', 'pour', 'monstera'],
  },
  {
    id: 'spider-plant',
    name: 'SPIDER PLANT',
    botanical: 'Chlorophytum comosum',
    category: 'plants',
    type: 'Decorative foliage plant',
    blurb: 'Arching, striped leaves and little plantlets on long runners.',
    description:
      'A fountain of striped, arching leaves that later sends out plantlets on runners. The RHS lists its variegated forms among plants for low light and as trailing plants.',
    images: ['pSpider', 'pSpider2'],
    sizeLabel: 'Plant size',
    sizes: [
      { label: 'Mini', price: 550, plantHeight: '12–18 cm', potSize: '10 cm nursery pot' },
      { label: 'Small', price: 850, plantHeight: '20–30 cm', potSize: '12 cm nursery pot' },
    ],
    pots: { nursery: 50, ceramic: [650, 850] },
    finishes: POT_FINISHES,
    care: {
      light: ['Low indirect light', 'Medium indirect light', 'Bright indirect light'],
      lightNote: "RHS ('Variegatum'): partial shade; tolerant of a wide range of conditions; listed among low-light houseplants.",
      water: 'Moist but well-drained, or well-drained, compost (RHS). Check the surface before watering.',
      difficulty: 'Beginner Friendly',
      placement: 'Desks, shelves and hanging planters where the runners can fall.',
      notes: ["Care data is from the RHS entry for the variegated cultivar 'Variegatum'.", ...GENERAL_NOTES],
      sources: [S.rhsSpider, S.rhsBest, S.rhsGuide],
    },
    pet: { status: 'non-toxic', note: 'Listed by the ASPCA as non-toxic to dogs and cats. Any plant can still upset a pet that chews it — keep out of reach.', source: S.aspcaSpider },
    details: [
      { label: 'Growth habit', value: 'Arching rosette with runners' },
      { label: 'Height shown', value: 'Plant height from the soil line, excluding pot' },
    ],
    spaces: ['Desk', 'Workspace', 'Bedroom', 'Living Room'],
    tags: ['spider plant', 'chlorophytum', 'striped', 'pet', 'low light', 'beginner', 'desk'],
    related: ['root-pot', 'golden-pothos', 'pour'],
  },
  {
    id: 'aloe-vera',
    name: 'ALOE VERA',
    botanical: 'Aloe vera',
    category: 'small',
    type: 'Succulent',
    blurb: 'Thick, grey-green succulent leaves in a tidy rosette.',
    description: 'A sculptural succulent for the brightest spot you have. The RHS lists it for cool, bright locations and gives full sun as its position.',
    images: ['pAloe'],
    sizeLabel: 'Plant size',
    sizes: [
      { label: 'Mini', price: 450, plantHeight: '12–18 cm', potSize: '9 cm nursery pot' },
      { label: 'Small', price: 750, plantHeight: '25–35 cm', potSize: '12 cm nursery pot' },
    ],
    pots: { nursery: 40, ceramic: [550, 750] },
    finishes: POT_FINISHES,
    care: {
      light: ['Bright indirect light', 'Direct sunlight'],
      lightNote: 'RHS: full sun; listed for cool, bright locations. Strong sun through glass can scorch some plants (RHS) — watch for that in hot weather.',
      water: 'RHS: water moderately when in growth and very sparingly when it is not actively growing. Use well-drained compost.',
      difficulty: null,
      placement: 'A bright sill or a sheltered, sunny balcony spot.',
      notes: ['The RHS notes it is harmful if eaten.', ...GENERAL_NOTES],
      sources: [S.rhsAloe, S.rhsBest, S.rhsGuide],
    },
    pet: { status: 'toxic', note: 'Listed by the ASPCA (Aloe vera) as toxic to dogs and cats — saponins, anthraquinones.', source: S.aspcaAloe },
    details: [{ label: 'Growth habit', value: 'Clumping rosette' }],
    spaces: ['Balcony', 'Desk', 'Living Room'],
    tags: ['aloe', 'aloe vera', 'succulent', 'sun', 'bright', 'balcony'],
    related: ['root-pot', 'soilform', 'echeveria'],
  },
  {
    id: 'jade-plant',
    name: 'JADE PLANT',
    botanical: 'Crassula ovata',
    category: 'small',
    type: 'Succulent shrub',
    blurb: 'Plump, rounded leaves on woody little stems — a miniature tree.',
    description: 'Fleshy, coin-like leaves on thickening stems. The RHS names Crassula ovata its best easy-care succulent.',
    images: ['pJade', 'pJade2'],
    sizeLabel: 'Plant size',
    sizes: [
      { label: 'Mini', price: 550, plantHeight: '10–15 cm', potSize: '9 cm nursery pot' },
      { label: 'Small', price: 950, plantHeight: '20–30 cm', potSize: '12 cm nursery pot' },
    ],
    pots: { nursery: 40, ceramic: [550, 750] },
    finishes: POT_FINISHES,
    care: {
      light: null,
      lightNote: 'Light requirement not yet verified against our cited species sources.',
      water: `${GENERAL_WATER} The RHS notes few houseplants apart from cacti and succulents like very dry situations.`,
      difficulty: 'Easy Care',
      placement: 'Sills, shelves and desks.',
      notes: GENERAL_NOTES,
      sources: [S.rhsBest, S.rhsGuide],
    },
    pet: { status: 'toxic', note: 'Listed by the ASPCA (Jade Plant, Crassula argentea) as toxic to dogs and cats — toxic principle unknown.', source: S.aspcaJade },
    details: [{ label: 'Growth habit', value: 'Branching, shrub-like' }],
    spaces: ['Desk', 'Living Room'],
    tags: ['jade', 'crassula', 'money tree', 'succulent', 'small'],
    related: ['terra', 'soilform', 'haworthia'],
  },
  {
    id: 'echeveria',
    name: 'ECHEVERIA',
    botanical: 'Echeveria sp.',
    category: 'small',
    type: 'Rosette succulent',
    blurb: 'A soft, blue-green rosette that looks carved from stone.',
    description: 'Symmetrical rosettes in powdery blue-green. Sold by genus; the exact species may vary between plants, so no species-level claims are made.',
    images: ['pEche', 'pEche2'],
    sizeLabel: 'Plant size',
    sizes: [
      { label: 'Mini', price: 380, plantHeight: 'Rosette 5–7 cm wide', potSize: '7 cm nursery pot' },
      { label: 'Small', price: 620, plantHeight: 'Rosette 9–12 cm wide', potSize: '10 cm nursery pot' },
    ],
    pots: { nursery: 30, ceramic: [450, 550] },
    finishes: POT_FINISHES,
    care: {
      light: null,
      lightNote: 'Light requirement not yet verified — this is sold by genus, and needs vary between species.',
      water: `${GENERAL_WATER} The RHS notes few houseplants apart from cacti and succulents like very dry situations.`,
      difficulty: null,
      placement: 'Sills, shelves and desks.',
      notes: GENERAL_NOTES,
      sources: [S.rhsBest, S.rhsGuide],
    },
    pet: { status: 'unverified' },
    details: [{ label: 'Size shown', value: 'Rosette width, excluding pot' }],
    spaces: ['Desk'],
    badge: 'New',
    tags: ['echeveria', 'succulent', 'rosette', 'mini', 'desk'],
    related: ['haworthia', 'root-pot', 'soilform'],
  },
  {
    id: 'haworthia',
    name: 'HAWORTHIA',
    botanical: 'Haworthia / Haworthiopsis sp. (zebra type)',
    category: 'small',
    type: 'Striped succulent',
    blurb: 'Pointed leaves with crisp white bands — a tiny graphic rosette.',
    description: 'A compact succulent with white-striped leaves. Sold by group rather than exact species, so care and identification are kept general.',
    images: ['pHaw'],
    sizeLabel: 'Plant size',
    sizes: [
      { label: 'Mini', price: 350, plantHeight: '6–9 cm', potSize: '7 cm nursery pot' },
      { label: 'Small', price: 550, plantHeight: '10–14 cm', potSize: '9 cm nursery pot' },
    ],
    pots: { nursery: 30, ceramic: [450, 550] },
    finishes: POT_FINISHES,
    care: {
      light: null,
      lightNote: 'Light requirement not yet verified against our cited species sources.',
      water: `${GENERAL_WATER} The RHS notes few houseplants apart from cacti and succulents like very dry situations.`,
      difficulty: null,
      placement: 'Desks and small shelves.',
      notes: GENERAL_NOTES,
      sources: [S.rhsBest, S.rhsGuide],
    },
    pet: { status: 'non-toxic', note: 'The ASPCA lists Haworthia species (and Zebra Haworthia) as non-toxic to dogs and cats. Exact identification matters — keep plants out of reach regardless.', source: S.aspcaHaworthia },
    details: [{ label: 'Height shown', value: 'Plant height from the soil line, excluding pot' }],
    spaces: ['Desk', 'Workspace'],
    tags: ['haworthia', 'zebra', 'succulent', 'striped', 'mini', 'desk', 'pet'],
    related: ['echeveria', 'terra', 'soilform'],
  },
  {
    id: 'terra',
    name: 'TERRA',
    category: 'planters',
    type: 'Textured ceramic planter',
    blurb: 'A ribbed, hand-feel ceramic planter with a soft matte glaze.',
    description: 'Horizontal ribbing catches side light and gives a quiet texture beside smooth leaves. Plant not included — photographs show the planter style in use.',
    images: ['pTerra', 'pTerra2'],
    sizeLabel: 'Planter size',
    sizes: [
      { label: 'Small', price: 850, detail: 'Fits a 12 cm nursery pot' },
      { label: 'Medium', price: 1250, detail: 'Fits a 17 cm nursery pot' },
      { label: 'Large', price: 1850, detail: 'Fits a 21 cm nursery pot' },
    ],
    finishes: [f.stone, f.ivory, f.charcoal],
    details: [
      { label: 'Material', value: 'Glazed ceramic (sample spec)' },
      { label: 'Drainage', value: 'Drainage hole with removable bung; saucer included' },
      { label: 'Plant', value: 'Not included' },
    ],
    spaces: ['Living Room', 'Bedroom', 'Desk'],
    tags: ['planter', 'ceramic', 'textured', 'pot', 'ribbed'],
    related: ['snake-plant', 'peace-lily', 'stoneform'],
  },
  {
    id: 'stoneform',
    name: 'STONEFORM',
    category: 'planters',
    type: 'Minimal decorative plant pot',
    blurb: 'A two-tone speckled pot with a calm, stone-like finish.',
    description: 'A rounded pot with a softly speckled surface and a colour-dipped band. Plant not included — the photograph shows the style with a Monstera.',
    images: ['pStone'],
    sizeLabel: 'Planter size',
    sizes: [
      { label: 'Medium', price: 1450, detail: 'Fits a 19 cm nursery pot' },
      { label: 'Large', price: 2150, detail: 'Fits a 24 cm nursery pot' },
    ],
    finishes: [f.sand, f.stone, f.terracotta],
    details: [
      { label: 'Material', value: 'Speckled stoneware (sample spec)' },
      { label: 'Drainage', value: 'Cover pot — place the nursery pot inside and empty excess water' },
      { label: 'Plant', value: 'Not included' },
    ],
    spaces: ['Living Room'],
    badge: 'New',
    tags: ['planter', 'pot', 'stone', 'speckled', 'two tone', 'cover pot'],
    related: ['monstera', 'zz-plant', 'terra'],
  },
  {
    id: 'root-pot',
    name: 'ROOT POT',
    category: 'planters',
    type: 'Contemporary planter set',
    blurb: 'A nesting trio of simple unglazed terracotta pots.',
    description: 'Three classic tapered pots in graduated sizes, unglazed so the clay breathes. Good for succulents, herbs and small foliage plants.',
    images: ['pRoot'],
    sizeLabel: 'Set',
    sizes: [
      { label: 'Trio · small', price: 690, detail: '8, 10 and 12 cm pots' },
      { label: 'Trio · medium', price: 990, detail: '12, 14 and 17 cm pots' },
    ],
    details: [
      { label: 'Material', value: 'Unglazed terracotta (sample spec)' },
      { label: 'Drainage', value: 'Drainage hole in each pot' },
      { label: 'Plant', value: 'Not included' },
    ],
    spaces: ['Desk', 'Balcony'],
    tags: ['terracotta', 'pot', 'set', 'clay', 'nesting', 'trio'],
    related: ['aloe-vera', 'echeveria', 'soilform'],
  },
  {
    id: 'pour',
    name: 'POUR',
    category: 'care',
    type: 'Minimal watering can',
    blurb: 'A slim indoor can with a long, precise spout.',
    description: 'The long, narrow spout reaches under foliage to the compost without splashing leaves or shelves. Sized for indoor rounds rather than the garden.',
    images: ['pPour'],
    sizeLabel: 'Capacity',
    sizes: [
      { label: '0.9 L', price: 1150, detail: 'Desk and shelf plants' },
      { label: '1.6 L', price: 1450, detail: 'Floor plants and larger rounds' },
    ],
    finishes: [f.ivory, f.charcoal],
    details: [
      { label: 'Material', value: 'Powder-coated steel, brass-tone handle (sample spec)' },
      { label: 'Use', value: 'Indoor watering' },
    ],
    spaces: ['Living Room', 'Workspace'],
    tags: ['watering can', 'water', 'can', 'spout', 'tool'],
    related: ['green-kit', 'soilform', 'monstera'],
  },
  {
    id: 'green-kit',
    name: 'GREEN KIT',
    category: 'care',
    type: 'Basic gardening tool set',
    blurb: 'Small hand tools for potting, loosening and transplanting.',
    description: 'Compact steel hand tools scaled for containers, with comfortable handles. Enough for repotting day without a garden shed.',
    images: ['pKit'],
    sizeLabel: 'Set',
    sizes: [
      { label: '3-piece', price: 1250, detail: 'Trowel, transplanter, hand fork' },
      { label: '5-piece', price: 1850, detail: 'Adds snips and a dibber' },
    ],
    details: [
      { label: 'Material', value: 'Steel heads, wooden handles (sample spec)' },
      { label: 'Care', value: 'Wipe dry after use' },
    ],
    spaces: ['Balcony', 'Living Room'],
    tags: ['tools', 'trowel', 'kit', 'repotting', 'gardening'],
    related: ['soilform', 'pour', 'root-pot'],
  },
  {
    id: 'soilform',
    name: 'SOILFORM',
    category: 'care',
    type: 'Potting accessories set',
    blurb: 'A repotting starter: scoop, snips, mini pots and mesh squares.',
    description:
      'Everything for a tidy repotting session at the table. Potting mix is not included — choose a compost suited to your plant. The RHS suggests potting on into a pot 5–10 cm wider every two to three years.',
    images: ['pSoil'],
    sizeLabel: 'Set',
    sizes: [
      { label: 'Starter', price: 750, detail: 'Scoop, snips, 2 mini pots, mesh squares' },
      { label: 'Repotting', price: 1150, detail: 'Adds a tidy mat and 4 more mini pots' },
    ],
    details: [
      { label: 'Contents', value: 'Accessories only — no compost, fertiliser or soil additive' },
      { label: 'Guidance', value: 'Pot-on advice from the RHS houseplant growing guide' },
    ],
    spaces: ['Desk', 'Balcony'],
    tags: ['potting', 'repotting', 'scoop', 'accessories', 'mini pots', 'soil'],
    related: ['green-kit', 'root-pot', 'echeveria'],
  },
]

/* ---------- Pure helpers (pricing kept separate from UI) ---------- */

const byId = new Map(products.map((p) => [p.id, p]))
export const productById = (id: string) => byId.get(id)
export const categoryById = (id: CategoryId) => categories.find((c) => c.id === id) ?? categories[0]
export const isPlant = (p: Product) => !!p.pots

export const formatBDT = (n: number) => `৳${n.toLocaleString('en-US')}`

export function sizeOf(p: Product, label: string) {
  return p.sizes.find((s) => s.label === label) ?? p.sizes[0]
}

export function priceOf(p: Product, c: Config) {
  const index = Math.max(0, p.sizes.findIndex((s) => s.label === c.size))
  const base = p.sizes[index]?.price ?? 0
  if (!p.pots || !c.pot || c.pot === 'Plant only') return base
  return base + (c.pot === 'Nursery pot' ? p.pots.nursery : p.pots.ceramic[index] ?? 0)
}

export const fromPrice = (p: Product) => Math.min(...p.sizes.map((_, i) => priceOf(p, defaultConfig(p, i))))

/** Finish is meaningful for planters/cans always, and for plants only with a ceramic pot. */
export const needsFinish = (p: Product, c: Config) => !!p.finishes && (!p.pots || c.pot === 'Ceramic pot')

export function defaultConfig(p: Product, sizeIndex = 0): Config {
  return {
    size: p.sizes[sizeIndex]?.label ?? p.sizes[0].label,
    pot: p.pots ? 'Nursery pot' : undefined,
    finish: p.finishes && !p.pots ? p.finishes[0].name : undefined,
  }
}

export function normalise(p: Product, c: Config): Config {
  const finish = needsFinish(p, c) ? (c.finish ?? p.finishes?.[0].name) : undefined
  return { size: c.size, pot: p.pots ? (c.pot ?? 'Nursery pot') : undefined, finish }
}

export const potLabel = (pot: PotMode, finish?: string) =>
  pot === 'Plant only' ? 'Plant only' : pot === 'Nursery pot' ? 'In nursery pot' : `In ceramic pot${finish ? ` · ${finish}` : ''}`

export function describe(p: Product, c: Config) {
  const parts = [c.size]
  if (p.pots && c.pot) parts.push(potLabel(c.pot, c.finish))
  else if (c.finish) parts.push(c.finish)
  return parts.join(' · ')
}

export const petLabel = (pet?: PetSafety) =>
  !pet || pet.status === 'unverified'
    ? 'Pet suitability not verified'
    : pet.status === 'toxic'
      ? 'Toxic to cats & dogs (ASPCA)'
      : 'Non-toxic to cats & dogs (ASPCA)'

export const UNVERIFIED_PET = 'Pet suitability not verified. Keep plants out of reach and check species-specific guidance.'

export const countIn = (id: CategoryId) => products.filter((p) => p.category === id).length
