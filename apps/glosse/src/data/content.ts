import type { CategorySlug } from './catalog.ts'
import type { ImageKey } from './images.ts'

/* ---------------------------------------------------------------- collections */

export type Collection = { slug: string; name: string; phrase: string; lead: string; products: string[]; image: ImageKey }

export const collections: Collection[] = [
  {
    slug: 'everyday-edit',
    name: 'The Everyday Edit',
    phrase: 'Five things, every day.',
    lead: 'The pieces that end up in daily rotation: a gentle cleanse, a featherweight serum, the signature cream, a sheer base and a satin lip.',
    products: ['soft-reset', 'quiet-current', 'cloud-veil', 'skin-veil', 'satin-trace', 'soft-form'],
    image: 'catSkincare',
  },
  {
    slug: 'hydration-ritual',
    name: 'The Hydration Ritual',
    phrase: 'Layers of water and comfort.',
    lead: 'Watery layers and cushioned creams — the textures to reach for when the air is dry.',
    products: ['dewdrop', 'still-water', 'quiet-current', 'cloud-veil', 'soft-light', 'night-bloom'],
    image: 'textureSerum',
  },
  {
    slug: 'soft-color-stories',
    name: 'Soft Color Stories',
    phrase: 'Colour that looks like you, only brighter.',
    lead: 'Cream blush, satin lips and a defining lash — expressive, buildable colour for every shade.',
    products: ['petal-flush', 'satin-trace', 'lash-theory', 'skin-veil', 'soft-sculpt', 'cloud-brush'],
    image: 'campaignMakeup',
  },
  {
    slug: 'evening-essentials',
    name: 'Evening Essentials',
    phrase: 'For the slow end of the day.',
    lead: 'A milky cleanse, an overnight mask, a woody bath oil and a scent for after dark.',
    products: ['milk-rinse', 'night-bloom', 'ritual', 'quiet-hour', 'silk-theory', 'sculpted-stone'],
    image: 'fragranceMood',
  },
  {
    slug: 'travel-collection',
    name: 'The Travel Collection',
    phrase: 'The ritual, packed small.',
    lead: 'Travel sizes, a hand cream for the plane and a pouch to keep it all together.',
    products: ['mini-ritual', 'everyday', 'soft-form', 'afterglow', 'satin-trace', 'still-water'],
    image: 'journal4',
  },
  {
    slug: 'little-luxuries',
    name: 'Little Luxuries',
    phrase: 'Small things, beautifully made.',
    lead: 'Thoughtful gifts and small indulgences: a massage stone, a hair oil, a body mist and a bath ritual.',
    products: ['sculpted-stone', 'gloss-veil', 'velvet-air', 'ritual', 'soft-form', 'pale-rose'],
    image: 'catTools',
  },
]

export const collectionBySlug = (slug?: string) => collections.find((collection) => collection.slug === slug)

/* ---------------------------------------------------------------- sets (bundle builder) */

export type SetSlot = { label: string; options: string[] }
export type BeautySet = { slug: string; name: string; phrase: string; lead: string; slots: SetSlot[] }

/**
 * Curated sets. Each slot holds the default product first; slots with several options can be swapped.
 * Totals are always derived from the selected products' sample prices — no set discount is offered.
 */
export const sets: BeautySet[] = [
  {
    slug: 'everyday-ritual',
    name: 'The Everyday Ritual',
    phrase: 'Cleanse, prep, care.',
    lead: 'A complete three-step skincare ritual, with a choice of cleanser and moisturiser texture.',
    slots: [
      { label: 'Cleanse', options: ['soft-reset', 'milk-rinse'] },
      { label: 'Prep', options: ['dewdrop', 'still-water'] },
      { label: 'Serum', options: ['quiet-current'] },
      { label: 'Moisturise', options: ['cloud-veil', 'soft-light'] },
    ],
  },
  {
    slug: 'soft-glam',
    name: 'The Soft Glam Edit',
    phrase: 'Skin, cheek, lip, lash.',
    lead: 'A complete soft makeup look. Shades are chosen in the bag or on each product page.',
    slots: [
      { label: 'Complexion', options: ['skin-veil'] },
      { label: 'Conceal', options: ['soft-sculpt'] },
      { label: 'Cheek', options: ['petal-flush'] },
      { label: 'Lip', options: ['satin-trace'] },
      { label: 'Lash', options: ['lash-theory'] },
    ],
  },
  {
    slug: 'weekend-escape',
    name: 'The Weekend Escape',
    phrase: 'Two days, one pouch.',
    lead: 'Travel sizes, a mist and a hand cream, packed in the EVERYDAY pouch.',
    slots: [
      { label: 'Travel kit', options: ['mini-ritual'] },
      { label: 'Pouch', options: ['everyday'] },
      { label: 'Scent', options: ['afterglow', 'velvet-air'] },
      { label: 'Hands', options: ['soft-form'] },
    ],
  },
  {
    slug: 'fragrance-wardrobe',
    name: 'The Fragrance Wardrobe',
    phrase: 'A scent for morning, day and night.',
    lead: 'Choose three fragrances that move with the day — bright, close and woody.',
    slots: [
      { label: 'Morning', options: ['sunroom', 'pale-rose'] },
      { label: 'Day', options: ['no-01', 'velvet-air'] },
      { label: 'Evening', options: ['quiet-hour', 'afterglow'] },
    ],
  },
]

export const setBySlug = (slug?: string) => sets.find((set) => set.slug === slug)

/* ---------------------------------------------------------------- scent profiles */

export const scentProfiles = [
  { name: 'Soft floral', note: 'Dewy petals and powder-light musk.', product: 'pale-rose', hue: '#E9CFCD' },
  { name: 'Warm amber', note: 'Mandarin, vanilla orchid and glow.', product: 'afterglow', hue: '#E1C29D' },
  { name: 'Fresh citrus', note: 'Bergamot, neroli and white tea.', product: 'sunroom', hue: '#EEDDB0' },
  { name: 'Woody', note: 'Cardamom, cedar and sandalwood.', product: 'quiet-hour', hue: '#8E6B5C' },
  { name: 'Powdery', note: 'Iris, rice powder and white musk.', product: 'velvet-air', hue: '#E3D9D5' },
  { name: 'Fresh skin scent', note: 'Pear blossom, clean musk, soft woods.', product: 'no-01', hue: '#EFE4D6' },
]

/* ---------------------------------------------------------------- journal */

export type Article = {
  slug: string
  title: string
  dek: string
  category: string
  minutes: number
  date: string
  image: ImageKey
  sections: { heading: string; body: string[] }[]
  related: string[]
}

export const articles: Article[] = [
  {
    slug: 'simple-everyday-ritual',
    title: 'The Art of a Simple Everyday Ritual',
    dek: 'Why a few steps done slowly often feel better than many done quickly.',
    category: 'Ritual',
    minutes: 5,
    date: '2026-11-18',
    image: 'journal1',
    sections: [
      {
        heading: 'Start with fewer steps',
        body: [
          'A ritual is less about the number of products and more about the attention you bring to them. Many people find that a routine of three or four steps is easier to keep than an elaborate one.',
          'A useful structure is cleanse, prepare, care: something to cleanse, a light layer, and something to finish. Everything else is optional.',
        ],
      },
      {
        heading: 'Make it tactile',
        body: [
          'Notice textures as you apply them — a gel that cushions, an essence that sinks in, a cream that melts. Warming a product between the fingertips before pressing it on is a small pause that changes how the whole routine feels.',
        ],
      },
      {
        heading: 'Keep it visible',
        body: [
          'Products you can see are products you use. A small tray by the basin, arranged in the order you use them, makes the ritual easy to return to.',
          'If you are unsure whether a product suits you, a qualified professional is the right person to ask — this journal is about the pleasure of the ritual, not advice for specific skin concerns.',
        ],
      },
    ],
    related: ['soft-reset', 'dewdrop', 'cloud-veil'],
  },
  {
    slug: 'understanding-fragrance-families',
    title: 'Understanding Fragrance Families',
    dek: 'Floral, amber, citrus, woody, powdery — a short guide to how scents are grouped.',
    category: 'Fragrance',
    minutes: 6,
    date: '2026-11-04',
    image: 'journal2',
    sections: [
      {
        heading: 'Families, not rules',
        body: [
          'Perfumers and retailers group fragrances into families to describe their overall character. They are a vocabulary for talking about scent, not strict categories — many fragrances sit between two families.',
        ],
      },
      {
        heading: 'Top, heart and base',
        body: [
          'A fragrance is often described as a pyramid. Top notes are what you notice first and fade fastest; heart notes form the character once it settles; base notes are the deeper, longer-lasting foundation.',
          'An "accord" is a blend of materials that together suggest an impression — a "rice powder accord", for example, is not made from rice.',
        ],
      },
      {
        heading: 'Finding your direction',
        body: [
          'If you like the smell of clean laundry or skin after a shower, skin scents and powdery fragrances are a good place to start. If you are drawn to candles and warm evenings, try amber and woody scents. Citrus fragrances tend to feel bright and daytime.',
          'Scent is personal, and it changes on the skin over a few hours, so try a fragrance across a whole day before deciding.',
        ],
      },
    ],
    related: ['no-01', 'pale-rose', 'quiet-hour'],
  },
  {
    slug: 'exploring-makeup-finishes',
    title: 'Exploring Makeup Finishes',
    dek: 'Matte, satin, natural, dewy — what the words on the label describe.',
    category: 'Makeup',
    minutes: 4,
    date: '2026-10-22',
    image: 'journal3',
    sections: [
      {
        heading: 'What a finish describes',
        body: [
          'A finish describes how a product reflects light once it is on the skin. It is separate from coverage, which describes how much of the skin underneath shows through.',
        ],
      },
      {
        heading: 'From matte to dewy',
        body: [
          'Matte finishes reflect very little light. Satin and natural finishes sit in the middle, with a soft sheen that looks like skin. Dewy finishes reflect more light and look fresh and luminous.',
          'Mixing finishes is part of the fun: a satin base with a dewy cream blush and a satin lip is a balanced, modern combination.',
        ],
      },
      {
        heading: 'Choosing for the occasion',
        body: [
          'Many people like more luminous finishes for daytime and softer, satin finishes for photographs and evenings. There is no right answer — the best finish is the one you enjoy wearing.',
        ],
      },
    ],
    related: ['skin-veil', 'petal-flush', 'satin-trace'],
  },
  {
    slug: 'everyday-beauty-edit',
    title: 'Building Your Everyday Beauty Edit',
    dek: 'How to choose the handful of products that earn a place in your bag.',
    category: 'Edit',
    minutes: 5,
    date: '2026-10-08',
    image: 'journal4',
    sections: [
      {
        heading: 'Edit by use, not by want',
        body: [
          'An everyday edit is the set of products you actually reach for. Start by noticing what you use every day for two weeks — those are the foundations of your edit.',
        ],
      },
      {
        heading: 'Choose multi-use textures',
        body: [
          'Cream textures are often the most versatile: a cream blush can warm the cheeks, eyelids and lips. Sheer complexion products are forgiving and quick to apply without a mirror.',
        ],
      },
      {
        heading: 'Give it a home',
        body: [
          'A structured pouch keeps the edit together and makes it easy to move from bag to bag. Travel sizes are a good way to try a product before committing to a full size.',
        ],
      },
    ],
    related: ['everyday', 'petal-flush', 'mini-ritual'],
  },
  {
    slug: 'guide-to-textures',
    title: 'A Guide to Beauty Product Textures',
    dek: 'Gels, essences, emulsions, balms and oils — and how they feel.',
    category: 'Texture',
    minutes: 6,
    date: '2026-09-24',
    image: 'journal5',
    sections: [
      {
        heading: 'Water-based textures',
        body: [
          'Essences and toners are mostly water, so they feel light and absorb quickly. Gels are thickened water-based textures with a cool, cushioned slip.',
        ],
      },
      {
        heading: 'Emulsions and creams',
        body: [
          'Creams and lotions are emulsions: oil and water held together. Lighter emulsions feel fresh and gel-like; richer creams contain more oils and butters and feel more cushioned.',
        ],
      },
      {
        heading: 'Balms and oils',
        body: [
          'Balms are solid or semi-solid, often based on butters and waxes, and melt with the warmth of the skin. Oils range from light, "dry" oils that absorb quickly to richer oils for the bath or body.',
          'A common way to layer is from thinnest to thickest: watery textures first, creams and oils last.',
        ],
      },
    ],
    related: ['dewdrop', 'cloud-veil', 'ritual'],
  },
  {
    slug: 'little-details',
    title: 'The Little Details of a Beautiful Routine',
    dek: 'Light, order, a clean brush — the small things that make a routine a pleasure.',
    category: 'Ritual',
    minutes: 4,
    date: '2026-09-10',
    image: 'journal6',
    sections: [
      {
        heading: 'Good light',
        body: ['Daylight from a window is the most forgiving light for applying makeup. In the evening, warmer lamps make a routine feel calmer.'],
      },
      {
        heading: 'Clean tools',
        body: [
          'Brushes and tools feel and work better when they are clean. A gentle wash with mild soap and lukewarm water, then drying flat, keeps fibres soft.',
        ],
      },
      {
        heading: 'A moment of scent',
        body: [
          'A mist over the hair or a drop of bath oil marks the end of a routine. Small sensory signals like these are what turn a sequence of steps into a ritual.',
        ],
      },
    ],
    related: ['cloud-brush', 'velvet-air', 'ritual'],
  },
]

export const articleBySlug = (slug?: string) => articles.find((article) => article.slug === slug)

/* ---------------------------------------------------------------- ingredient glossary */

export type Ingredient = { name: string; group: string; what: string; feel: string; inProducts: string[] }

/**
 * General, educational ingredient descriptions written conservatively. They describe what an
 * ingredient is and how it is commonly used in cosmetics — not what any GLOSSÉ sample product does.
 */
export const ingredientGroups = [
  { name: 'Humectants', lead: 'Ingredients that attract and hold water. Common in essences, serums and creams.' },
  { name: 'Emollients', lead: 'Ingredients that soften and smooth, giving products their glide and comfort.' },
  { name: 'Skin-identical lipids', lead: 'Lipids similar to those found naturally in the skin’s outer layer.' },
  { name: 'Vitamins', lead: 'Vitamin derivatives used widely in leave-on skincare.' },
  { name: 'Botanicals', lead: 'Plant-derived materials, often chosen for texture or sensory character.' },
]

export const ingredients: Ingredient[] = [
  { name: 'Glycerin', group: 'Humectants', what: 'A clear, colourless humectant used in a very wide range of cosmetics.', feel: 'Adds slip and a cushioned, comfortable feel.', inProducts: ['soft-reset', 'dewdrop', 'cloud-veil'] },
  { name: 'Sodium hyaluronate', group: 'Humectants', what: 'The salt form of hyaluronic acid, a humectant common in water-based skincare.', feel: 'Gives essences and serums a soft, silky slip.', inProducts: ['dewdrop', 'quiet-current', 'night-bloom'] },
  { name: 'Panthenol', group: 'Vitamins', what: 'Also called provitamin B5; used in skin and hair care.', feel: 'Usually unnoticeable in texture; often found in leave-on products.', inProducts: ['dewdrop', 'quiet-current'] },
  { name: 'Niacinamide', group: 'Vitamins', what: 'A form of vitamin B3 used widely in skincare.', feel: 'Water-soluble, so common in serums and essences.', inProducts: ['quiet-current'] },
  { name: 'Squalane', group: 'Emollients', what: 'A lightweight, stable emollient oil.', feel: 'Silky and non-greasy; spreads easily.', inProducts: ['milk-rinse', 'cloud-veil', 'gloss-veil'] },
  { name: 'Shea butter', group: 'Emollients', what: 'A plant butter from the nut of the shea tree.', feel: 'Rich and cushioned; melts with body warmth.', inProducts: ['cloud-veil', 'night-bloom', 'silk-theory'] },
  { name: 'Jojoba seed oil', group: 'Emollients', what: 'Technically a liquid wax from jojoba seeds, used like an oil.', feel: 'Light and smooth; popular in hair and body oils.', inProducts: ['gloss-veil', 'ritual'] },
  { name: 'Sweet almond oil', group: 'Emollients', what: 'A plant oil pressed from almonds; a classic in body and bath oils.', feel: 'Silky with a soft, cushioned glide.', inProducts: ['ritual'] },
  { name: 'Ceramide NP', group: 'Skin-identical lipids', what: 'One of several ceramides — lipids that occur naturally in the skin’s outer layer — used in moisturisers.', feel: 'Typically used in creams alongside other lipids.', inProducts: ['cloud-veil'] },
  { name: 'Aloe leaf juice', group: 'Botanicals', what: 'The juice of the aloe plant’s leaf, used as a watery base ingredient.', feel: 'Light and watery.', inProducts: ['soft-reset'] },
  { name: 'Green tea leaf extract', group: 'Botanicals', what: 'An extract of tea leaves used in many cosmetic products.', feel: 'Not noticeable in texture; part of the formula character.', inProducts: ['still-water'] },
]

export const fragranceConcepts = [
  { name: 'Top notes', text: 'The first impression — bright, volatile notes that fade within the first stretch of wear.' },
  { name: 'Heart notes', text: 'The character of a fragrance once it settles on the skin.' },
  { name: 'Base notes', text: 'Deeper, longer-lasting materials that anchor the scent.' },
  { name: 'Accord', text: 'A blend of materials that together suggests one impression, such as "rice powder" or "cashmere wood".' },
]

export const textureConcepts = [
  { name: 'Essence', text: 'Mostly water; light and fast-absorbing.', swatch: 'serum' },
  { name: 'Gel', text: 'Thickened water; cool and cushioned.', swatch: 'gel' },
  { name: 'Emulsion', text: 'Oil and water combined; from light lotions to rich creams.', swatch: 'cream' },
  { name: 'Balm', text: 'Semi-solid; melts with warmth.', swatch: 'balm' },
  { name: 'Oil', text: 'From quick-absorbing dry oils to rich bath oils.', swatch: 'oil' },
] as const

/* ---------------------------------------------------------------- beauty finder */

export type FinderOption = { value: string; label: string; hint?: string }
export type FinderQuestion = { key: 'goal' | 'category' | 'feel' | 'scent' | 'budget' | 'detail'; title: string; options: FinderOption[] }

export const finderQuestions: FinderQuestion[] = [
  {
    key: 'goal',
    title: 'What are you looking for?',
    options: [
      { value: 'everyday', label: 'Everyday essentials', hint: 'Reliable pieces for daily use' },
      { value: 'color', label: 'A little colour', hint: 'Cheek, lip and complexion' },
      { value: 'scent', label: 'A scent to wear', hint: 'Perfumes and mists' },
      { value: 'selfcare', label: 'A self-care moment', hint: 'Masks, oils and body care' },
      { value: 'gift', label: 'A thoughtful gift', hint: 'Easy-to-give favourites' },
    ],
  },
  {
    key: 'category',
    title: 'Which category interests you most?',
    options: [
      { value: 'any', label: 'Show me everything' },
      { value: 'skincare', label: 'Skincare' },
      { value: 'makeup', label: 'Makeup' },
      { value: 'fragrance', label: 'Fragrance' },
      { value: 'body-hair', label: 'Body & Hair' },
      { value: 'tools-accessories', label: 'Tools & Accessories' },
    ],
  },
  {
    key: 'feel',
    title: 'Which textures do you enjoy?',
    options: [
      { value: 'light', label: 'Light and fluid', hint: 'Gels, essences, sheer fluids' },
      { value: 'cream', label: 'Soft and creamy', hint: 'Creams, cream colour' },
      { value: 'rich', label: 'Rich and cushioned', hint: 'Balms, rich creams' },
      { value: 'oil', label: 'Silky oils', hint: 'Hair, bath and body oils' },
      { value: 'any', label: 'No preference' },
    ],
  },
  {
    key: 'scent',
    title: 'Fragranced or without added fragrance?',
    options: [
      { value: 'unscented', label: 'Without added fragrance', hint: 'Sample attribute in this demo' },
      { value: 'scented', label: 'I enjoy fragrance' },
      { value: 'any', label: 'No preference' },
    ],
  },
  {
    key: 'budget',
    title: 'What is your preferred budget?',
    options: [
      { value: 'under-2000', label: 'Under ৳2,000' },
      { value: '2000-4000', label: '৳2,000 – ৳4,000' },
      { value: 'over-4000', label: '৳4,000 and above' },
      { value: 'any', label: 'Any budget' },
    ],
  },
  {
    key: 'detail',
    title: 'How detailed should your selection be?',
    options: [
      { value: '2', label: 'Minimal', hint: 'Two key products' },
      { value: '4', label: 'Balanced', hint: 'Four products' },
      { value: '6', label: 'Detailed', hint: 'Six products to explore' },
    ],
  },
]

/* ---------------------------------------------------------------- site FAQ */

export const faq: { q: string; a: string }[] = [
  { q: 'How do I explore skincare products?', a: 'Browse Skincare from the menu and filter by product type, texture, fragrance preference or size. The routine builder suggests a simple order of steps from the sample catalogue.' },
  { q: 'How do makeup shades work?', a: 'SKIN VEIL and SOFT SCULPT shades are grouped by depth (fair, light, medium, tan, deep) and undertone (cool, neutral, warm). Every swatch has a written name and description so you never have to rely on colour alone. The shade finder suggests a starting point — it is illustrative, not a professional match.' },
  { q: 'Can I save products?', a: 'Yes. Use the heart on any product to save it, with your chosen shade. Saved products stay in this browser only.' },
  { q: 'How does the routine builder work?', a: 'Choose morning or evening and how many steps you want; it proposes products from the catalogue in a common order (cleanse, prep, serum, moisturise, mask). You can replace or remove any step. It is a shopping aid, not a personalised treatment plan.' },
  { q: 'Can I compare products?', a: 'Product pages show texture, finish, coverage, scent and sizes side by side with related products, and the shop filters let you narrow products by the same attributes. A dedicated comparison table is not part of this demo.' },
  { q: 'Are product ingredients real?', a: 'No. GLOSSÉ products are fictional. Ingredient notes are illustrative examples and are not a real, tested or approved formula. The ingredient glossary describes ingredients in general terms only.' },
  { q: 'Does checkout place a real order?', a: 'No. Checkout is a demonstration: no payment details are collected, nothing is charged, and no order or delivery is created.' },
  { q: 'Is GLOSSÉ a live beauty store?', a: 'No. GLOSSÉ is a fictional store concept designed by DevEngine to demonstrate a premium beauty e-commerce experience. Products, prices, ratings and availability are sample content.' },
]

export const categoryFaq: Record<CategorySlug, { q: string; a: string }[]> = {
  skincare: [
    { q: 'Where does this sit in a routine?', a: 'A common order is cleanse, prep (essence or toner), serum, moisturise, with a mask in the evening. Lightest textures usually go first.' },
    { q: 'Are the ingredient notes the full formula?', a: 'No. They are illustrative notes for a fictional product, not a verified ingredient list.' },
  ],
  makeup: [
    { q: 'How do I choose a shade?', a: 'Start with your depth and undertone, or try the shade finder for an illustrative starting point. Every swatch is labelled with its code, name, depth and undertone.' },
    { q: 'Can I change the shade later?', a: 'Yes — you can change the shade of an item in your bag before the demo checkout.' },
  ],
  fragrance: [
    { q: 'What is the difference between an eau de parfum and a mist?', a: 'An eau de parfum is more concentrated and is applied in small amounts. Mists are lighter and are made to be sprayed more generously.' },
    { q: 'Are the notes real ingredients?', a: 'Notes describe the impression of a fictional scent. "Accords" are impressions created by a blend of materials.' },
  ],
  'body-hair': [
    { q: 'Can I layer body products with fragrance?', a: 'Several share a scent family — SILK THEORY with AFTERGLOW, RITUAL with QUIET HOUR — so they are designed to be layered in this concept.' },
    { q: 'Are these products real?', a: 'No, they are fictional sample products for this demo.' },
  ],
  'tools-accessories': [
    { q: 'How do I care for tools?', a: 'Wash brushes gently with mild soap and lukewarm water and dry them flat. Wipe stones and pouches clean after use.' },
    { q: 'Are materials verified?', a: 'Material descriptions are sample content for a fictional product.' },
  ],
}

/* ---------------------------------------------------------------- brand experience */

export const promises = [
  { title: 'Thoughtful discovery', text: 'Finders, rituals and shade guides that help you explore — always with the reasoning shown.' },
  { title: 'Personal expression', text: 'Twenty complexion shades, six scent profiles and colour that is meant to be played with.' },
  { title: 'Considered collections', text: 'Fewer, better pieces, designed to work together across skin, colour and scent.' },
  { title: 'Everyday rituals', text: 'Textures and objects that make the daily routine something to look forward to.' },
]

/** Clearly labelled editorial notes — fictional demonstration content, not customer reviews. */
export const editorNotes = [
  { product: 'cloud-veil', quote: 'The texture is the point: it looks like whipped cream in the jar and disappears into a soft finish.', by: 'GLOSSÉ studio note' },
  { product: 'petal-flush', quote: 'Tap it on with a fingertip and it reads like your own flush — only a little brighter.', by: 'GLOSSÉ studio note' },
  { product: 'no-01', quote: 'A scent that people notice when they are close to you, and not before.', by: 'GLOSSÉ studio note' },
]
