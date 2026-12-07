import {
  products,
  type CategorySlug,
  type MaterialSlug,
  type Product,
  type RoomSlug,
  type StyleSlug,
} from '../data/catalog.ts'
import { collections, rooms, stylesList } from '../data/content.ts'

export type SortKey = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name-asc' | 'material'
export type PriceBand = '' | 'under-25000' | '25000-75000' | 'over-75000'
export type WidthBand = '' | 'compact' | 'medium' | 'wide'

export type FilterState = {
  category: '' | CategorySlug
  room: '' | RoomSlug
  collection: string
  style: '' | StyleSlug
  material: '' | MaterialSlug
  finishGroup: string
  priceBand: PriceBand
  widthBand: WidthBand
  status: '' | 'new' | 'featured' | 'bestseller'
  subcategory: string
  seats: string
  shapeType: string
  mountingType: string
  bedSize: string
  term: string
  sort: SortKey
}

export const DEFAULT_FILTERS: FilterState = {
  category: '',
  room: '',
  collection: '',
  style: '',
  material: '',
  finishGroup: '',
  priceBand: '',
  widthBand: '',
  status: '',
  subcategory: '',
  seats: '',
  shapeType: '',
  mountingType: '',
  bedSize: '',
  term: '',
  sort: 'featured',
}

export function filterProducts(list: Product[], state: FilterState): Product[] {
  const q = state.term.trim().toLowerCase()

  const matched = list.filter((p) => {
    if (state.category && p.category !== state.category) return false
    if (state.room && !p.rooms.includes(state.room)) return false
    if (state.collection && !p.collections.includes(state.collection)) return false
    if (state.style && !p.styles.includes(state.style)) return false
    if (state.material && !p.materials.includes(state.material)) return false
    if (state.subcategory && p.subcategory !== state.subcategory) return false
    if (state.shapeType && p.shapeType !== state.shapeType) return false
    if (state.mountingType && p.mountingType !== state.mountingType) return false
    if (state.bedSize && p.bedSize !== state.bedSize) return false

    if (state.seats) {
      if (state.seats === '1' && p.seatsCount !== 1) return false
      if (state.seats === '2+' && (!p.seatsCount || p.seatsCount < 2)) return false
    }

    if (state.finishGroup && !p.finishes.some((f) => f.group === state.finishGroup)) return false

    if (state.status === 'new' && !p.isNew) return false
    if (state.status === 'featured' && !p.featured) return false
    if (state.status === 'bestseller' && !p.bestseller) return false

    if (state.priceBand === 'under-25000' && p.price >= 25000) return false
    if (state.priceBand === '25000-75000' && (p.price < 25000 || p.price > 75000)) return false
    if (state.priceBand === 'over-75000' && p.price <= 75000) return false

    if (state.widthBand === 'compact' && p.dimensions.width > 90) return false
    if (state.widthBand === 'medium' && (p.dimensions.width <= 90 || p.dimensions.width > 165)) return false
    if (state.widthBand === 'wide' && p.dimensions.width <= 165) return false

    if (q) {
      const finishNames = p.finishes.map((f) => f.name).join(' ')
      const hay = `${p.name} ${p.subtitle} ${p.category} ${p.subcategory} ${p.materials.join(' ')} ${p.styles.join(' ')} ${p.rooms.join(' ')} ${finishNames} ${p.tags.join(' ')}`.toLowerCase()
      if (!hay.includes(q)) return false
    }

    return true
  })

  return sortProducts(matched, state.sort)
}

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const copy = [...list]
  switch (sort) {
    case 'newest':
      return copy.sort((a, b) => b.added.localeCompare(a.added))
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price)
    case 'name-asc':
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    case 'material':
      return copy.sort((a, b) => (a.materials[0] ?? '').localeCompare(b.materials[0] ?? ''))
    case 'featured':
    default:
      return copy.sort((a, b) => {
        const aScore = (a.featured ? 2 : 0) + (a.bestseller ? 1 : 0)
        const bScore = (b.featured ? 2 : 0) + (b.bestseller ? 1 : 0)
        return bScore - aScore || b.added.localeCompare(a.added)
      })
  }
}

export type FilterChip = { id: string; label: string; clear: (s: FilterState) => FilterState }

export function activeFilterChips(state: FilterState, lockCategory = false): FilterChip[] {
  const chips: FilterChip[] = []
  if (!lockCategory && state.category) {
    chips.push({ id: 'category', label: `Category: ${state.category}`, clear: (s) => ({ ...s, category: '' }) })
  }
  if (state.room) {
    const r = rooms.find((x) => x.slug === state.room)
    chips.push({ id: 'room', label: `Room: ${r?.name ?? state.room}`, clear: (s) => ({ ...s, room: '' }) })
  }
  if (state.collection) {
    const c = collections.find((x) => x.slug === state.collection)
    chips.push({ id: 'collection', label: `Collection: ${c?.name ?? state.collection}`, clear: (s) => ({ ...s, collection: '' }) })
  }
  if (state.style) {
    const st = stylesList.find((x) => x.slug === state.style)
    chips.push({ id: 'style', label: `Style: ${st?.name ?? state.style}`, clear: (s) => ({ ...s, style: '' }) })
  }
  if (state.material) {
    chips.push({ id: 'material', label: `Material: ${state.material}`, clear: (s) => ({ ...s, material: '' }) })
  }
  if (state.finishGroup) {
    chips.push({ id: 'finishGroup', label: `Finish type: ${state.finishGroup}`, clear: (s) => ({ ...s, finishGroup: '' }) })
  }
  if (state.subcategory) {
    chips.push({ id: 'subcategory', label: `Type: ${state.subcategory}`, clear: (s) => ({ ...s, subcategory: '' }) })
  }
  if (state.priceBand) {
    const labels: Record<Exclude<PriceBand, ''>, string> = {
      'under-25000': 'Under ৳25,000',
      '25000-75000': '৳25,000 – ৳75,000',
      'over-75000': 'Over ৳75,000',
    }
    chips.push({ id: 'priceBand', label: `Price: ${labels[state.priceBand]}`, clear: (s) => ({ ...s, priceBand: '' }) })
  }
  if (state.widthBand) {
    chips.push({ id: 'widthBand', label: `Width: ${state.widthBand}`, clear: (s) => ({ ...s, widthBand: '' }) })
  }
  if (state.status) {
    chips.push({ id: 'status', label: `Status: ${state.status}`, clear: (s) => ({ ...s, status: '' }) })
  }
  if (state.seats) {
    chips.push({ id: 'seats', label: `Seats: ${state.seats}`, clear: (s) => ({ ...s, seats: '' }) })
  }
  if (state.shapeType) {
    chips.push({ id: 'shapeType', label: `Shape: ${state.shapeType}`, clear: (s) => ({ ...s, shapeType: '' }) })
  }
  if (state.mountingType) {
    chips.push({ id: 'mountingType', label: `Mounting: ${state.mountingType}`, clear: (s) => ({ ...s, mountingType: '' }) })
  }
  if (state.bedSize) {
    chips.push({ id: 'bedSize', label: `Bed size: ${state.bedSize}`, clear: (s) => ({ ...s, bedSize: '' }) })
  }
  if (state.term.trim()) {
    chips.push({ id: 'term', label: `Search: “${state.term.trim()}”`, clear: (s) => ({ ...s, term: '' }) })
  }
  return chips
}

export function searchCatalog(query: string): Product[] {
  return filterProducts(products, { ...DEFAULT_FILTERS, term: query })
}
