import { categories, products, type CategorySlug, type Product } from '../data/catalog.ts'
import { collections } from '../data/content.ts'

export type SortKey = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name-asc' | 'category'
export type PriceBand = '' | 'under-100' | '100-300' | 'over-300'

export type FilterState = {
  category: '' | CategorySlug
  subcategory: string
  collection: string
  family: string
  dietary: string
  availability: string
  priceBand: PriceBand
  status: '' | 'featured' | 'new' | 'bestseller'
  term: string
  sort: SortKey
}

export const DEFAULT_FILTERS: FilterState = {
  category: '',
  subcategory: '',
  collection: '',
  family: '',
  dietary: '',
  availability: '',
  priceBand: '',
  status: '',
  term: '',
  sort: 'featured',
}

export function filterProducts(list: Product[], state: FilterState): Product[] {
  const q = state.term.trim().toLowerCase()
  const activeCol = state.collection ? collections.find((c) => c.slug === state.collection) : undefined

  const matched = list.filter((p) => {
    const basePrice = p.variants[0]?.price ?? 0
    if (state.category && p.category !== state.category) return false
    if (state.subcategory && p.subcategory !== state.subcategory) return false
    if (activeCol && !activeCol.productIds.includes(p.id)) return false
    if (state.family && p.family !== state.family) return false
    if (state.dietary && !(p.dietary ?? []).includes(state.dietary)) return false
    if (state.availability && p.availability !== state.availability) return false

    if (state.status === 'featured' && !p.featured) return false
    if (state.status === 'new' && !p.isNew) return false
    if (state.status === 'bestseller' && !p.bestseller) return false

    if (state.priceBand === 'under-100' && basePrice >= 100) return false
    if (state.priceBand === '100-300' && (basePrice < 100 || basePrice > 300)) return false
    if (state.priceBand === 'over-300' && basePrice <= 300) return false

    if (q) {
      const hay = `${p.name} ${p.subtitle} ${p.category} ${p.subcategory} ${p.family} ${p.tags.join(' ')} ${p.variants
        .map((v) => v.label)
        .join(' ')}`.toLowerCase()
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
      return copy.sort((a, b) => (a.variants[0]?.price ?? 0) - (b.variants[0]?.price ?? 0))
    case 'price-desc':
      return copy.sort((a, b) => (b.variants[0]?.price ?? 0) - (a.variants[0]?.price ?? 0))
    case 'name-asc':
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    case 'category':
      return copy.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name))
    case 'featured':
    default:
      return copy.sort((a, b) => {
        const aS = (a.featured ? 2 : 0) + (a.bestseller ? 1 : 0)
        const bS = (b.featured ? 2 : 0) + (b.bestseller ? 1 : 0)
        return bS - aS || a.name.localeCompare(b.name)
      })
  }
}

export type FilterChip = { id: string; label: string; clear: (s: FilterState) => FilterState }

export function activeFilterChips(state: FilterState, lockedCategory = false): FilterChip[] {
  const chips: FilterChip[] = []
  if (!lockedCategory && state.category) {
    const cat = categories.find((c) => c.slug === state.category)
    chips.push({ id: 'category', label: `Aisle: ${cat?.name ?? state.category}`, clear: (s) => ({ ...s, category: '', subcategory: '' }) })
  }
  if (state.subcategory) {
    chips.push({ id: 'subcategory', label: `Type: ${state.subcategory}`, clear: (s) => ({ ...s, subcategory: '' }) })
  }
  if (state.collection) {
    const col = collections.find((c) => c.slug === state.collection)
    chips.push({ id: 'collection', label: `Edit: ${col?.name ?? state.collection}`, clear: (s) => ({ ...s, collection: '' }) })
  }
  if (state.family) {
    chips.push({ id: 'family', label: `Range: ${state.family}`, clear: (s) => ({ ...s, family: '' }) })
  }
  if (state.dietary) {
    chips.push({ id: 'dietary', label: state.dietary, clear: (s) => ({ ...s, dietary: '' }) })
  }
  if (state.availability) {
    chips.push({ id: 'availability', label: state.availability, clear: (s) => ({ ...s, availability: '' }) })
  }
  if (state.priceBand) {
    const map: Record<Exclude<PriceBand, ''>, string> = {
      'under-100': 'Under ৳100',
      '100-300': '৳100 – ৳300',
      'over-300': 'Over ৳300',
    }
    chips.push({ id: 'priceBand', label: map[state.priceBand], clear: (s) => ({ ...s, priceBand: '' }) })
  }
  if (state.status) {
    chips.push({ id: 'status', label: `Status: ${state.status}`, clear: (s) => ({ ...s, status: '' }) })
  }
  if (state.term.trim()) {
    chips.push({ id: 'term', label: `“${state.term.trim()}”`, clear: (s) => ({ ...s, term: '' }) })
  }
  return chips
}

export function searchCatalog(query: string): Product[] {
  return filterProducts(products, { ...DEFAULT_FILTERS, term: query })
}
