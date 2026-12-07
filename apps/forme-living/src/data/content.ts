import type { MaterialSlug, RoomSlug, StyleSlug } from './catalog.ts'
import type { ImageKey } from './images.ts'

/* ---------------------------------------------------------------- Rooms */

export type RoomInfo = {
  slug: RoomSlug
  name: string
  phrase: string
  description: string
  image: ImageKey
  featuredCategories: string[]
  collections: string[]
}

export const rooms: RoomInfo[] = [
  {
    slug: 'living-room',
    name: 'Living Room',
    phrase: 'Gathering, proportion & soft daylight.',
    description:
      'Modular seating, low stone and oak coffee tables, textured area rugs and warm ambient floor lighting arranged around open circulation.',
    image: 'heroLiving',
    featuredCategories: ['Sofas & Seating', 'Tables', 'Lighting', 'Home Decor'],
    collections: ['quiet-form', 'living-edit'],
  },
  {
    slug: 'dining-room',
    name: 'Dining Room',
    phrase: 'Long timber tables and unhurried meals.',
    description:
      'Chamfered oak dining tables, sculptural chairs, tuck-under benches, fluted sideboards and anti-glare pendant lights.',
    image: 'dining',
    featuredCategories: ['Tables', 'Sofas & Seating', 'Storage & Shelving', 'Lighting'],
    collections: ['dining-edit', 'natural-edit'],
  },
  {
    slug: 'bedroom',
    name: 'Bedroom',
    phrase: 'Restful scale and quiet tactile layers.',
    description:
      'Low upholstered linen beds, timber frames, bedside cubes, six-drawer dressers and warm diffused bedside sconces.',
    image: 'bedroom',
    featuredCategories: ['Bedroom', 'Lighting', 'Home Decor & Textiles'],
    collections: ['restful-room', 'quiet-form'],
  },
  {
    slug: 'home-office',
    name: 'Home Office',
    phrase: 'Calm worktables and open architectural bays.',
    description:
      'Minimal writing desks with concealed cable channels, ergonomic timber seating, open modular shelving and focused task lighting.',
    image: 'office',
    featuredCategories: ['Tables', 'Storage & Shelving', 'Lighting'],
    collections: ['workspace-edit'],
  },
  {
    slug: 'reading-corner',
    name: 'Reading Corner',
    phrase: 'A chair, a lamp and a warm surface beside you.',
    description:
      'Deep-pitched timber lounge chairs paired with travertine-look plinth side tables, sculptural floor lamps and open bookcases.',
    image: 'lighting',
    featuredCategories: ['Sofas & Seating', 'Lighting', 'Tables'],
    collections: ['quiet-form', 'natural-edit'],
  },
]

export const roomBySlug = (slug?: string) => rooms.find((r) => r.slug === slug)

/* ---------------------------------------------------------------- Curated Collections */

export type CollectionInfo = {
  slug: string
  name: string
  phrase: string
  description: string
  image: ImageKey
  products: string[]
}

export const collections: CollectionInfo[] = [
  {
    slug: 'quiet-form',
    name: 'THE QUIET FORM',
    phrase: 'Warm, sculptural, understated.',
    description:
      'Signature pieces united by calm horizontal lines, rounded upholstery and pale oak or travertine-look surfaces.',
    image: 'heroLiving',
    products: ['arden-modular-sofa', 'luma-lounge-chair', 'noma-coffee-table', 'atelier-dining-table', 'arc-floor-lamp', 'still-decorative-bowl'],
  },
  {
    slug: 'natural-edit',
    name: 'THE NATURAL EDIT',
    phrase: 'Timber grain, stone & woven fibre.',
    description:
      'Natural oak, smoked walnut, matte stoneware and unbleached textiles paired across dining, living and bedroom rooms.',
    image: 'materials',
    products: ['atelier-dining-table', 'ellis-dining-bench', 'noma-coffee-table', 'glow-table-lamp', 'soft-form-area-rug', 'terra-ceramic-vase'],
  },
  {
    slug: 'living-edit',
    name: 'THE LIVING EDIT',
    phrase: 'Furnishing the central space.',
    description:
      'Seating, coffee tables, media storage and rugs scaled to compose a cohesive contemporary living room.',
    image: 'heroLiving',
    products: ['arden-modular-sofa', 'mira-curved-loveseat', 'noma-coffee-table', 'frame-media-cabinet', 'soft-form-area-rug', 'cloud-cushion-set'],
  },
  {
    slug: 'dining-edit',
    name: 'THE DINING EDIT',
    phrase: 'Proportioned for gathering.',
    description:
      'Tables, chairs, benches, fluted sideboards and overhead dome lighting sized for 6 to 10 guests.',
    image: 'dining',
    products: ['atelier-dining-table', 'kora-dining-chair', 'ellis-dining-bench', 'vale-sideboard', 'forma-pendant-light', 'still-decorative-bowl'],
  },
  {
    slug: 'restful-room',
    name: 'THE RESTFUL ROOM',
    phrase: 'Calm morning and evening routines.',
    description:
      'Low upholstered beds, timber nightstands, wide chests and warm diffused lamps for restorative spaces.',
    image: 'bedroom',
    products: ['sora-upholstered-bed', 'eira-bed-frame', 'haven-bedside-table', 'noor-bedroom-dresser', 'alto-storage-bench', 'glow-table-lamp'],
  },
  {
    slug: 'workspace-edit',
    name: 'THE WORKSPACE EDIT',
    phrase: 'Focused, uncluttered & domestic.',
    description:
      'Desks, modular shelving, task lamps and compact cabinets that blend seamlessly into residential interiors.',
    image: 'office',
    products: ['linea-writing-desk', 'kora-dining-chair', 'lune-desk-lamp', 'grid-modular-shelving', 'north-open-bookcase', 'cove-storage-unit'],
  },
]

export const collectionBySlug = (slug?: string) => collections.find((c) => c.slug === slug)

/* ---------------------------------------------------------------- Styles */

export type StyleInfo = {
  slug: StyleSlug
  name: string
  description: string
  direction: string
  image: ImageKey
}

export const stylesList: StyleInfo[] = [
  {
    slug: 'contemporary-minimal',
    name: 'Contemporary Minimal',
    description: 'Clean architectural silhouettes, generous negative space and restrained timber or stone lines.',
    direction: 'Porcelain walls, pale oak, matte charcoal and limestone.',
    image: 'heroLiving',
  },
  {
    slug: 'warm-modern',
    name: 'Warm Modern',
    description: 'Modern proportions softened through bouclé upholstery, warm walnut and terracotta accents.',
    direction: 'Warm ivory, smoked walnut, brushed bronze and clay.',
    image: 'dining',
  },
  {
    slug: 'scandinavian-inspired',
    name: 'Scandinavian Inspired',
    description: 'Daylight-driven timber pieces focused on everyday function, honest joinery and tactile textiles.',
    direction: 'White oak, soaped ash, oatmeal wool-look weaves and sage.',
    image: 'office',
  },
  {
    slug: 'organic-modern',
    name: 'Organic Modern',
    description: 'Curved loveseats, round travertine-look tables and matte stoneware vessels.',
    direction: 'Curved bouclé, travertine stone, raw linen and terracotta.',
    image: 'materials',
  },
  {
    slug: 'contemporary-classic',
    name: 'Contemporary Classic',
    description: 'Balanced symmetry, fluted credenzas and tailored upholstered seating with lasting poise.',
    direction: 'Fluted walnut, linen drapery tones and bronze lighting.',
    image: 'lighting',
  },
  {
    slug: 'quiet-luxury',
    name: 'Quiet Luxury',
    description: 'Unhurried material richness expressed through deep seating, monolithic plinths and soft ambient pools of light.',
    direction: 'Limestone, oatmeal bouclé, dark bronze and warm alabaster glow.',
    image: 'bedroom',
  },
]

export const styleBySlug = (slug?: string) => stylesList.find((s) => s.slug === slug)

/* ---------------------------------------------------------------- Materials */

export type MaterialInfo = {
  slug: MaterialSlug
  name: string
  character: string
  texture: string
  usage: string
  finishes: string[]
}

export const materialsList: MaterialInfo[] = [
  {
    slug: 'oak',
    name: 'Oak',
    character: 'Pale golden grain with subtle linear figuring that brightens rooms in daylight.',
    texture: 'Smooth matte satin finish that preserves natural open pores.',
    usage: 'Dining tables, chairs, shelving tiers, bed frames and sofa plinths.',
    finishes: ['Natural White Oak', 'Soaped Ash'],
  },
  {
    slug: 'walnut',
    name: 'Walnut',
    character: 'Deep warm espresso-brown tone that anchors light-filled interiors.',
    texture: 'Velvety satin surface paired naturally with bronze hardware.',
    usage: 'Sideboards, lounge chair frames, media cabinets and consoles.',
    finishes: ['Smoked Walnut'],
  },
  {
    slug: 'linen',
    name: 'Linen',
    character: 'Relaxed, breathable weave with natural subtle slub variation.',
    texture: 'Crisp yet soft hand-feel across tailored upholstery and shades.',
    usage: 'Sofa slip-looks, upholstered bed headboards, cushions and lamp drums.',
    finishes: ['Warm Linen', 'Muted Sage Weave'],
  },
  {
    slug: 'boucle',
    name: 'Bouclé',
    character: 'Looped architectural yarn creating soft shadow and sculptural volume.',
    texture: 'Plush, tactile and visually warm in neutral ivory tones.',
    usage: 'Modular sofas, curved loveseats, lounge chairs and cushions.',
    finishes: ['Oatmeal Bouclé'],
  },
  {
    slug: 'travertine',
    name: 'Travertine-Inspired Stone',
    character: 'Warm porous limestone appearance with calm horizontal mineral banding.',
    texture: 'Honed matte finish with soft natural tonal depth.',
    usage: 'Round coffee tables, sculptural plinth side tables and decorative bowls.',
    finishes: ['Warm Travertine-Look', 'Raw Limestone'],
  },
  {
    slug: 'metal',
    name: 'Metal',
    character: 'Slender brushed bronze and powder-coated charcoal frames providing quiet structural contrast.',
    texture: 'Fine directional brush or velvet matte powder finish.',
    usage: 'Floor lamps, shelving uprights, desk frames and wall sconces.',
    finishes: ['Brushed Bronze', 'Matte Charcoal', 'Muted Sage Powder-Coat'],
  },
  {
    slug: 'ceramic',
    name: 'Ceramic',
    character: 'Earthy matte stoneware shapes fired in clay, chalk ivory and charcoal glazes.',
    texture: 'Raw mineral exterior with smooth sealed interior.',
    usage: 'Table lamp bases, sculptural vases and centerpiece bowls.',
    finishes: ['Terracotta Matte', 'Chalk Stoneware', 'Charcoal Stoneware'],
  },
  {
    slug: 'natural-fiber',
    name: 'Natural-Fiber Textiles',
    character: 'Woven wool-look rugs and basketweave throws bringing acoustic warmth underfoot.',
    texture: 'Dense looped pile and loose fringed throws.',
    usage: 'Large area rugs and sofa or bed throws.',
    finishes: ['Warm Limestone Weave', 'Natural Sand', 'Oatmeal'],
  },
]

/* ---------------------------------------------------------------- Room Sets (Bundles) */

export type RoomSet = {
  slug: string
  name: string
  room: RoomSlug
  phrase: string
  lead: string
  products: string[]
  image: ImageKey
}

export const roomSets: RoomSet[] = [
  {
    slug: 'living-room-essentials',
    name: 'Living Room Essentials',
    room: 'living-room',
    phrase: 'Sofa, table, rug & light.',
    lead: 'ARDEN modular sofa paired with NOMA coffee table, SOFT FORM rug and ARC floor lamp.',
    products: ['arden-modular-sofa', 'noma-coffee-table', 'soft-form-area-rug', 'arc-floor-lamp'],
    image: 'heroLiving',
  },
  {
    slug: 'the-dining-set',
    name: 'The Dining Set',
    room: 'dining-room',
    phrase: 'Table, bench, chairs & pendant.',
    lead: 'ATELIER oak table anchored by two KORA chairs, ELLIS bench and FORMA dome pendant.',
    products: ['atelier-dining-table', 'kora-dining-chair', 'ellis-dining-bench', 'forma-pendant-light'],
    image: 'dining',
  },
  {
    slug: 'restful-bedroom',
    name: 'The Restful Bedroom',
    room: 'bedroom',
    phrase: 'Bed, bedside, lamp & bench.',
    lead: 'SORA upholstered bed flanked by HAVEN bedside table, GLOW lamp and ALTO storage bench.',
    products: ['sora-upholstered-bed', 'haven-bedside-table', 'glow-table-lamp', 'alto-storage-bench'],
    image: 'bedroom',
  },
  {
    slug: 'reading-corner',
    name: 'The Reading Corner',
    room: 'reading-corner',
    phrase: 'Chair, plinth, lamp & throw.',
    lead: 'LUMA lounge chair paired with ORBIT side table, ARC floor lamp and WEAVE throw.',
    products: ['luma-lounge-chair', 'orbit-side-table', 'arc-floor-lamp', 'weave-textured-throw'],
    image: 'lighting',
  },
  {
    slug: 'modern-workspace',
    name: 'Modern Workspace',
    room: 'home-office',
    phrase: 'Desk, chair, lamp & shelving.',
    lead: 'LINEA writing desk with KORA chair, LUNE task lamp and GRID modular shelving.',
    products: ['linea-writing-desk', 'kora-dining-chair', 'lune-desk-lamp', 'grid-modular-shelving'],
    image: 'office',
  },
]

/* ---------------------------------------------------------------- Lookbook */

export type LookbookStory = {
  slug: string
  number: string
  title: string
  room: RoomSlug
  collection: string
  description: string
  image: ImageKey
  products: string[]
}

export const lookbookStories: LookbookStory[] = [
  {
    slug: 'slower-living-room',
    number: '01',
    title: 'A Slower Living Room',
    room: 'living-room',
    collection: 'quiet-form',
    description:
      'Low seating in oatmeal bouclé opens sightlines across limestone walls, leaving space around a 95 cm travertine-look round table.',
    image: 'heroLiving',
    products: ['arden-modular-sofa', 'noma-coffee-table', 'soft-form-area-rug', 'terra-ceramic-vase'],
  },
  {
    slug: 'art-of-natural-light',
    number: '02',
    title: 'The Art of Natural Light',
    room: 'bedroom',
    collection: 'restful-room',
    description:
      'Diffused daylight across washed linen, pale oak cubes and matte stoneware balances shadow with quiet warmth.',
    image: 'bedroom',
    products: ['sora-upholstered-bed', 'haven-bedside-table', 'glow-table-lamp', 'weave-textured-throw'],
  },
  {
    slug: 'dining-to-gather',
    number: '03',
    title: 'A Dining Space to Gather',
    room: 'dining-room',
    collection: 'dining-edit',
    description:
      'Pairing sculpted timber chairs on one side with an open dining bench on the other keeps a 210 cm oak table visually light.',
    image: 'dining',
    products: ['atelier-dining-table', 'kora-dining-chair', 'ellis-dining-bench', 'forma-pendant-light'],
  },
  {
    slug: 'quiet-corners',
    number: '04',
    title: 'Quiet Corners',
    room: 'reading-corner',
    collection: 'quiet-form',
    description:
      'Warm bronze lighting over smoked walnut storage and matte terracotta vessels turns an unused wall into an evening retreat.',
    image: 'lighting',
    products: ['arc-floor-lamp', 'vale-sideboard', 'terra-ceramic-vase', 'luma-lounge-chair'],
  },
  {
    slug: 'warm-minimal-living',
    number: '05',
    title: 'Warm Minimal Living',
    room: 'living-room',
    collection: 'natural-edit',
    description:
      'Natural oak, walnut, bouclé, terracotta linen and travertine textures composed to complement rather than compete.',
    image: 'materials',
    products: ['mira-curved-loveseat', 'orbit-side-table', 'still-decorative-bowl', 'cloud-cushion-set'],
  },
  {
    slug: 'modern-home-office',
    number: '06',
    title: 'The Modern Home Office',
    room: 'home-office',
    collection: 'workspace-edit',
    description:
      'Residential worktables with concealed cables and open shelving bays that feel calm long after the laptop closes.',
    image: 'office',
    products: ['linea-writing-desk', 'kora-dining-chair', 'grid-modular-shelving', 'lune-desk-lamp'],
  },
]

/* ---------------------------------------------------------------- Journal */

export type Article = {
  slug: string
  title: string
  category: string
  dek: string
  minutes: number
  date: string
  image: ImageKey
  sections: Array<{ heading: string; body: string[] }>
  related: string[]
}

export const articles: Article[] = [
  {
    slug: 'understanding-furniture-proportions',
    title: 'Understanding Furniture Proportions',
    category: 'Architecture',
    dek: 'How clearances, seat depths and rug borders work together to keep a room comfortable.',
    minutes: 5,
    date: '2026-11-22',
    image: 'heroLiving',
    sections: [
      {
        heading: 'Leave space to move',
        body: [
          'A room feels calm when circulation paths stay clear. Between a sofa front and coffee table edge, leaving 40 to 45 cm allows easy passage while keeping drinks within arm’s reach.',
          'Around dining tables, planning roughly 75 to 90 cm from the tabletop edge to the nearest wall lets chairs pull back smoothly.',
        ],
      },
      {
        heading: 'Anchor with the rug, not the other way around',
        body: [
          'Choosing an area rug that extends under at least the front legs of sofas and lounge chairs ties seating together visually instead of leaving pieces floating.',
        ],
      },
    ],
    related: ['arden-modular-sofa', 'noma-coffee-table', 'soft-form-area-rug'],
  },
  {
    slug: 'creating-better-living-room-layout',
    title: 'Creating a Better Living Room Layout',
    category: 'Planning',
    dek: 'Balancing conversational angles, focal points and natural window light.',
    minutes: 6,
    date: '2026-11-12',
    image: 'dining',
    sections: [
      {
        heading: 'Start with the largest footprint',
        body: [
          'Place the primary sofa or dining table first using exact width and depth in centimetres before adding side tables and lamps.',
          'Our 2D Room Planner and PDP Room Fit Checker help preview basic rectangular clearances before rearranging a room.',
        ],
      },
      {
        heading: 'Mix rectilinear and curved forms',
        body: [
          'Pairing a rectangular sofa with a round coffee table or curved accent chair breaks up parallel room walls and softens walkways.',
        ],
      },
    ],
    related: ['mira-curved-loveseat', 'noma-coffee-table', 'luma-lounge-chair'],
  },
  {
    slug: 'how-to-style-reading-corner',
    title: 'How to Style a Reading Corner',
    category: 'Living',
    dek: 'Three essential elements — a relaxed seat pitch, a warm pool of light and a small surface.',
    minutes: 4,
    date: '2026-10-29',
    image: 'lighting',
    sections: [
      {
        heading: 'Seat height and arm support',
        body: [
          'Lounge chairs sit slightly lower than dining chairs (around 40 cm), encouraging a relaxed posture.',
          'Place a side table roughly level with the armrest (around 50 cm) so reaching a cup or book feels effortless.',
        ],
      },
      {
        heading: 'Direct warm light behind the shoulder',
        body: [
          'An arched floor lamp or diffused sconce placed slightly behind the chair prevents glare on paper pages.',
        ],
      },
    ],
    related: ['luma-lounge-chair', 'orbit-side-table', 'arc-floor-lamp'],
  },
  {
    slug: 'exploring-natural-furniture-materials',
    title: 'Exploring Natural Furniture Materials',
    category: 'Materials',
    dek: 'Oak, walnut, bouclé, linen and travertine-inspired stone — pairing tones without visual noise.',
    minutes: 5,
    date: '2026-10-14',
    image: 'materials',
    sections: [
      {
        heading: 'Contrast texture, keep palette quiet',
        body: [
          'Monochrome neutral rooms feel rich rather than flat when smooth matte stone sits beside looped bouclé, open-grain oak and unglazed ceramics.',
        ],
      },
      {
        heading: 'Limiting wood tones per room',
        body: [
          'Anchoring a space with one dominant timber tone — such as natural white oak — and introducing darker walnut or bronze as smaller accents keeps rooms cohesive.',
        ],
      },
    ],
    related: ['atelier-dining-table', 'still-decorative-bowl', 'terra-ceramic-vase'],
  },
  {
    slug: 'small-space-living-ideas',
    title: 'Small-Space Living Ideas',
    category: 'Architecture',
    dek: 'Slim console depths, benches that tuck under tables and raised legs that keep floors visible.',
    minutes: 5,
    date: '2026-09-28',
    image: 'office',
    sections: [
      {
        heading: 'Keep floor lines visible',
        body: [
          'Furniture raised 14 to 24 cm on slender legs allows natural daylight to travel underneath, helping compact rooms feel noticeably wider.',
        ],
      },
      {
        heading: 'Choose dual-purpose pieces',
        body: [
          'A tuck-under dining bench clears narrow rooms after meals, while an upholstered storage bench conceals extra throws at the foot of a bed.',
        ],
      },
    ],
    related: ['ellis-dining-bench', 'aurel-console-table', 'alto-storage-bench'],
  },
  {
    slug: 'choosing-furniture-for-calm-bedroom',
    title: 'Choosing Furniture for a Calm Bedroom',
    category: 'Bedroom',
    dek: 'Low headboards, mattress-height nightstands and warm indirect lighting.',
    minutes: 4,
    date: '2026-09-10',
    image: 'bedroom',
    sections: [
      {
        heading: 'Keep storage low and horizontal',
        body: [
          'A wide, waist-height dresser paired with compact bedside tables preserves wall breathability and lets window light cross the room.',
        ],
      },
      {
        heading: 'Layer soft bedside light',
        body: [
          'Swapping overhead glare for diffused ceramic table lamps or indirect wall sconces makes evenings immediately quieter.',
        ],
      },
    ],
    related: ['sora-upholstered-bed', 'haven-bedside-table', 'glow-table-lamp'],
  },
]

export const articleBySlug = (slug?: string) => articles.find((a) => a.slug === slug)

/* ---------------------------------------------------------------- FAQ */

export const faq: Array<{ q: string; a: string }> = [
  {
    q: 'How do I understand furniture dimensions?',
    a: 'Every product page shows assembled dimensions in centimetres alongside a visual orthographic SVG diagram mapping width, depth, height and clearances directly to the piece. Packaged box sizes are listed separately.',
  },
  {
    q: 'What material and finish options are available?',
    a: 'Depending on the piece, you can switch between sample bouclé, linen and wool-look upholsteries, natural oak, walnut and ash timber tones, travertine-look stone, ceramics and brushed metals. All finishes shown are illustrative demo options.',
  },
  {
    q: 'How do I know whether a product fits my room?',
    a: 'Use the interactive Room Fit Checker on each product page to test your room width and depth (plus 90° rotation and clearance margin), or arrange multiple pieces together in the 2D Room Planner. Note: basic footprint checks do not measure doorways, stairs or elevators—always measure delivery access separately.',
  },
  {
    q: 'Can I compare furniture products?',
    a: 'Yes. Add up to three products to Compare from any card, quick view or product page, then open Compare to view aligned specs and toggle “Show differences only”.',
  },
  {
    q: 'How do room collections work?',
    a: 'Curated rooms and room sets group coordinated furniture pieces from the central catalog, summing their sample BDT prices transparently without fabricated bundle discounts.',
  },
  {
    q: 'Are sample delivery details real?',
    a: 'No. Delivery estimates, assembly times, weight notes and shipping fees (such as Inside Dhaka / Outside Dhaka demo tiers) are illustrative demonstration data only.',
  },
  {
    q: 'Can I save products?',
    a: 'Yes. Tap the heart on any product to store it in your Wishlist along with your selected finish and configuration in this browser only.',
  },
  {
    q: 'Does the checkout place a real order?',
    a: 'No. The checkout is a frontend demonstration only: no real payment credentials are collected, nothing is charged, and no order or delivery is created.',
  },
  {
    q: 'Is FORME LIVING a live furniture retailer?',
    a: 'No. FORME LIVING is a fictional furniture and interior-lifestyle store concept created by DevEngine.',
  },
]
