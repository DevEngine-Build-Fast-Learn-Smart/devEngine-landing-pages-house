import type { AmenityId, CategoryId, StatusId, StyleId, ViewId } from './categories.ts'
import type { PlanId } from './floorplans.ts'
import type { ImageKey } from './images.ts'
import type { LocationId } from './locations.ts'

/**
 * FICTIONAL property collection. Every residence, price, specification and plan is a concept
 * created for this demonstration — none is a real listing, offer or availability.
 * One demonstration currency (USD) is used throughout.
 */

export type ListingType = 'sale' | 'rent' | 'development'
export type Range = readonly [number, number]

export interface Property {
  id: string
  /** Fictional reference number, searchable. */
  ref: string
  name: string
  slug: string
  /** Descriptive type label, e.g. "Contemporary Villa". */
  type: string
  category: CategoryId
  listingType: ListingType
  location: LocationId
  /** Descriptive neighbourhood label — never a real address. */
  neighborhood: string
  /** USD. For developments this is the starting price; for rentals the monthly amount. */
  price: number
  currency: 'USD'
  pricePeriod: 'once' | 'month'
  beds: number | Range
  baths: number | Range
  /** Approximate internal area in m² (a range for developments). */
  area: number | Range
  unit: 'm²'
  outdoor?: number | Range
  floors?: number
  image: ImageKey
  gallery: readonly ImageKey[]
  summary: string
  description: readonly { title: string; body: string }[]
  features: readonly string[]
  amenities: readonly AmenityId[]
  view: ViewId
  style: StyleId
  status: StatusId
  plan: PlanId
  /** Higher = more recently added to the (fictional) collection — drives "Newest". */
  added: number
  /** Featured ordering (lower first). */
  rank: number
}

export const disclosure: Record<ListingType, string> = {
  sale: 'Concept Property · Illustrative Listing. Sample asking price for demonstration only — not an offer, valuation or availability.',
  rent: 'Concept Property · Illustrative Listing. Sample monthly rent for demonstration only — not an offer or availability.',
  development:
    'Concept Development. Starting price, stage and unit configurations are illustrative — no construction, approval or completion is claimed.',
}

export const properties: readonly Property[] = [
  {
    id: 'solis',
    ref: 'VS-101',
    name: 'Solis House',
    slug: 'solis-house',
    type: 'Contemporary Villa',
    category: 'villa',
    listingType: 'sale',
    location: 'lisbon',
    neighborhood: 'Western hillside',
    price: 1_250_000,
    currency: 'USD',
    pricePeriod: 'once',
    beds: 3,
    baths: 3,
    area: 214,
    unit: 'm²',
    outdoor: 75,
    floors: 2,
    image: 'solis1',
    gallery: ['solis1', 'solis2', 'solis3'],
    summary: 'A pale, courtyard-centred villa where every room opens to light and planting.',
    description: [
      {
        title: 'The residence',
        body: 'Solis House is arranged around a private courtyard that acts as the heart of the home. Thick, softly rendered walls hold the heat of the day, while deep openings frame the sky and the planting beyond.',
      },
      {
        title: 'Living spaces',
        body: 'An open-plan living and dining room runs the full depth of the ground floor and opens directly onto the courtyard. Upstairs, two bedrooms and a quiet study look across the rooftops.',
      },
      {
        title: 'Considered details',
        body: 'Limewashed surfaces, pale stone and oak joinery keep the palette calm, leaving the changing light to give each room its character.',
      },
    ],
    features: ['Private courtyard', 'Open-plan living', 'Contemporary architecture', 'Pool terrace', 'Rooftop outlook'],
    amenities: ['pool', 'terrace', 'garden', 'parking', 'smart'],
    view: 'courtyard',
    style: 'contemporary',
    status: 'new',
    plan: 'solis',
    added: 11,
    rank: 1,
  },
  {
    id: 'meridian',
    ref: 'VS-102',
    name: 'Meridian Penthouse',
    slug: 'meridian-penthouse',
    type: 'Penthouse',
    category: 'penthouse',
    listingType: 'sale',
    location: 'dubai',
    neighborhood: 'Skyline district',
    price: 2_850_000,
    currency: 'USD',
    pricePeriod: 'once',
    beds: 4,
    baths: 4,
    area: 312,
    unit: 'm²',
    outdoor: 144,
    floors: 2,
    image: 'meridian1',
    gallery: ['meridian1', 'meridian2', 'meridian3'],
    summary: 'A two-level penthouse with a private roof terrace and an uninterrupted skyline.',
    description: [
      {
        title: 'The residence',
        body: 'Meridian occupies the top two levels of a contemporary tower. Floor-to-ceiling glazing wraps the main living spaces, turning the city into a constantly changing backdrop.',
      },
      {
        title: 'Living spaces',
        body: 'Living, dining and kitchen flow along the glazed edge, with bedrooms set into the quieter side of the plan. A stair rises to a roof pavilion, a studio bedroom and an expansive private terrace.',
      },
      {
        title: 'Interior concept',
        body: 'The interior concept pairs warm stone, smoked oak and soft textiles with discreet lighting, designed to feel as calm at night as it is bright by day.',
      },
    ],
    features: ['Panoramic skyline views', 'Private roof terrace', 'Premium interior concept', 'Plunge pool', 'Duplex layout'],
    amenities: ['pool', 'terrace', 'parking', 'smart', 'city-view'],
    view: 'skyline',
    style: 'contemporary',
    status: 'private',
    plan: 'meridian',
    added: 9,
    rank: 2,
  },
  {
    id: 'alder',
    ref: 'VS-103',
    name: 'The Alder Residence',
    slug: 'the-alder-residence',
    type: 'Modern Residence',
    category: 'residence',
    listingType: 'sale',
    location: 'copenhagen',
    neighborhood: 'Harbour-side quarter',
    price: 1_480_000,
    currency: 'USD',
    pricePeriod: 'once',
    beds: 3,
    baths: 2,
    area: 186,
    unit: 'm²',
    floors: 2,
    image: 'alder1',
    gallery: ['alder1', 'alder2', 'alder3'],
    summary: 'Timber, daylight and quiet proportions in a compact family residence.',
    description: [
      {
        title: 'The residence',
        body: 'The Alder Residence is a study in restraint: a simple volume, carefully placed windows and an interior lined in pale timber that softens northern light.',
      },
      {
        title: 'Living spaces',
        body: 'The ground floor brings living, kitchen and dining together, with a study set slightly apart. Upstairs, three bedrooms share a reading loft beneath the roofline.',
      },
      {
        title: 'Materials',
        body: 'Oiled oak floors, birch joinery and lime plaster are chosen to age gracefully and feel warm to the touch through every season.',
      },
    ],
    features: ['Minimal timber interiors', 'Natural light', 'Reading loft', 'Private garden'],
    amenities: ['garden', 'smart'],
    view: 'garden',
    style: 'minimal',
    status: 'open',
    plan: 'alder',
    added: 6,
    rank: 3,
  },
  {
    id: 'verda',
    ref: 'VS-104',
    name: 'Casa Verda',
    slug: 'casa-verda',
    type: 'Coastal Villa',
    category: 'villa',
    listingType: 'sale',
    location: 'barcelona',
    neighborhood: 'Coastal hillside',
    price: 2_120_000,
    currency: 'USD',
    pricePeriod: 'once',
    beds: 4,
    baths: 4,
    area: 268,
    unit: 'm²',
    outdoor: 72,
    floors: 2,
    image: 'verda1',
    gallery: ['verda1', 'verda2', 'verda3'],
    summary: 'A coastal villa of terraces, shade and landscaped gardens facing the sea air.',
    description: [
      {
        title: 'The residence',
        body: 'Casa Verda steps down its site in a series of terraces, each one shaded and planted. The architecture draws on coastal traditions — thick walls, deep reveals and cool floors.',
      },
      {
        title: 'Living spaces',
        body: 'A generous living room opens fully to the main terrace, with kitchen and dining arranged for long, unhurried meals. Four bedrooms occupy the upper level, each with access to light and air.',
      },
      {
        title: 'Outdoor living',
        body: 'The landscaped garden is planted with Mediterranean species chosen for scent, shade and low water use, framing views towards the coast.',
      },
    ],
    features: ['Outdoor terrace', 'Landscaped garden', 'Coastal-inspired architecture', 'Guest bedroom on ground level'],
    amenities: ['terrace', 'garden', 'parking', 'waterfront'],
    view: 'water',
    style: 'mediterranean',
    status: 'new',
    plan: 'verda',
    added: 10,
    rank: 4,
  },
  {
    id: 'rowan',
    ref: 'VS-105',
    name: 'The Rowan Residence',
    slug: 'the-rowan-residence',
    type: 'Urban Apartment',
    category: 'apartment',
    listingType: 'sale',
    location: 'london',
    neighborhood: 'Garden squares',
    price: 895_000,
    currency: 'USD',
    pricePeriod: 'once',
    beds: 2,
    baths: 2,
    area: 112,
    unit: 'm²',
    floors: 1,
    image: 'rowan1',
    gallery: ['rowan1', 'rowan2', 'rowan3'],
    summary: 'A refined two-bedroom apartment behind a period facade.',
    description: [
      {
        title: 'The residence',
        body: 'The Rowan Residence occupies a full floor of a converted period building. High ceilings and tall windows are paired with a quiet, contemporary interior.',
      },
      {
        title: 'Living spaces',
        body: 'An urban layout places a generous living and dining room at the front, with a separate kitchen and two bedrooms arranged off a calm central hall.',
      },
      {
        title: 'Setting',
        body: 'A private residential setting overlooking a planted square, designed for city living with a sense of retreat.',
      },
    ],
    features: ['Refined interior', 'Urban layout', 'Private residential setting', 'High ceilings'],
    amenities: ['city-view', 'smart'],
    view: 'city',
    style: 'heritage',
    status: 'open',
    plan: 'rowan',
    added: 5,
    rank: 5,
  },
  {
    id: 'verdan',
    ref: 'VS-201',
    name: 'Verdan Heights',
    slug: 'verdan-heights',
    type: 'New Development',
    category: 'development',
    listingType: 'development',
    location: 'singapore',
    neighborhood: 'Green corridor',
    price: 980_000,
    currency: 'USD',
    pricePeriod: 'once',
    beds: [2, 3],
    baths: 2,
    area: [94, 128],
    unit: 'm²',
    outdoor: [12, 20],
    image: 'verdan2',
    gallery: ['verdan2', 'verdan3', 'verdan1'],
    summary: 'A planted residential concept with gardens woven through every level.',
    description: [
      {
        title: 'The concept',
        body: 'Verdan Heights imagines a residential building as a vertical landscape — planted terraces, shaded walkways and shared gardens layered from ground to roof.',
      },
      {
        title: 'Residences',
        body: 'Two- and three-bedroom configurations are planned around cross-ventilation and generous planted balconies, with multiple floor plans for different ways of living.',
      },
      {
        title: 'Shared spaces',
        body: 'Shared landscaped spaces include a garden deck, a lap pool and quiet reading rooms set among the planting.',
      },
    ],
    features: ['Multiple unit configurations', 'Shared landscaped spaces', 'Multiple floor plans', 'Planted balconies'],
    amenities: ['pool', 'garden', 'parking', 'smart', 'city-view'],
    view: 'garden',
    style: 'tropical',
    status: 'concept',
    plan: 'verdan',
    added: 8,
    rank: 7,
  },
  {
    id: 'kora',
    ref: 'VS-106',
    name: 'Kora Courtyard',
    slug: 'kora-courtyard',
    type: 'Contemporary Residence',
    category: 'residence',
    listingType: 'sale',
    location: 'dhaka',
    neighborhood: 'Lakeside residential area',
    price: 425_000,
    currency: 'USD',
    pricePeriod: 'once',
    beds: 3,
    baths: 3,
    area: 178,
    unit: 'm²',
    outdoor: 28,
    floors: 2,
    image: 'kora1',
    gallery: ['kora1', 'kora2', 'kora3'],
    summary: 'Brick, timber and a planted courtyard that brings light and air into every room.',
    description: [
      {
        title: 'The residence',
        body: 'Kora Courtyard is organised around an open-air court that draws breezes through the house and fills it with filtered light — a contemporary reading of a long regional tradition.',
      },
      {
        title: 'Living spaces',
        body: 'Living, kitchen and dining wrap the courtyard on the ground floor. Upstairs, bedrooms and a family lounge overlook it through timber screens.',
      },
      {
        title: 'Natural materials',
        body: 'Exposed brick, polished concrete and hardwood screens are chosen for their warmth, their durability and their quiet relationship with the climate.',
      },
    ],
    features: ['Courtyard-inspired design', 'Natural materials', 'Cross-ventilated plan', 'Family lounge'],
    amenities: ['garden', 'terrace', 'parking'],
    view: 'courtyard',
    style: 'tropical',
    status: 'open',
    plan: 'kora',
    added: 7,
    rank: 6,
  },
  {
    id: 'cove',
    ref: 'VS-202',
    name: 'Cove Residences',
    slug: 'cove-residences',
    type: 'Waterfront Apartment Development',
    category: 'development',
    listingType: 'development',
    location: 'abu-dhabi',
    neighborhood: 'Island waterfront',
    price: 1_150_000,
    currency: 'USD',
    pricePeriod: 'once',
    beds: [2, 3],
    baths: [2, 3],
    area: [112, 148],
    unit: 'm²',
    outdoor: [24, 30],
    image: 'cove1',
    gallery: ['cove1', 'cove2', 'cove3'],
    summary: 'Low waterfront apartments with large windows and terraces facing the water.',
    description: [
      {
        title: 'The concept',
        body: 'Cove Residences is conceived as a low, horizontal building along the water, where every residence has a broad terrace and a direct view across the bay.',
      },
      {
        title: 'Residences',
        body: 'Multiple layouts — two- and three-bedroom — are arranged with large windows and deep shaded terraces, designed for outdoor living through much of the year.',
      },
      {
        title: 'Shared amenities',
        body: 'Planned shared amenities include a waterfront pool, shaded gardens and a residents’ lounge.',
      },
    ],
    features: ['Multiple layouts', 'Shared amenities', 'Large windows', 'Outdoor living'],
    amenities: ['pool', 'terrace', 'parking', 'waterfront'],
    view: 'water',
    style: 'contemporary',
    status: 'concept',
    plan: 'cove',
    added: 4,
    rank: 8,
  },
  {
    id: 'atelier',
    ref: 'VS-301',
    name: 'Atelier Apartment',
    slug: 'atelier-apartment',
    type: 'Urban Apartment',
    category: 'apartment',
    listingType: 'rent',
    location: 'lisbon',
    neighborhood: 'Old town slopes',
    price: 4_800,
    currency: 'USD',
    pricePeriod: 'month',
    beds: 2,
    baths: 1,
    area: 84,
    unit: 'm²',
    outdoor: 8,
    floors: 1,
    image: 'atelier1',
    gallery: ['atelier1', 'atelier2'],
    summary: 'A bright, high-ceilinged apartment with a narrow balcony over the old town.',
    description: [
      {
        title: 'The residence',
        body: 'A calm two-bedroom apartment in a restored building, with tall windows, pale timber floors and a slender balcony catching the afternoon light.',
      },
      {
        title: 'Living spaces',
        body: 'An open living room and kitchen sit at the front of the plan; two bedrooms and a bathroom are arranged quietly behind.',
      },
    ],
    features: ['High ceilings', 'Balcony', 'Restored building'],
    amenities: ['terrace', 'city-view'],
    view: 'city',
    style: 'heritage',
    status: 'open',
    plan: 'atelier',
    added: 3,
    rank: 9,
  },
  {
    id: 'norre',
    ref: 'VS-302',
    name: 'Nørre Townhouse',
    slug: 'norre-townhouse',
    type: 'Townhouse',
    category: 'townhouse',
    listingType: 'rent',
    location: 'copenhagen',
    neighborhood: 'Lakes district',
    price: 6_200,
    currency: 'USD',
    pricePeriod: 'month',
    beds: 3,
    baths: 2,
    area: 156,
    unit: 'm²',
    outdoor: 28,
    floors: 2,
    image: 'norre1',
    gallery: ['norre1', 'norre2'],
    summary: 'A narrow brick townhouse with a private garden and a timber-lined interior.',
    description: [
      {
        title: 'The residence',
        body: 'A two-storey brick townhouse with a simple, well-proportioned plan and a private garden at the rear.',
      },
      {
        title: 'Living spaces',
        body: 'Kitchen, dining and living run front to back on the ground floor; three bedrooms and a bathroom sit above.',
      },
    ],
    features: ['Private garden', 'Brick facade', 'Timber interiors'],
    amenities: ['garden'],
    view: 'garden',
    style: 'minimal',
    status: 'new',
    plan: 'norre',
    added: 12,
    rank: 10,
  },
  {
    id: 'tanjong',
    ref: 'VS-303',
    name: 'Tembusu Apartment',
    slug: 'tembusu-apartment',
    type: 'City Apartment',
    category: 'apartment',
    listingType: 'rent',
    location: 'singapore',
    neighborhood: 'Garden district',
    price: 7_500,
    currency: 'USD',
    pricePeriod: 'month',
    beds: 2,
    baths: 2,
    area: 98,
    unit: 'm²',
    outdoor: 12,
    floors: 1,
    image: 'tanjong1',
    gallery: ['tanjong1', 'tanjong2'],
    summary: 'A light-filled apartment with a balcony looking over treetops and the city.',
    description: [
      {
        title: 'The residence',
        body: 'A two-bedroom apartment designed around views of the surrounding greenery, with a deep balcony that extends the living room outdoors.',
      },
      {
        title: 'Living spaces',
        body: 'Living, dining and kitchen open to the balcony, with two bedrooms — each with its own bathroom — on the quieter side of the plan.',
      },
    ],
    features: ['Balcony', 'Two bathrooms', 'Treetop views'],
    amenities: ['pool', 'parking', 'city-view', 'smart'],
    view: 'city',
    style: 'contemporary',
    status: 'open',
    plan: 'tanjong',
    added: 2,
    rank: 11,
  },
]

export const propertyById = Object.fromEntries(properties.map((p) => [p.id, p])) as Record<string, Property>

/* ---------- formatting ---------- */

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const int = new Intl.NumberFormat('en-US')

export const formatPrice = (p: Pick<Property, 'price' | 'pricePeriod' | 'listingType'>) =>
  `${p.listingType === 'development' ? 'From ' : ''}${usd.format(p.price)}${p.pricePeriod === 'month' ? ' / month' : ''}`

/** Compact price for map markers and chips, e.g. "$1.25M", "$4.8k/mo". */
export const formatShortPrice = (p: Pick<Property, 'price' | 'pricePeriod'>) => {
  const v = p.price
  const s = v >= 1_000_000 ? `$${+(v / 1_000_000).toFixed(2)}M` : `$${+(v / 1000).toFixed(1)}k`
  return p.pricePeriod === 'month' ? `${s}/mo` : s
}

export const priceLabel = (t: ListingType) => (t === 'rent' ? 'Sample monthly rent' : t === 'development' ? 'Sample starting price' : 'Sample asking price')

export const formatRange = (v: number | Range, suffix = '') =>
  typeof v === 'number' ? `${int.format(v)}${suffix}` : v[0] === v[1] ? `${int.format(v[0])}${suffix}` : `${int.format(v[0])}–${int.format(v[1])}${suffix}`

export const maxOf = (v: number | Range) => (typeof v === 'number' ? v : v[1])
export const minOf = (v: number | Range) => (typeof v === 'number' ? v : v[0])

export const listingLabel: Record<ListingType, string> = { sale: 'For sale', rent: 'For rent', development: 'New development' }
