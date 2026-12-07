import { fromPrice, products, type CategorySlug, type Product, type Undertone } from '../data/catalog.ts'
import { collections } from '../data/content.ts'

export type SortKey = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name-asc' | 'rating-desc'
export type PriceBand = '' | 'under-2000' | '2000-4000' | 'over-4000'
export type FeelFilter = '' | 'light' | 'cream' | 'rich' | 'oil'
export type ScentPref = '' | 'unscented' | 'scented'
export type SizeBucket = '' | 'travel' | 'standard' | 'generous'

export type FilterState = {
  category: '' | CategorySlug
  term: string
  priceBand: PriceBand
  family: string
  collection: string
  onlyNew: boolean
  onlyFeatured: boolean
  minRating: '' | '4.5' | '4.7'
  type: string
  feel: FeelFilter
  scentPref: ScentPref
  sizeBucket: SizeBucket
  shadeFamily: string
  undertone: '' | Undertone
  finish: string
  coverage: string
  scentProfile: string
  format: string
  sort: SortKey
}

export const DEFAULT_FILTERS: FilterState = {
  category: '',
  term: '',
  priceBand: '',
  family: '',
  collection: '',
  onlyNew: false,
  onlyFeatured: false,
  minRating: '',
  type: '',
  feel: '',
  scentPref: '',
  sizeBucket: '',
  shadeFamily: '',
  undertone: '',
  finish: '',
  coverage: '',
  scentProfile: '',
  format: '',
  sort: 'featured',
}

const collectionProductMap = new Map<string, Set<string>>(
  collections.map((c) => [c.slug, new Set(c.products)]),
)

function matchesSizeBucket(product: Product, bucket: SizeBucket): boolean {
  if (!bucket) return true
  const labels = product.sizes.map((s) => s.label.toLowerCase())
  if (bucket === 'travel') {
    return labels.some((l) => {
      const n = Number.parseFloat(l)
      return (l.includes('ml') && n <= 35) || l.includes('kit') || l.includes('g')
    })
  }
  if (bucket === 'generous') {
    return labels.some((l) => {
      const n = Number.parseFloat(l)
      return l.includes('ml') && n >= 150
    })
  }
  return labels.some((l) => {
    const n = Number.parseFloat(l)
    return l.includes('ml') && n > 35 && n < 150
  })
}

export function filterProducts(list: Product[], state: FilterState): Product[] {
  const q = state.term.trim().toLowerCase()
  const colSet = state.collection ? collectionProductMap.get(state.collection) : undefined

  const matched = list.filter((product) => {
    if (state.category && product.category !== state.category) return false
    if (colSet && !colSet.has(product.id)) return false
    if (state.onlyNew && !product.isNew) return false
    if (state.onlyFeatured && !product.featured && !product.bestseller) return false
    if (state.family && product.family !== state.family) return false
    if (state.type && product.type !== state.type) return false
    if (state.feel && product.feel !== state.feel) return false
    if (state.scentPref === 'unscented' && product.scented) return false
    if (state.scentPref === 'scented' && !product.scented) return false
    if (state.format && product.format !== state.format) return false
    if (state.finish && product.finish !== state.finish) return false
    if (state.coverage && product.coverage !== state.coverage) return false
    if (state.scentProfile && product.scent?.family !== state.scentProfile) return false
    if (!matchesSizeBucket(product, state.sizeBucket)) return false

    if (state.minRating && (!product.rating || product.rating.score < Number(state.minRating))) return false

    const price = fromPrice(product)
    if (state.priceBand === 'under-2000' && price >= 2000) return false
    if (state.priceBand === '2000-4000' && (price < 2000 || price > 4000)) return false
    if (state.priceBand === 'over-4000' && price <= 4000) return false

    if (state.shadeFamily) {
      if (!product.shades?.some((s) => s.family.toLowerCase() === state.shadeFamily.toLowerCase())) return false
    }
    if (state.undertone) {
      if (!product.shades?.some((s) => s.undertone === state.undertone)) return false
    }

    if (q) {
      const shadeText = product.shades?.map((s) => `${s.code} ${s.name} ${s.family}`).join(' ') ?? ''
      const scentText = product.scent ? `${product.scent.family} ${product.scent.top} ${product.scent.heart} ${product.scent.base}` : ''
      const ingText = product.ingredients?.map((i) => i.name).join(' ') ?? ''
      const haystack = `${product.name} ${product.subtitle} ${product.category} ${product.type} ${product.family} ${product.texture ?? ''} ${product.finish ?? ''} ${product.tags.join(' ')} ${shadeText} ${scentText} ${ingText}`.toLowerCase()
      if (!haystack.includes(q)) return false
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
      return copy.sort((a, b) => fromPrice(a) - fromPrice(b))
    case 'price-desc':
      return copy.sort((a, b) => fromPrice(b) - fromPrice(a))
    case 'name-asc':
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    case 'rating-desc':
      return copy.sort((a, b) => (b.rating?.score ?? 0) - (a.rating?.score ?? 0))
    case 'featured':
    default:
      return copy.sort((a, b) => {
        const aScore = (a.featured ? 2 : 0) + (a.bestseller ? 1 : 0)
        const bScore = (b.featured ? 2 : 0) + (b.bestseller ? 1 : 0)
        return bScore - aScore || b.added.localeCompare(a.added)
      })
  }
}

export type FilterChip = { id: string; label: string; clear: (prev: FilterState) => FilterState }

export function activeFilterChips(state: FilterState, lockCategory = false): FilterChip[] {
  const chips: FilterChip[] = []
  if (!lockCategory && state.category) {
    chips.push({ id: 'category', label: `Category: ${state.category.replace('-', ' ')}`, clear: (s) => ({ ...s, category: '' }) })
  }
  if (state.term.trim()) {
    chips.push({ id: 'term', label: `Search: “${state.term.trim()}”`, clear: (s) => ({ ...s, term: '' }) })
  }
  if (state.collection) {
    const col = collections.find((c) => c.slug === state.collection)
    chips.push({ id: 'collection', label: `Collection: ${col?.name ?? state.collection}`, clear: (s) => ({ ...s, collection: '' }) })
  }
  if (state.type) chips.push({ id: 'type', label: `Type: ${state.type}`, clear: (s) => ({ ...s, type: '' }) })
  if (state.family) chips.push({ id: 'family', label: `Line: ${state.family}`, clear: (s) => ({ ...s, family: '' }) })
  if (state.priceBand) {
    const names: Record<Exclude<PriceBand, ''>, string> = {
      'under-2000': 'Under ৳2,000',
      '2000-4000': '৳2,000 – ৳4,000',
      'over-4000': 'Over ৳4,000',
    }
    chips.push({ id: 'priceBand', label: `Price: ${names[state.priceBand]}`, clear: (s) => ({ ...s, priceBand: '' }) })
  }
  if (state.feel) chips.push({ id: 'feel', label: `Texture: ${state.feel}`, clear: (s) => ({ ...s, feel: '' }) })
  if (state.scentPref) {
    chips.push({
      id: 'scentPref',
      label: state.scentPref === 'unscented' ? 'Without added fragrance' : 'Scented',
      clear: (s) => ({ ...s, scentPref: '' }),
    })
  }
  if (state.scentProfile) chips.push({ id: 'scentProfile', label: `Scent: ${state.scentProfile}`, clear: (s) => ({ ...s, scentProfile: '' }) })
  if (state.shadeFamily) chips.push({ id: 'shadeFamily', label: `Shade family: ${state.shadeFamily}`, clear: (s) => ({ ...s, shadeFamily: '' }) })
  if (state.undertone) chips.push({ id: 'undertone', label: `Undertone: ${state.undertone}`, clear: (s) => ({ ...s, undertone: '' }) })
  if (state.finish) chips.push({ id: 'finish', label: `Finish: ${state.finish}`, clear: (s) => ({ ...s, finish: '' }) })
  if (state.coverage) chips.push({ id: 'coverage', label: `Coverage: ${state.coverage}`, clear: (s) => ({ ...s, coverage: '' }) })
  if (state.format) chips.push({ id: 'format', label: `Format: ${state.format}`, clear: (s) => ({ ...s, format: '' }) })
  if (state.sizeBucket) chips.push({ id: 'sizeBucket', label: `Size: ${state.sizeBucket}`, clear: (s) => ({ ...s, sizeBucket: '' }) })
  if (state.onlyNew) chips.push({ id: 'onlyNew', label: 'New arrivals', clear: (s) => ({ ...s, onlyNew: false }) })
  if (state.onlyFeatured) chips.push({ id: 'onlyFeatured', label: 'Featured & bestsellers', clear: (s) => ({ ...s, onlyFeatured: false }) })
  if (state.minRating) chips.push({ id: 'minRating', label: `Sample rating ${state.minRating}+`, clear: (s) => ({ ...s, minRating: '' }) })
  return chips
}

export type FinderAnswers = Partial<Record<'goal' | 'category' | 'feel' | 'scent' | 'budget' | 'detail', string>>

export type FinderMatch = { product: Product; score: number; reasons: string[] }

/**
 * Transparent, deterministic catalog matching for the Beauty Finder.
 * Explains why each sample product was matched from the user's selections.
 */
export function matchBeautyFinder(answers: FinderAnswers): FinderMatch[] {
  const limit = Number(answers.detail || 4)
  const scored = products.map((product) => {
    let score = product.featured || product.bestseller ? 1 : 0
    const reasons: string[] = []

    if (answers.category && answers.category !== 'any') {
      if (product.category === answers.category) {
        score += 5
        reasons.push(`Matches your ${product.category.replace('-', ' ')} focus`)
      } else {
        score -= 4
      }
    }

    if (answers.goal) {
      const goalTags: Record<string, string[]> = {
        everyday: ['daily', 'cleanser', 'moisturizer', 'sheer', 'signature'],
        color: ['blush', 'lipstick', 'mascara', 'foundation', 'concealer', 'colour'],
        scent: ['perfume', 'eau de parfum', 'mist', 'body mist'],
        selfcare: ['mask', 'bath oil', 'body cream', 'massage tool', 'evening'],
        gift: ['gift', 'travel', 'kit', 'pouch', 'brushes'],
      }
      const hits = goalTags[answers.goal]?.filter((t) => product.tags.includes(t)) ?? []
      if (hits.length) {
        score += 4
        reasons.push(`Fits “${answers.goal === 'selfcare' ? 'self-care' : answers.goal}”`)
      }
    }

    if (answers.feel && answers.feel !== 'any') {
      if (product.feel === answers.feel) {
        score += 3
        reasons.push(`Has the ${product.texture || answers.feel} feel you picked`)
      }
    }

    if (answers.scent && answers.scent !== 'any') {
      if (answers.scent === 'unscented' && !product.scented) {
        score += 3
        reasons.push('Without added fragrance (sample attribute)')
      } else if (answers.scent === 'scented' && product.scented) {
        score += 3
        reasons.push(product.scent ? `Scented (${product.scent.family.toLowerCase()})` : 'Lightly scented')
      } else {
        score -= 2
      }
    }

    const price = fromPrice(product)
    if (answers.budget && answers.budget !== 'any') {
      const inBudget =
        (answers.budget === 'under-2000' && price < 2000) ||
        (answers.budget === '2000-4000' && price >= 2000 && price <= 4000) ||
        (answers.budget === 'over-4000' && price > 4000)
      if (inBudget) {
        score += 2
        reasons.push('Within your selected budget range')
      } else {
        score -= 2
      }
    }

    if (!reasons.length) {
      reasons.push(product.bestseller ? 'Sample catalogue bestseller' : 'Featured in the GLOSSÉ edit')
    }

    return { product, score, reasons }
  })

  return scored.sort((a, b) => b.score - a.score || (b.product.rating?.score ?? 0) - (a.product.rating?.score ?? 0)).slice(0, limit)
}
