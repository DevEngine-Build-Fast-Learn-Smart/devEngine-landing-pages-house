import { destinationById, type DestinationId, type Environment } from '../data/destinations.ts'
import { properties, type ExperienceId, type Property, type PropertyType, type TravelStyle } from '../data/properties.ts'

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name'
export type PriceBand = 'all' | 'under-1200' | '1200-2000' | 'over-2000'

export interface StayFilters {
  query: string
  destination: DestinationId | null
  type: PropertyType | 'all'
  experience: ExperienceId | 'all'
  price: PriceBand
  sort: SortKey
}

export const defaultFilters: StayFilters = {
  query: '',
  destination: null,
  type: 'all',
  experience: 'all',
  price: 'all',
  sort: 'featured',
}

export const priceBands: { id: PriceBand; label: string; test: (n: number) => boolean }[] = [
  { id: 'all', label: 'Any rate', test: () => true },
  { id: 'under-1200', label: 'Under $1,200', test: (n) => n < 1200 },
  { id: '1200-2000', label: '$1,200 – $2,000', test: (n) => n >= 1200 && n <= 2000 },
  { id: 'over-2000', label: 'Over $2,000', test: (n) => n > 2000 },
]

export const sortLabels: Record<SortKey, string> = {
  featured: 'Featured',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  name: 'Name (A–Z)',
}

const DIACRITICS = /[̀-ͯ]/g
const normalise = (s: string) => s.toLowerCase().normalize('NFD').replace(DIACRITICS, '').trim()

/** Text a property can be found by: name, destination, country, region and category. */
export function searchText(p: Property): string {
  const d = destinationById(p.destinationId)
  return normalise([p.name, d?.name, p.country, p.region, d?.region, p.category, p.accommodation].join(' '))
}

export function matchesQuery(p: Property, query: string): boolean {
  const q = normalise(query)
  if (!q) return true
  const text = searchText(p)
  return q.split(/\s+/).every((word) => text.includes(word))
}

/** Every predicate except the one named in `skip` — used for honest per-option counts. */
export function applyFilters(list: Property[], f: StayFilters, skip?: keyof StayFilters): Property[] {
  const band = priceBands.find((b) => b.id === f.price) ?? priceBands[0]
  return list.filter(
    (p) =>
      (skip === 'query' || matchesQuery(p, f.query)) &&
      (skip === 'destination' || !f.destination || p.destinationId === f.destination) &&
      (skip === 'type' || f.type === 'all' || p.types.includes(f.type)) &&
      (skip === 'experience' || f.experience === 'all' || p.experiences.includes(f.experience)) &&
      (skip === 'price' || band.test(p.priceFrom)),
  )
}

export function sortProperties(list: Property[], sort: SortKey): Property[] {
  const copy = [...list]
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.priceFrom - b.priceFrom)
    case 'price-desc':
      return copy.sort((a, b) => b.priceFrom - a.priceFrom)
    case 'name':
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    default:
      return copy.sort((a, b) => a.featuredRank - b.featuredRank)
  }
}

export const visibleStays = (f: StayFilters) => sortProperties(applyFilters(properties, f), f.sort)

export const isFiltered = (f: StayFilters) =>
  f.query.trim() !== '' || f.destination !== null || f.type !== 'all' || f.experience !== 'all' || f.price !== 'all'

export const formatPrice = (n: number) => `$${n.toLocaleString('en-US')}`

/* ------------------------------------------------------------------ */
/* Preference-based discovery — a transparent scoring of local data.   */
/* ------------------------------------------------------------------ */
export type EscapeType = 'island' | 'coastal' | 'retreat' | 'cultural' | 'alpine'
export type Duration = 'short' | 'week' | 'long'

export interface Preferences {
  escape: EscapeType | null
  environment: Environment | null
  style: TravelStyle | null
  guests: number
  duration: Duration | null
}

const escapeTypes: Record<EscapeType, PropertyType[]> = {
  island: ['private-island'],
  coastal: ['beachfront'],
  retreat: ['wellness'],
  cultural: ['boutique'],
  alpine: ['mountain'],
}

export interface Recommendation {
  property: Property
  score: number
  reasons: string[]
}

export function recommend(prefs: Preferences): Recommendation[] {
  return properties
    .filter((p) => p.maxGuests >= prefs.guests)
    .map((p) => {
      let score = 0
      const reasons: string[] = []
      if (prefs.escape && escapeTypes[prefs.escape].some((t) => p.types.includes(t))) {
        score += 3
        reasons.push('Matches your type of escape')
      }
      if (prefs.environment && p.environment === prefs.environment) {
        score += 3
        reasons.push('Set in the landscape you chose')
      }
      if (prefs.style && p.styles.includes(prefs.style)) {
        score += 2
        reasons.push('Suits your travel style')
      }
      if (prefs.duration === 'long' && p.types.includes('wellness')) {
        score += 1
        reasons.push('Made for longer, slower stays')
      }
      reasons.push(`Sleeps up to ${p.maxGuests}`)
      return { property: p, score, reasons }
    })
    .sort((a, b) => b.score - a.score || a.property.featuredRank - b.property.featuredRank)
    .slice(0, 3)
}
