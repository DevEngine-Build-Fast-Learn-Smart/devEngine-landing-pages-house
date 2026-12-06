import { amenities, categories, label, statuses, styles, views, type AmenityId, type CategoryId, type StatusId, type StyleId, type ViewId } from '../data/categories.ts'
import { locationById, type LocationId } from '../data/locations.ts'
import { maxOf, minOf, properties, type ListingType, type Property } from '../data/properties.ts'

/** Client-side discovery engine over the fictional collection. Pure functions — no network. */

export type Mode = ListingType
export type SortId = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'area-desc'

export interface Filters {
  mode: Mode
  query: string
  location: LocationId | 'all'
  category: CategoryId | 'all'
  minPrice: number | null
  maxPrice: number | null
  beds: number
  baths: number
  minArea: number | null
  maxArea: number | null
  status: StatusId | 'all'
  amenities: readonly AmenityId[]
  view: ViewId | 'all'
  style: StyleId | 'all'
}

export const defaultFilters: Filters = {
  mode: 'sale',
  query: '',
  location: 'all',
  category: 'all',
  minPrice: null,
  maxPrice: null,
  beds: 0,
  baths: 0,
  minArea: null,
  maxArea: null,
  status: 'all',
  amenities: [],
  view: 'all',
  style: 'all',
}

export const modes: readonly { id: Mode; label: string }[] = [
  { id: 'sale', label: 'Buy' },
  { id: 'rent', label: 'Rent' },
  { id: 'development', label: 'New Developments' },
]

export const sorts: readonly { id: SortId; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'area-desc', label: 'Largest area' },
]

/** Budget steps differ by mode: purchase prices vs monthly rent. */
export const priceSteps: Record<Mode, readonly number[]> = {
  sale: [400_000, 750_000, 1_000_000, 1_500_000, 2_000_000, 3_000_000],
  development: [750_000, 1_000_000, 1_250_000, 1_500_000, 2_000_000],
  rent: [3_000, 5_000, 6_000, 7_500, 10_000],
}
export const areaSteps = [80, 100, 150, 200, 250, 300] as const

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0, notation: 'compact' })
export const formatBudget = (v: number, mode: Mode) => `${usd.format(v)}${mode === 'rent' ? '/mo' : ''}`

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ø/g, 'o')
    .trim()

/** Text searched for a property: name, ref, type, city, country, neighbourhood, category. */
const haystack = (p: Property) => {
  const loc = locationById[p.location]
  const cat = categories.find((c) => c.id === p.category)
  return norm([p.name, p.ref, p.ref.replace('-', ''), p.type, loc.name, loc.country, p.neighborhood, cat?.label, cat?.singular].join(' '))
}
const HAY = new Map(properties.map((p) => [p.id, haystack(p)]))

export function matchesQuery(p: Property, query: string) {
  const terms = norm(query).split(/\s+/).filter(Boolean)
  if (!terms.length) return true
  const hay = HAY.get(p.id) ?? ''
  return terms.every((t) => hay.includes(t))
}

/** Price/area range overlap — developments carry ranges ("from" prices, several unit sizes). */
const within = (value: number | readonly [number, number], min: number | null, max: number | null) =>
  (min === null || maxOf(value) >= min) && (max === null || minOf(value) <= max)

export function filterProperties(f: Filters, list: readonly Property[] = properties) {
  return list.filter(
    (p) =>
      p.listingType === f.mode &&
      matchesQuery(p, f.query) &&
      (f.location === 'all' || p.location === f.location) &&
      (f.category === 'all' || p.category === f.category) &&
      within(p.price, f.minPrice, f.maxPrice) &&
      maxOf(p.beds) >= f.beds &&
      maxOf(p.baths) >= f.baths &&
      within(p.area, f.minArea, f.maxArea) &&
      (f.status === 'all' || p.status === f.status) &&
      f.amenities.every((a) => p.amenities.includes(a)) &&
      (f.view === 'all' || p.view === f.view) &&
      (f.style === 'all' || p.style === f.style),
  )
}

export function sortProperties(list: readonly Property[], sort: SortId) {
  const out = [...list]
  switch (sort) {
    case 'newest':
      return out.sort((a, b) => b.added - a.added)
    case 'price-asc':
      return out.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return out.sort((a, b) => b.price - a.price)
    case 'area-desc':
      return out.sort((a, b) => maxOf(b.area) - maxOf(a.area))
    default:
      return out.sort((a, b) => a.rank - b.rank)
  }
}

/** Number of filters set beyond mode — drives the "Filters (n)" badge. */
export function countActive(f: Filters) {
  return activeLabels(f).length
}

export interface ActiveLabel {
  key: string
  text: string
  clear: (f: Filters) => Filters
}

/** Human-readable labels for every active filter, each with its own "remove" transform. */
export function activeLabels(f: Filters): ActiveLabel[] {
  const out: ActiveLabel[] = []
  const d = defaultFilters
  if (f.query.trim()) out.push({ key: 'query', text: `“${f.query.trim()}”`, clear: (x) => ({ ...x, query: '' }) })
  if (f.location !== 'all') out.push({ key: 'location', text: locationById[f.location].name, clear: (x) => ({ ...x, location: d.location }) })
  if (f.category !== 'all') out.push({ key: 'category', text: label(categories, f.category), clear: (x) => ({ ...x, category: d.category }) })
  if (f.minPrice !== null) out.push({ key: 'minPrice', text: `From ${formatBudget(f.minPrice, f.mode)}`, clear: (x) => ({ ...x, minPrice: null }) })
  if (f.maxPrice !== null) out.push({ key: 'maxPrice', text: `Up to ${formatBudget(f.maxPrice, f.mode)}`, clear: (x) => ({ ...x, maxPrice: null }) })
  if (f.beds) out.push({ key: 'beds', text: `${f.beds}+ beds`, clear: (x) => ({ ...x, beds: 0 }) })
  if (f.baths) out.push({ key: 'baths', text: `${f.baths}+ baths`, clear: (x) => ({ ...x, baths: 0 }) })
  if (f.minArea !== null) out.push({ key: 'minArea', text: `From ${f.minArea} m²`, clear: (x) => ({ ...x, minArea: null }) })
  if (f.maxArea !== null) out.push({ key: 'maxArea', text: `Up to ${f.maxArea} m²`, clear: (x) => ({ ...x, maxArea: null }) })
  if (f.status !== 'all') out.push({ key: 'status', text: label(statuses, f.status), clear: (x) => ({ ...x, status: d.status }) })
  for (const a of f.amenities)
    out.push({ key: `amenity-${a}`, text: label(amenities, a), clear: (x) => ({ ...x, amenities: x.amenities.filter((y) => y !== a) }) })
  if (f.view !== 'all') out.push({ key: 'view', text: `${label(views, f.view)} view`, clear: (x) => ({ ...x, view: d.view }) })
  if (f.style !== 'all') out.push({ key: 'style', text: label(styles, f.style), clear: (x) => ({ ...x, style: d.style }) })
  return out
}

/** Reset everything except the mode. */
export const clearFilters = (f: Filters): Filters => ({ ...defaultFilters, mode: f.mode })

/** Switching mode clears price bounds (purchase vs monthly budgets are not interchangeable). */
export const withMode = (f: Filters, mode: Mode): Filters =>
  mode === f.mode ? f : { ...f, mode, minPrice: null, maxPrice: null, category: mode === 'development' ? 'all' : f.category === 'development' ? 'all' : f.category, status: f.status === 'concept' && mode !== 'development' ? 'all' : f.status }
