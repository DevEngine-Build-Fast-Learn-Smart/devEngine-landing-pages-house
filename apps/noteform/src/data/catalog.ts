import type { ImageKey } from './images.ts'

/**
 * NOTEFORM catalogue. Every product, specification, price and availability label is fictional sample
 * content. Photographs are representative stationery photography, never the fictional product itself.
 * No archival, acid-free, recycled, sustainability or certification claims are made anywhere.
 */

export type CategoryId = 'notebooks' | 'planners' | 'writing' | 'desk'
export type Ruling = 'Lined' | 'Dot Grid' | 'Grid' | 'Blank'
export type PlanLayout = 'Weekly' | 'Daily' | 'Monthly' | 'Undated'
export type Ink = 'Black' | 'Blue' | 'Brown'
export type Swatch = { name: string; hex: string }
export type FormatOption = { label: string; price: number; detail?: string }

export type Product = {
  id: string
  name: string
  category: CategoryId
  type: string
  blurb: string
  description: string
  images: ImageKey[]
  formatLabel: 'Format' | 'Size' | 'Pack' | 'Set'
  formats: FormatOption[]
  rulings?: Ruling[]
  colorLabel?: 'Cover' | 'Finish' | 'Colour'
  colors?: Swatch[]
  layouts?: PlanLayout[]
  inks?: Ink[]
  /** Cover personalisation preview (front-end demonstration only). */
  customizable?: boolean
  specs: Array<{ label: string; value: string }>
  badge?: 'New' | 'Studio pick' | 'Set'
  tags: string[]
  related: string[]
}

export const swatches = {
  lavender: { name: 'Lavender', hex: '#CFC4E8' },
  butter: { name: 'Butter', hex: '#F2DE94' },
  cream: { name: 'Cream', hex: '#EFE7D6' },
  sage: { name: 'Sage', hex: '#C6D0BA' },
  charcoal: { name: 'Charcoal', hex: '#3A3B41' },
  peach: { name: 'Peach', hex: '#F0C6AE' },
  blue: { name: 'Dusty Blue', hex: '#B9C9DC' },
  blush: { name: 'Blush', hex: '#EBCFC8' },
  tan: { name: 'Tan', hex: '#C9A27E' },
  ink: { name: 'Ink Black', hex: '#26272C' },
  rose: { name: 'Rose Gold', hex: '#D9A08B' },
  silver: { name: 'Silver', hex: '#C9CBCF' },
} satisfies Record<string, Swatch>

const s = swatches

export const categories: Array<{ id: CategoryId; name: string; short: string; line: string; image: ImageKey }> = [
  { id: 'notebooks', name: 'Notebooks & Journals', short: 'Notebooks', line: 'Covers you want to open, pages that wait for you.', image: 'colNotebooks' },
  { id: 'planners', name: 'Planners & Paper Goods', short: 'Planners', line: 'Weeks, days and lists — given a shape.', image: 'colPlanners' },
  { id: 'writing', name: 'Writing Instruments', short: 'Writing Tools', line: 'Pens and markers chosen for the hand.', image: 'colPens' },
  { id: 'desk', name: 'Desk Essentials', short: 'Desk Essentials', line: 'Quiet objects for a working surface.', image: 'colDesk' },
]

const NOTEBOOK_COLORS = [s.lavender, s.butter, s.cream, s.sage, s.charcoal]

export const products: Product[] = [
  {
    id: 'the-daily',
    name: 'THE DAILY',
    category: 'notebooks',
    type: 'Everyday notebook',
    blurb: 'A hardcover notebook for the thoughts of an ordinary day.',
    description:
      'A sturdy, lay-flat hardcover with an elastic closure and a ribbon marker. Choose the size, the page ruling and the cover colour that suits the way you write.',
    images: ['pDaily', 'pDaily2'],
    formatLabel: 'Format',
    formats: [
      { label: 'Pocket', price: 590, detail: '90 × 140 mm' },
      { label: 'A6', price: 690, detail: '105 × 148 mm' },
      { label: 'A5', price: 950, detail: '148 × 210 mm' },
      { label: 'A4', price: 1250, detail: '210 × 297 mm' },
    ],
    rulings: ['Lined', 'Dot Grid', 'Grid', 'Blank'],
    colorLabel: 'Cover',
    colors: NOTEBOOK_COLORS,
    customizable: true,
    specs: [
      { label: 'Pages', value: '192 numbered pages' },
      { label: 'Paper', value: '100 gsm smooth writing paper (sample spec)' },
      { label: 'Binding', value: 'Sewn, lay-flat' },
      { label: 'Cover', value: 'Cloth-wrapped hardcover, elastic closure' },
      { label: 'Extras', value: 'Ribbon marker, back pocket' },
    ],
    badge: 'Studio pick',
    tags: ['notebook', 'hardcover', 'lined', 'journal', 'personalised', 'everyday'],
    related: ['inkline', 'dotform', 'still-pages'],
  },
  {
    id: 'dotform',
    name: 'DOTFORM',
    category: 'notebooks',
    type: 'Dot grid journal',
    blurb: 'A softly structured page for lists, layouts and sketches.',
    description:
      'Light dot grid gives just enough structure for planning, bullet lists and quick diagrams without boxing your ideas in. Softcover, flexible and easy to carry.',
    images: ['pDot', 'pDot2'],
    formatLabel: 'Format',
    formats: [
      { label: 'A6', price: 590, detail: '105 × 148 mm' },
      { label: 'A5', price: 850, detail: '148 × 210 mm' },
    ],
    rulings: ['Dot Grid', 'Grid'],
    colorLabel: 'Cover',
    colors: [s.lavender, s.sage, s.charcoal],
    specs: [
      { label: 'Pages', value: '160 pages, 5 mm dot spacing' },
      { label: 'Paper', value: '90 gsm (sample spec)' },
      { label: 'Binding', value: 'Thread-sewn, exposed spine' },
      { label: 'Cover', value: 'Flexible card cover' },
    ],
    badge: 'New',
    tags: ['dot grid', 'bullet journal', 'journal', 'sketch', 'notebook'],
    related: ['tone-study', 'the-daily', 'weekform'],
  },
  {
    id: 'still-pages',
    name: 'STILL PAGES',
    category: 'notebooks',
    type: 'Minimal writing journal',
    blurb: 'Plain linen covers and generous pages for slow writing.',
    description:
      'A quiet journal for morning pages, letters and long thoughts. Linen-textured covers, unprinted spine and wide margins.',
    images: ['pStill', 'pStill2'],
    formatLabel: 'Format',
    formats: [{ label: 'A5', price: 1150, detail: '148 × 210 mm' }],
    rulings: ['Lined', 'Blank'],
    colorLabel: 'Cover',
    colors: [s.cream, s.lavender, s.sage],
    customizable: true,
    specs: [
      { label: 'Pages', value: '224 pages' },
      { label: 'Paper', value: '110 gsm cream paper (sample spec)' },
      { label: 'Binding', value: 'Sewn hardcover' },
      { label: 'Cover', value: 'Linen-textured cloth' },
    ],
    tags: ['journal', 'writing', 'linen', 'minimal', 'personalised', 'diary'],
    related: ['draft-pen', 'the-daily', 'soft-mat'],
  },
  {
    id: 'pocket-trio',
    name: 'POCKET TRIO',
    category: 'notebooks',
    type: 'Pocket notebook set',
    blurb: 'Three slim notebooks for the coat pocket, the bag and the desk.',
    description:
      'A set of three stitched pocket notebooks in mixed colours. Small enough to carry everywhere, so the idea never waits.',
    images: ['pPocket'],
    formatLabel: 'Pack',
    formats: [
      { label: 'Set of 3', price: 650, detail: '90 × 140 mm each' },
      { label: 'Set of 6', price: 1150, detail: '90 × 140 mm each' },
    ],
    rulings: ['Lined', 'Grid', 'Blank'],
    specs: [
      { label: 'Pages', value: '48 pages each' },
      { label: 'Binding', value: 'Saddle-stitched' },
      { label: 'Cover', value: 'Card cover, mixed colours' },
    ],
    tags: ['pocket', 'notebook', 'set', 'memo', 'travel'],
    related: ['inkline', 'the-daily', 'clip-form'],
  },
  {
    id: 'weekform',
    name: 'WEEKFORM',
    category: 'planners',
    type: 'Weekly planner',
    blurb: 'A bound planner that lays the week out in one view.',
    description:
      'A sewn, lay-flat planner with twelve months of pages. Choose the layout that matches how you plan — weekly overview, a page a day, monthly grids or undated.',
    images: ['pWeek', 'pWeek2'],
    formatLabel: 'Format',
    formats: [
      { label: 'A6', price: 1450, detail: '105 × 148 mm' },
      { label: 'A5', price: 1750, detail: '148 × 210 mm' },
    ],
    layouts: ['Weekly', 'Daily', 'Monthly', 'Undated'],
    colorLabel: 'Cover',
    colors: [s.cream, s.lavender, s.charcoal],
    customizable: true,
    specs: [
      { label: 'Pages', value: '12 months of the chosen layout' },
      { label: 'Binding', value: 'Sewn, lay-flat' },
      { label: 'Cover', value: 'Soft-touch cover' },
      { label: 'Extras', value: 'Two ribbon markers, year-at-a-glance pages' },
    ],
    badge: 'Studio pick',
    tags: ['planner', 'weekly', 'agenda', 'organiser', 'personalised', 'diary'],
    related: ['dayline', 'inkline', 'desk-edit'],
  },
  {
    id: 'dayline',
    name: 'DAYLINE',
    category: 'planners',
    type: 'Daily planning pad',
    blurb: 'Tear-off pages for one clear list a day.',
    description:
      'A desk pad with a simple daily structure: priorities, a to-do list and a space for notes. Tear off the page when the day is done.',
    images: ['pDay'],
    formatLabel: 'Size',
    formats: [
      { label: 'A5', price: 450, detail: '50 sheets' },
      { label: 'A4', price: 650, detail: '50 sheets' },
    ],
    layouts: ['Daily', 'Undated'],
    colorLabel: 'Colour',
    colors: [s.blue, s.butter, s.blush],
    specs: [
      { label: 'Sheets', value: '50 tear-off sheets' },
      { label: 'Binding', value: 'Glued head, card back' },
    ],
    tags: ['to do', 'pad', 'list', 'daily', 'planner', 'desk'],
    related: ['weekform', 'desk-edit', 'inkline'],
  },
  {
    id: 'desk-edit',
    name: 'THE DESK EDIT',
    category: 'planners',
    type: 'Notes and sticky set',
    blurb: 'Sticky cubes, flags and slim notes in a calm palette.',
    description:
      'A tidy set of paper goods for the desk: a lined sticky cube, two plain pads and page flags in muted colours.',
    images: ['pEdit', 'pEdit2'],
    formatLabel: 'Set',
    formats: [{ label: 'Standard set', price: 550, detail: '4 pieces' }],
    colorLabel: 'Colour',
    colors: [s.butter, s.lavender, s.peach],
    specs: [
      { label: 'Includes', value: 'Lined sticky cube, 2 plain pads, page flags' },
      { label: 'Cube size', value: '76 × 76 mm' },
    ],
    tags: ['sticky notes', 'post it', 'flags', 'notes', 'desk'],
    related: ['dayline', 'clip-form', 'deskform'],
  },
  {
    id: 'inkline',
    name: 'INKLINE',
    category: 'writing',
    type: 'Ballpoint pen',
    blurb: 'A slim, balanced ballpoint for everyday handwriting.',
    description:
      'A weighted metal-body ballpoint with a smooth click. Pick your ink colour; the finish stays understated.',
    images: ['pInk', 'pInk2'],
    formatLabel: 'Pack',
    formats: [
      { label: 'Single', price: 390 },
      { label: 'Pack of 3', price: 990 },
    ],
    inks: ['Black', 'Blue', 'Brown'],
    colorLabel: 'Finish',
    colors: [s.ink, s.silver, s.lavender],
    specs: [
      { label: 'Type', value: 'Retractable ballpoint' },
      { label: 'Tip', value: '0.7 mm' },
      { label: 'Body', value: 'Aluminium body (sample spec)' },
    ],
    tags: ['pen', 'ballpoint', 'ink', 'writing'],
    related: ['draft-pen', 'the-daily', 'weekform'],
  },
  {
    id: 'draft-pen',
    name: 'DRAFT PEN',
    category: 'writing',
    type: 'Rollerball pen',
    blurb: 'A capped rollerball with a fluid, even line.',
    description:
      'A capped pen with a weighty barrel and a fine, wet line that suits journaling and signatures. Refillable with standard cartridges.',
    images: ['pStudio', 'pStudio2'],
    formatLabel: 'Size',
    formats: [{ label: 'Standard', price: 1150 }],
    inks: ['Black', 'Blue', 'Brown'],
    colorLabel: 'Finish',
    colors: [s.charcoal, s.blue, s.butter],
    specs: [
      { label: 'Type', value: 'Capped rollerball' },
      { label: 'Tip', value: '0.5 mm' },
      { label: 'Body', value: 'Lacquered metal (sample spec)' },
    ],
    badge: 'New',
    tags: ['pen', 'rollerball', 'ink', 'writing', 'gift'],
    related: ['still-pages', 'inkline', 'the-daily'],
  },
  {
    id: 'tone-study',
    name: 'TONE STUDY',
    category: 'writing',
    type: 'Creative marker set',
    blurb: 'Soft, layered colour for notes, lettering and sketches.',
    description:
      'Dual-tip markers in a muted palette: a brush end for lettering and a fine end for detail. Comes in a reusable tin.',
    images: ['pColor', 'pColor2'],
    formatLabel: 'Set',
    formats: [
      { label: '6 colours', price: 750 },
      { label: '12 colours', price: 1250 },
    ],
    specs: [
      { label: 'Type', value: 'Dual-tip, water-based markers' },
      { label: 'Tips', value: 'Brush + 0.4 mm fine' },
    ],
    tags: ['markers', 'colour', 'color', 'lettering', 'art', 'highlighter'],
    related: ['dotform', 'the-daily', 'deskform'],
  },
  {
    id: 'deskform',
    name: 'DESKFORM',
    category: 'desk',
    type: 'Desk organiser',
    blurb: 'A weighted pen cup that keeps the essentials upright.',
    description:
      'A heavy, matte cup for pens, pencils and scissors. Sized to sit beside a keyboard without taking over the desk.',
    images: ['pOrg', 'pOrg2'],
    formatLabel: 'Size',
    formats: [
      { label: 'Single cup', price: 890, detail: 'Ø 75 × 100 mm' },
      { label: 'Trio', price: 1450, detail: 'Three cups' },
    ],
    colorLabel: 'Finish',
    colors: [s.charcoal, s.cream],
    specs: [
      { label: 'Material', value: 'Matte ceramic (sample spec)' },
      { label: 'Use', value: 'Pens, pencils, brushes and scissors' },
    ],
    tags: ['organiser', 'organizer', 'pen holder', 'pencil cup', 'desk'],
    related: ['soft-mat', 'clip-form', 'inkline'],
  },
  {
    id: 'soft-mat',
    name: 'SOFT MAT',
    category: 'desk',
    type: 'Desk mat',
    blurb: 'A soft-touch mat that turns any table into a workspace.',
    description:
      'A wide, low-profile mat for writing, keyboard and mouse. Wipe-clean surface with a non-slip underside.',
    images: ['pMat', 'pMat2'],
    formatLabel: 'Size',
    formats: [
      { label: 'Medium', price: 1450, detail: '600 × 300 mm' },
      { label: 'Large', price: 1850, detail: '900 × 400 mm' },
    ],
    colorLabel: 'Colour',
    colors: [s.blush, s.tan, s.charcoal],
    specs: [
      { label: 'Material', value: 'Faux leather top, felt underside (sample spec)' },
      { label: 'Thickness', value: '2 mm' },
    ],
    tags: ['desk mat', 'mat', 'workspace', 'desk'],
    related: ['deskform', 'the-daily', 'creative-set'],
  },
  {
    id: 'clip-form',
    name: 'CLIP FORM',
    category: 'desk',
    type: 'Metal clip set',
    blurb: 'Coated paper clips in a small lidded tin.',
    description: 'A tin of smooth, coated paper clips for keeping drafts, receipts and notes together.',
    images: ['pClip', 'pClip2'],
    formatLabel: 'Pack',
    formats: [
      { label: 'Tin of 50', price: 280 },
      { label: 'Tin of 100', price: 450 },
    ],
    colorLabel: 'Finish',
    colors: [s.rose, s.silver],
    specs: [
      { label: 'Size', value: '28 mm clips' },
      { label: 'Material', value: 'Coated steel (sample spec)' },
    ],
    tags: ['paper clips', 'clips', 'desk', 'office'],
    related: ['desk-edit', 'deskform', 'pocket-trio'],
  },
  {
    id: 'creative-set',
    name: 'THE CREATIVE SET',
    category: 'desk',
    type: 'Curated stationery bundle',
    blurb: 'Clips, colour pencils and small desk pieces — a starter in one box.',
    description:
      'A curated box of small tools: six colour-coated binder clips, a twelve-colour pencil set and a folded-paper gift bow. A considered gift for a new desk.',
    images: ['pSet', 'pSet2'],
    formatLabel: 'Set',
    formats: [{ label: 'Gift box', price: 2250, detail: '19 pieces' }],
    specs: [
      { label: 'Includes', value: '6 binder clips, 12 colour pencils, paper bow' },
      { label: 'Box', value: 'Rigid card gift box' },
    ],
    badge: 'Set',
    tags: ['gift', 'bundle', 'clips', 'colour pencils', 'color pencils', 'set'],
    related: ['soft-mat', 'tone-study', 'the-daily'],
  },
]

const byId = new Map(products.map((p) => [p.id, p]))
export const productById = (id: string) => byId.get(id)
export const categoryById = (id: CategoryId) => categories.find((c) => c.id === id)!
export const countIn = (id: CategoryId) => products.filter((p) => p.category === id).length

export type Config = { format: string; ruling?: Ruling; color?: string; layout?: PlanLayout; ink?: Ink; text?: string }

/** Default configuration: the A5 where offered, otherwise the first option of every group. */
export function defaultConfig(p: Product): Config {
  return {
    format: (p.formats.find((f) => f.label === 'A5') ?? p.formats[0]).label,
    ruling: p.rulings?.[0],
    color: p.colors?.[0].name,
    layout: p.layouts?.[0],
    ink: p.inks?.[0],
  }
}

export const priceOf = (p: Product, format: string) => p.formats.find((f) => f.label === format)?.price ?? p.formats[0].price
export const fromPrice = (p: Product) => Math.min(...p.formats.map((f) => f.price))
export const formatBDT = (n: number) => `৳${n.toLocaleString('en-US')}`

/** Human summary of a configuration, e.g. "A5 · Dot Grid · Lavender cover". */
export function describe(p: Product, c: Config) {
  return [
    c.format,
    c.layout,
    c.ruling,
    c.color && `${c.color}${p.colorLabel === 'Cover' ? ' cover' : p.colorLabel === 'Finish' ? ' finish' : ''}`,
    c.ink && `${c.ink} ink`,
  ]
    .filter(Boolean)
    .join(' · ')
}

export type CuratedSet = { id: string; name: string; line: string; image: ImageKey; items: string[] }

export const sets: CuratedSet[] = [
  {
    id: 'writers',
    name: "THE WRITER'S SET",
    line: 'A journal with room to think and a pen that keeps up.',
    image: 'setWriter',
    items: ['still-pages', 'draft-pen', 'clip-form'],
  },
  {
    id: 'creative-desk',
    name: 'THE CREATIVE DESK SET',
    line: 'Colour, tools and a place for everything.',
    image: 'setDesk',
    items: ['tone-study', 'deskform', 'dotform'],
  },
  {
    id: 'weekly-planning',
    name: 'THE WEEKLY PLANNING SET',
    line: 'Plan the week, list the day, flag what matters.',
    image: 'setPlanning',
    items: ['weekform', 'dayline', 'desk-edit', 'inkline'],
  },
]

/** A set's sample price is the plain sum of its items' default configurations — no discount implied. */
export const setPrice = (set: CuratedSet) =>
  set.items.reduce((sum, id) => {
    const p = productById(id)
    return p ? sum + priceOf(p, defaultConfig(p).format) : sum
  }, 0)
