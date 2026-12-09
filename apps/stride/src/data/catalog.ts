import type { CollectionSlug, ShoeSize, Sneaker } from '../types/store.ts'

export const SHOE_SIZES: ShoeSize[] = ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11']

export const ILLUSTRATIVE_SIZE_GUIDE: Array<{
  uk: ShoeSize
  eu: string
  footCm: string
  fitTip: string
}> = [
  { uk: 'UK 6', eu: 'EU 40', footCm: '25.0 cm', fitTip: 'Narrower forefoot; measure both feet seated/standing.' },
  { uk: 'UK 7', eu: 'EU 41', footCm: '25.8 cm', fitTip: 'Allow ~0.8 cm toe room ahead of your longest toe.' },
  { uk: 'UK 8', eu: 'EU 42', footCm: '26.7 cm', fitTip: 'Standard daily medium width benchmark in this demo catalog.' },
  { uk: 'UK 9', eu: 'EU 43', footCm: '27.5 cm', fitTip: 'Choose based on afternoon foot length when feet expand slightly.' },
  { uk: 'UK 10', eu: 'EU 44.5', footCm: '28.4 cm', fitTip: 'For thicker athletic socks, verify heel lockdown comfort.' },
  { uk: 'UK 11', eu: 'EU 46', footCm: '29.2 cm', fitTip: 'Wide-toe box court pairs may feel roomier than knit runners.' },
]

export const COLLECTIONS: Array<{
  slug: CollectionSlug
  name: string
  tagline: string
  description: string
  imageSlug: string
  imageAlt: string
}> = [
  {
    slug: 'lifestyle',
    name: 'Lifestyle',
    tagline: 'Clean street proportions for everyday wear.',
    description: 'Low-top canvas, soft full-grain leather and textured knit pairs designed around daily city walking.',
    imageSlug: 'stride-street-01',
    imageAlt: 'Textured black and white lifestyle sneaker perched on concrete city stairs',
  },
  {
    slug: 'running',
    name: 'Running',
    tagline: 'Sculpted knit uppers with beveled heel profiles.',
    description: 'Breathable open-mesh daily runners and light-weight road silhouettes built around comfortable daily cadence.',
    imageSlug: 'stride-pace',
    imageAlt: 'Sculpted slate knit runner photographed in side studio profile',
  },
  {
    slug: 'training',
    name: 'Training',
    tagline: 'Wide heel bases built for grounded floor work.',
    description: 'Supportive cage overlays and lateral sidewall structure tailored for gym intervals and studio sessions.',
    imageSlug: 'stride-train',
    imageAlt: 'Cool grey flat-sole training sneaker pair photographed from side elevation',
  },
  {
    slug: 'court',
    name: 'Court',
    tagline: 'Pivoting rubber cupsoles rooted in heritage court lines.',
    description: 'Stitched leather panels, crisp collar cushioning and grippy herringbone-style tread for court & street styling.',
    imageSlug: 'stride-court-01',
    imageAlt: 'Classic cream and navy court low-top pair on dark surface',
  },
]

export const sneakers: Sneaker[] = [
  // ================= COLLECTION 01 — LIFESTYLE (4) =================
  {
    id: 'stride-street-01',
    slug: 'stride-street-01',
    sku: 'STR-01',
    name: 'STRIDE STREET 01',
    shortDescription: 'Speckled knit upper paired with sculpted EVA-style block midsole.',
    collection: 'lifestyle',
    category: 'Lifestyle · Knit Low-Top',
    price: 8900,
    previousPrice: 9800,
    imageSlug: 'stride-street-01',
    gallery: [
      { slug: 'stride-street-01', caption: 'Primary urban step view — representative colorway photography' },
      { slug: 'alt-outfit-flatlay', caption: 'Styled overhead monochrome outfit composition' },
      { slug: 'ed-detail-macro', caption: 'Close-up panel stitch & overlay texture study' },
    ],
    colors: [
      { name: 'Carbon Speckle / White', hex: '#232528', imageSlug: 'stride-street-01' },
      { name: 'Chalk / Asphalt', hex: '#D8D4CB' },
      { name: 'Signal Trim', hex: '#E84A22' },
    ],
    sizes: { 'UK 6': true, 'UK 7': true, 'UK 8': true, 'UK 9': true, 'UK 10': true, 'UK 11': false },
    material: 'Breathable multi-tone engineered knit upper with molded TPU heel bumper',
    features: ['Quick pull heel tab', 'Cushioned inner ankle collar', 'Dual-density sample outsole look'],
    specs: [
      { label: 'Sample Drop', value: '8 mm' },
      { label: 'Lacing', value: 'Flat braided cotton-poly blend' },
      { label: 'Fit Note', value: 'True-to-UK length (illustrative)' },
    ],
    tags: ['lifestyle', 'knit', 'urban', 'black white', 'street'],
    isFeatured: true,
    isNew: true,
    availability: 'New Drop',
    relatedIds: ['stride-daily', 'stride-form', 'stride-pace'],
  },
  {
    id: 'stride-daily',
    slug: 'stride-daily',
    sku: 'STR-02',
    name: 'STRIDE DAILY',
    shortDescription: 'Relaxed low-cut canvas silhouette with vulcanized-style foxing tape.',
    collection: 'lifestyle',
    category: 'Lifestyle · Canvas Low',
    price: 5800,
    imageSlug: 'stride-daily',
    gallery: [
      { slug: 'stride-daily', caption: 'Worn street-brick daylight profile' },
      { slug: 'alt-canvas-studio', caption: 'Clean studio chalk canvas colorway' },
    ],
    colors: [
      { name: 'Indigo Wash', hex: '#2B4257', imageSlug: 'stride-daily' },
      { name: 'Chalk Canvas', hex: '#F0EDE5', imageSlug: 'alt-canvas-studio' },
    ],
    sizes: { 'UK 6': true, 'UK 7': true, 'UK 8': true, 'UK 9': false, 'UK 10': true, 'UK 11': true },
    material: 'Heavyweight 12 oz washed cotton canvas with contrast stitch & toe cap',
    features: ['Reinforced metal eyelet grommets', 'Waffle-inspired rubber outsole', 'Removable sample footbed'],
    specs: [
      { label: 'Collar', value: 'Low-cut unpadded profile' },
      { label: 'Sole Trim', value: 'Off-white rubber foxing' },
      { label: 'Fit Note', value: 'Slim casual profile' },
    ],
    tags: ['lifestyle', 'canvas', 'indigo', 'casual', 'daily'],
    isFeatured: true,
    isNew: false,
    availability: 'Sample In Stock',
    relatedIds: ['stride-retro', 'stride-street-01', 'stride-form'],
  },
  {
    id: 'stride-retro',
    slug: 'stride-retro',
    sku: 'STR-03',
    name: 'STRIDE RETRO',
    shortDescription: 'Heritage high-collar canvas build with crisp contrast cap toe.',
    collection: 'lifestyle',
    category: 'Lifestyle · Heritage High',
    price: 6400,
    imageSlug: 'stride-retro',
    gallery: [
      { slug: 'stride-retro', caption: 'Crimson heritage worn overhead view' },
      { slug: 'alt-canvas-studio', caption: 'Clean monochrome low companion frame' },
    ],
    colors: [
      { name: 'Brick Crimson', hex: '#9D2929', imageSlug: 'stride-retro' },
      { name: 'Vintage Cream', hex: '#E8E3D5', imageSlug: 'alt-canvas-studio' },
    ],
    sizes: { 'UK 6': false, 'UK 7': true, 'UK 8': true, 'UK 9': true, 'UK 10': true, 'UK 11': false },
    material: 'Dyed woven canvas upper with rubber toe guard & ankle pull loop',
    features: ['Extended 7-eyelet lacing', 'Ribbed toe bumper', 'High collar ankle coverage'],
    specs: [
      { label: 'Cut', value: 'High-top silhouette' },
      { label: 'Midsole', value: 'Wrapped rubber cup' },
      { label: 'Fit Note', value: 'Half-size room recommended for wide feet' },
    ],
    tags: ['lifestyle', 'retro', 'high-top', 'red', 'canvas'],
    isFeatured: true,
    isNew: false,
    availability: 'Sample In Stock',
    relatedIds: ['stride-daily', 'stride-court-pro', 'stride-street-01'],
  },
  {
    id: 'stride-form',
    slug: 'stride-form',
    sku: 'STR-04',
    name: 'STRIDE FORM',
    shortDescription: 'Smooth minimal white upper with contrasting dark heel tab.',
    collection: 'lifestyle',
    category: 'Lifestyle · Minimalist Court-Low',
    price: 9400,
    imageSlug: 'stride-form',
    gallery: [
      { slug: 'stride-form', caption: 'Clean low-top leather profile on matte black surface' },
      { slug: 'ed-detail-macro', caption: 'Side panel overlay & tonal stitch detail' },
      { slug: 'alt-canvas-studio', caption: 'Bright canvas companion silhouette' },
    ],
    colors: [
      { name: 'Pure White / Jet Heel', hex: '#F7F7F5', imageSlug: 'stride-form' },
      { name: 'Bone / Charcoal', hex: '#DBD6CC' },
    ],
    sizes: { 'UK 6': true, 'UK 7': true, 'UK 8': true, 'UK 9': true, 'UK 10': false, 'UK 11': true },
    material: 'Full-grain smooth synthetic & coated leather panels with soft collar',
    features: ['Tonal panel layering', 'Low-profile cupsole', 'Soft-lined tongue'],
    specs: [
      { label: 'Upper', value: 'Minimalist smooth panels' },
      { label: 'Collar', value: 'Padded micro-suede lining' },
      { label: 'Fit Note', value: 'Structured medium fit' },
    ],
    tags: ['lifestyle', 'white', 'minimal', 'leather', 'clean'],
    isFeatured: true,
    isNew: true,
    availability: 'New Drop',
    relatedIds: ['stride-court-01', 'stride-daily', 'stride-street-01'],
  },

  // ================= COLLECTION 02 — RUNNING (3) =================
  {
    id: 'stride-pace',
    slug: 'stride-pace',
    sku: 'STR-05',
    name: 'STRIDE PACE',
    shortDescription: 'Curved rocker-inspired road runner with single-piece sculpted knit.',
    collection: 'running',
    category: 'Running · Daily Road Runner',
    price: 11200,
    previousPrice: 12400,
    imageSlug: 'stride-pace',
    gallery: [
      { slug: 'stride-pace', caption: 'Side elevation on gallery white ground' },
      { slug: 'ed-everyday', caption: 'Urban road runner pre-stride lace check' },
    ],
    colors: [
      { name: 'Slate Graphite', hex: '#5E6268', imageSlug: 'stride-pace' },
      { name: 'Signal Black / Orange', hex: '#FF5A24' },
    ],
    sizes: { 'UK 6': true, 'UK 7': true, 'UK 8': true, 'UK 9': true, 'UK 10': true, 'UK 11': false },
    material: 'Lightweight mono-knit mesh with beveled foam-style heel geometry',
    features: ['Beveled heel bevel contour', 'Extended heel pull geometry', 'Breathable midfoot zone'],
    specs: [
      { label: 'Use', value: 'Daily urban walking & light jogging (sample)' },
      { label: 'Heel Stack', value: 'Medium sculpted stack (illustrative)' },
      { label: 'Fit Note', value: 'Snug sock-like forefoot' },
    ],
    tags: ['running', 'slate', 'runner', 'rocker', 'knit'],
    isFeatured: true,
    isNew: true,
    availability: 'New Drop',
    relatedIds: ['stride-velocity', 'stride-aero', 'stride-train'],
  },
  {
    id: 'stride-velocity',
    slug: 'stride-velocity',
    sku: 'STR-06',
    name: 'STRIDE VELOCITY',
    shortDescription: 'Open-knit marled runner anchored on a clean white curved sole.',
    collection: 'running',
    category: 'Running ·Tempo Knit',
    price: 10500,
    imageSlug: 'stride-velocity',
    gallery: [
      { slug: 'stride-velocity', caption: 'Clean lateral runner profile' },
      { slug: 'ed-hero', caption: 'Heel stack detail with contrasting accent block' },
    ],
    colors: [
      { name: 'Static Ash / Obsidian', hex: '#383B40', imageSlug: 'stride-velocity' },
      { name: 'Charcoal / Flame', hex: '#E84A22', imageSlug: 'ed-hero' },
    ],
    sizes: { 'UK 6': false, 'UK 7': true, 'UK 8': true, 'UK 9': true, 'UK 10': true, 'UK 11': true },
    material: 'Two-tone fly-knit inspired ventilated textile with internal heel clip',
    features: ['Lockdown flat eyelets', 'Flexible forefoot grooves', 'Padded heel pillow'],
    specs: [
      { label: 'Upper', value: 'Open-cell ventilated weave' },
      { label: 'Outsole', value: 'Textured traction pods (sample)' },
      { label: 'Fit Note', value: 'True to UK size' },
    ],
    tags: ['running', 'knit', 'tempo', 'runner', 'ash'],
    isFeatured: true,
    isNew: false,
    availability: 'Sample In Stock',
    relatedIds: ['stride-pace', 'stride-aero', 'stride-flex'],
  },
  {
    id: 'stride-aero',
    slug: 'stride-aero',
    sku: 'STR-07',
    name: 'STRIDE AERO',
    shortDescription: 'Streamlined knit slip-and-lace hybrid silhouette with ribbed midsole.',
    collection: 'running',
    category: 'Running · Lightweight Knit',
    price: 11800,
    imageSlug: 'stride-aero',
    gallery: [
      { slug: 'stride-aero', caption: 'Open daylight side silhouette highlighting knit weave' },
      { slug: 'ed-street-worn', caption: 'Dynamic mid-air city motion study' },
    ],
    colors: [
      { name: 'Oreo Mist / Ivory', hex: '#1E1E20', imageSlug: 'stride-aero' },
      { name: 'Raw Cream / Black', hex: '#EAE5DA' },
    ],
    sizes: { 'UK 6': true, 'UK 7': false, 'UK 8': true, 'UK 9': true, 'UK 10': true, 'UK 11': false },
    material: 'Stretch-knit collar with contrasting cream ribbed midsole wrap',
    features: ['Step-in sock cuff', 'Ribbed sidewall tooling', 'Featherweight build aesthetic'],
    specs: [
      { label: 'Collar', value: 'Continuous elastic knit' },
      { label: 'Midsole', value: 'Ribbed sample foam carrier' },
      { label: 'Fit Note', value: 'Snug collar entry' },
    ],
    tags: ['running', 'knit', 'lightweight', 'streetwear', 'slip'],
    isFeatured: false,
    isNew: true,
    availability: 'Limited Run Demo',
    relatedIds: ['stride-pace', 'stride-velocity', 'stride-street-01'],
  },

  // ================= COLLECTION 03 — TRAINING (2) =================
  {
    id: 'stride-flex',
    slug: 'stride-flex',
    sku: 'STR-08',
    name: 'STRIDE FLEX',
    shortDescription: 'All-black utility trainer with durable toe bumper & dark tread.',
    collection: 'training',
    category: 'Training · All-Black Utility',
    price: 8200,
    imageSlug: 'stride-flex',
    gallery: [
      { slug: 'stride-flex', caption: 'Worn triple-black outdoor utility view' },
      { slug: 'stride-train', caption: 'Companion training studio silhouette' },
    ],
    colors: [
      { name: 'Triple Obsidian', hex: '#141414', imageSlug: 'stride-flex' },
      { name: 'Graphite Slate', hex: '#484B4F', imageSlug: 'stride-train' },
    ],
    sizes: { 'UK 6': true, 'UK 7': true, 'UK 8': true, 'UK 9': true, 'UK 10': false, 'UK 11': true },
    material: 'Ripstop mesh and tonal suede overlays designed around scuff resistance',
    features: ['Flat heel base aesthetic', 'Tonal dark laces', 'Wrapped toe mudguard'],
    specs: [
      { label: 'Base', value: 'Low-stack flat court/gym feel' },
      { label: 'Upper', value: 'Abrasion-inspired ripstop + overlay' },
      { label: 'Fit Note', value: 'Balanced standard width' },
    ],
    tags: ['training', 'black', 'gym', 'utility', 'dark'],
    isFeatured: true,
    isNew: false,
    availability: 'Sample In Stock',
    relatedIds: ['stride-train', 'stride-pace', 'stride-velocity'],
  },
  {
    id: 'stride-train',
    slug: 'stride-train',
    sku: 'STR-09',
    name: 'STRIDE TRAIN',
    shortDescription: 'Lateral outrigger stability silhouette built for gym floors.',
    collection: 'training',
    category: 'Training · Cross-Trainer',
    price: 9900,
    imageSlug: 'stride-train',
    gallery: [
      { slug: 'stride-train', caption: 'Clean studio lateral side-profile showing midfoot wrap' },
      { slug: 'stride-flex', caption: 'Worn outdoor monochrome option' },
    ],
    colors: [
      { name: 'Ash Silver / Glacier', hex: '#B9BEC4', imageSlug: 'stride-train' },
      { name: 'Stealth Ink', hex: '#232325', imageSlug: 'stride-flex' },
    ],
    sizes: { 'UK 6': true, 'UK 7': true, 'UK 8': true, 'UK 9': true, 'UK 10': true, 'UK 11': false },
    material: 'Structured mesh upper reinforced with side rubberized stabilizer flange',
    features: ['Wide heel platform look', 'Sidewall forefoot wrap', 'Secure lace cage'],
    specs: [
      { label: 'Structure', value: 'Reinforced lateral sidewall' },
      { label: 'Drop', value: 'Low flat-to-floor stance' },
      { label: 'Fit Note', value: 'Wide forefoot room' },
    ],
    tags: ['training', 'gym', 'grey', 'trainer', 'cross'],
    isFeatured: true,
    isNew: false,
    availability: 'Sample In Stock',
    relatedIds: ['stride-flex', 'stride-pace', 'stride-motion'],
  },

  // ================= COLLECTION 04 — COURT (3) =================
  {
    id: 'stride-court-01',
    slug: 'stride-court-01',
    sku: 'STR-10',
    name: 'STRIDE COURT 01',
    shortDescription: 'Heritage court stripes over soft chalk leather & navy heel counter.',
    collection: 'court',
    category: 'Court · Classic Court Low',
    price: 8600,
    imageSlug: 'stride-court-01',
    gallery: [
      { slug: 'stride-court-01', caption: 'Full pair studio overview on dark backdrop' },
      { slug: 'alt-court-worn', caption: 'Outdoor concrete court worn styling' },
    ],
    colors: [
      { name: 'Chalk / Navy / Rust', hex: '#D8CFC2', imageSlug: 'stride-court-01' },
      { name: 'Court White / Crimson', hex: '#C83E2B', imageSlug: 'alt-court-worn' },
    ],
    sizes: { 'UK 6': true, 'UK 7': true, 'UK 8': true, 'UK 9': false, 'UK 10': true, 'UK 11': true },
    material: 'Supple grain panels with stitched side stripes & low rubber cupsole',
    features: ['Stitched heritage quarter stripes', 'Perforated side panels', 'Low-cut court collar'],
    specs: [
      { label: 'Cupsole', value: 'Stitch-down perimeter cup' },
      { label: 'Lining', value: 'Soft padded cotton textile' },
      { label: 'Fit Note', value: 'Standard UK court fit' },
    ],
    tags: ['court', 'vintage', 'leather', 'stripe', 'white'],
    isFeatured: true,
    isNew: false,
    availability: 'Sample In Stock',
    relatedIds: ['stride-court-pro', 'stride-form', 'stride-motion'],
  },
  {
    id: 'stride-court-pro',
    slug: 'stride-court-pro',
    sku: 'STR-11',
    name: 'STRIDE COURT PRO',
    shortDescription: 'Tonal scarlet mid-cut court statement shoe with high ankle support look.',
    collection: 'court',
    category: 'Court · Mid-Top Statement',
    price: 12400,
    previousPrice: 13500,
    imageSlug: 'stride-court-pro',
    gallery: [
      { slug: 'stride-court-pro', caption: 'Dramatic studio portrait in monochrome crimson' },
      { slug: 'alt-court-worn', caption: 'Court-ready high-contrast worn perspective' },
    ],
    colors: [
      { name: 'Signal Scarlet', hex: '#C4342D', imageSlug: 'stride-court-pro' },
      { name: 'Team White / Crimson', hex: '#EAEAEA', imageSlug: 'alt-court-worn' },
    ],
    sizes: { 'UK 6': false, 'UK 7': true, 'UK 8': true, 'UK 9': true, 'UK 10': true, 'UK 11': false },
    material: 'Tumbled grain upper with matte midsole and high padded collar',
    features: ['Extended collar wrap', 'Perforated vamp vents', 'Tonal flat woven laces'],
    specs: [
      { label: 'Profile', value: 'Mid-high basketball-inspired court cut' },
      { label: 'Collar', value: 'Sculpted dual-foam cuff' },
      { label: 'Fit Note', value: 'Snug ankle; true length' },
    ],
    tags: ['court', 'crimson', 'red', 'mid-top', 'basketball'],
    isFeatured: false,
    isNew: true,
    availability: 'New Drop',
    relatedIds: ['stride-court-01', 'stride-retro', 'stride-motion'],
  },
  {
    id: 'stride-motion',
    slug: 'stride-motion',
    sku: 'STR-12',
    name: 'STRIDE MOTION',
    shortDescription: 'Pivot-zone court sole with contrast aqua/white athletic paneling.',
    collection: 'court',
    category: 'Court · Pivot Studio & Street',
    price: 9200,
    imageSlug: 'stride-motion',
    gallery: [
      { slug: 'stride-motion', caption: 'Top-down profile alongside dual pivot-circle outsole tread' },
      { slug: 'alt-court-game', caption: 'Outdoor hardcourt lifestyle session' },
    ],
    colors: [
      { name: 'Black / Teal / Cloud', hex: '#14A0B0', imageSlug: 'stride-motion' },
      { name: 'Court Concrete Mix', hex: '#282B30', imageSlug: 'alt-court-game' },
    ],
    sizes: { 'UK 6': true, 'UK 7': true, 'UK 8': true, 'UK 9': true, 'UK 10': true, 'UK 11': true },
    material: 'Synthetic suede panels paired with dual-zone spin-point outsole',
    features: ['Dual forefoot & heel pivot circles', 'Padded heel pocket', 'Lightweight flex collar'],
    specs: [
      { label: 'Outsole', value: 'Smooth pivot pods in rubber cupsole' },
      { label: 'Weight Est.', value: 'Lightweight demo build' },
      { label: 'Fit Note', value: 'All UK 6–11 sample sizes shown' },
    ],
    tags: ['court', 'pivot', 'teal', 'motion', 'street'],
    isFeatured: false,
    isNew: false,
    availability: 'Sample In Stock',
    relatedIds: ['stride-court-01', 'stride-court-pro', 'stride-train'],
  },
]

export const sneakerById = (id: string) => sneakers.find((s) => s.id === id)
export const collectionBySlug = (slug: CollectionSlug) => COLLECTIONS.find((c) => c.slug === slug)
export const money = (amount: number) => `৳${amount.toLocaleString('en-US')}`

export const WHY_STRIDE_PRINCIPLES = [
  {
    code: '01',
    title: 'Thoughtful Everyday Style',
    body: 'Clean silhouettes spanning minimal canvas lows to sculpted runners so every rotation feels cohesive without loud logos.',
  },
  {
    code: '02',
    title: 'Comfortable Everyday Choices',
    body: 'Soft padded collars, breathable weaves, and balanced daily profiles tailored around long city walks and relaxed wear.',
  },
  {
    code: '03',
    title: 'Easy Size Selection',
    body: 'Exposed UK 6–11 buttons directly on Quick View paired with EU equivalents and clear centimeter guides—zero guesswork dropdowns.',
  },
  {
    code: '04',
    title: 'Simple Shopping Experience',
    body: 'Filter collections, inspect worn photos, switch colorways, save favorites, and simulate checkout on a single fast page.',
  },
] as const

export const STRIDE_FAQS = [
  {
    q: 'How does shopping work on this single-page site?',
    a: 'All product discovery happens right here without page reloads. Click any sneaker card to inspect gallery angles, colors, UK sizing, and Size Guide inside Quick View, then manage your Bag and simulated Bangladesh checkout via slide-over drawers.',
  },
  {
    q: 'Are UK/EU/CM sizes identical across every silhouette?',
    a: 'No. Our Size Guide lists illustrative benchmark foot lengths (e.g. UK 8 ≈ EU 42 / 26.7 cm), but fit always varies by sneaker shape and knit tension—check individual Fit Notes inside Quick View.',
  },
  {
    q: 'Why must I select a UK size before adding to the bag?',
    a: 'Footwear sizing drives return friction, so Quick View disables unavailable sizes visually (crossed slash + disabled state) and requires an explicit UK size selection rather than picking one arbitrarily.',
  },
  {
    q: 'Are prices, stock availability, and bKash/Nagad/Card checkout real?',
    a: 'No. STRIDE is a DevEngine frontend demonstration storefront. Sample BDT (৳) prices, demo codes (STRIDE10, STEP5), local wishlist/cart state, and STR-DEMO-... order confirmations run locally in your browser.',
  },
] as const
