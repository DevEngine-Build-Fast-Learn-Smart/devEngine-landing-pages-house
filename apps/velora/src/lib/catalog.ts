import type { CategoryId, Product } from '../data/products.ts'

export type SortId = 'featured' | 'newest' | 'price-asc' | 'price-desc'

export const sortOptions: { id: SortId; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
]

export const priceBands = [
  { id: 'under-700', label: 'Under $700', min: 0, max: 699 },
  { id: '700-1500', label: '$700 – $1,500', min: 700, max: 1500 },
  { id: 'over-1500', label: 'Over $1,500', min: 1501, max: Infinity },
] as const

export type PriceBandId = (typeof priceBands)[number]['id']

export interface ShopFilters {
  category: CategoryId | 'all'
  query: string
  sort: SortId
  sizes: string[]
  colors: string[]
  price: PriceBandId | null
}

export const defaultFilters: ShopFilters = { category: 'all', query: '', sort: 'featured', sizes: [], colors: [], price: null }

const normalise = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim()

/** Pure filtering + sorting — every control in the shop feeds this function. */
export function applyFilters(list: Product[], f: ShopFilters, categoryLabel: (id: CategoryId) => string): Product[] {
  const q = normalise(f.query)
  const band = priceBands.find((b) => b.id === f.price)

  const result = list.filter((p) => {
    if (f.category !== 'all' && !p.categories.includes(f.category)) return false
    if (q) {
      const haystack = normalise([p.name, p.material, ...p.categories.map(categoryLabel)].join(' '))
      if (!q.split(/\s+/).every((word) => haystack.includes(word))) return false
    }
    if (f.sizes.length && !p.sizes.some((s) => f.sizes.includes(s))) return false
    if (f.colors.length && !p.colors.some((c) => f.colors.includes(c.id))) return false
    if (band && (p.price < band.min || p.price > band.max)) return false
    return true
  })

  const sorters: Record<SortId, (a: Product, b: Product) => number> = {
    featured: (a, b) => a.featured - b.featured,
    newest: (a, b) => b.added - a.added,
    'price-asc': (a, b) => a.price - b.price || a.featured - b.featured,
    'price-desc': (a, b) => b.price - a.price || a.featured - b.featured,
  }
  return result.sort(sorters[f.sort])
}

export const activeFilterCount = (f: ShopFilters) =>
  (f.category !== 'all' ? 1 : 0) + (f.query.trim() ? 1 : 0) + f.sizes.length + f.colors.length + (f.price ? 1 : 0)
