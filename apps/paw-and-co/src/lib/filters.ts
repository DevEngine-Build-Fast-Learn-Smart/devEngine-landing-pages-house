import type { AgeGroup, CategorySlug, PetSize, Product } from '../data/catalog.ts'

export type PetFilter = 'all' | 'Dog' | 'Cat' | 'Dog and Cat'
export type SortKey = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name-asc' | 'category'

export type CatalogQuery = {
  pet?: PetFilter
  category?: CategorySlug | 'all'
  subcategory?: string
  size?: PetSize | 'all'
  age?: AgeGroup | 'all'
  collection?: string
  availability?: 'all' | 'Sample In Stock' | 'Limited Demo'
  maxPrice?: number
  search?: string
  sort?: SortKey
}

const minPrice = (p: Product) => Math.min(...p.variants.map((v) => v.price))

export function filterCatalog(items: Product[], q: CatalogQuery): Product[] {
  let out = items.filter((p) => {
    if (q.pet && q.pet !== 'all') {
      if (q.pet === 'Dog' && p.petType !== 'Dog' && p.petType !== 'Dog and Cat') return false
      if (q.pet === 'Cat' && p.petType !== 'Cat' && p.petType !== 'Dog and Cat') return false
      if (q.pet === 'Dog and Cat' && p.petType !== 'Dog and Cat') return false
    }
    if (q.category && q.category !== 'all' && p.category !== q.category) return false
    if (q.subcategory && q.subcategory !== 'all' && p.subcategory !== q.subcategory) return false
    if (q.size && q.size !== 'all' && !p.sizes.includes(q.size)) return false
    if (q.age && q.age !== 'all' && p.ageGroup !== q.age && p.ageGroup !== 'All Stages') return false
    if (q.collection && q.collection !== 'all' && !p.collections.includes(q.collection)) return false
    if (q.availability && q.availability !== 'all' && p.availability !== q.availability) return false
    if (q.maxPrice && minPrice(p) > q.maxPrice) return false
    if (q.search && q.search.trim()) {
      const needle = q.search.trim().toLowerCase()
      const hay = [
        p.name,
        p.subtitle,
        p.subcategory,
        p.petType,
        p.shortDescription,
        p.material ?? '',
        ...p.tags,
        ...p.variants.map((v) => v.label),
      ]
        .join(' ')
        .toLowerCase()
      if (!hay.includes(needle)) return false
    }
    return true
  })

  const sort = q.sort ?? 'featured'
  out = [...out]
  if (sort === 'featured') {
    out.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) || Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)))
  } else if (sort === 'newest') {
    out.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)))
  } else if (sort === 'price-asc') {
    out.sort((a, b) => minPrice(a) - minPrice(b))
  } else if (sort === 'price-desc') {
    out.sort((a, b) => minPrice(b) - minPrice(a))
  } else if (sort === 'name-asc') {
    out.sort((a, b) => a.name.localeCompare(b.name))
  } else if (sort === 'category') {
    out.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name))
  }
  return out
}

export type FinderCriteria = {
  pet: 'Dog' | 'Cat'
  goal: 'all' | 'food-treats' | 'play' | 'comfort' | 'walk-travel' | 'grooming'
  age: AgeGroup | 'all'
  size: PetSize | 'all'
  budgetMax: number
}

export function runPetFinder(items: Product[], c: FinderCriteria): Array<{ product: Product; reasons: string[] }> {
  const goalCats: Record<FinderCriteria['goal'], CategorySlug[]> = {
    all: ['dog-food', 'cat-food', 'treats', 'toys', 'accessories', 'grooming', 'beds-home', 'travel', 'cat-litter'],
    'food-treats': ['dog-food', 'cat-food', 'treats'],
    play: ['toys', 'treats'],
    comfort: ['beds-home', 'cat-litter'],
    'walk-travel': ['accessories', 'travel'],
    grooming: ['grooming', 'cat-litter'],
  }
  const allowedCats = goalCats[c.goal]

  const matched = items
    .filter((p) => p.petType === c.pet || p.petType === 'Dog and Cat')
    .filter((p) => allowedCats.includes(p.category))
    .filter((p) => (c.size === 'all' ? true : p.sizes.includes(c.size) || p.sizes.includes('One Size')))
    .filter((p) => minPrice(p) <= c.budgetMax)

  return matched
    .sort((a, b) => {
      const aExactPet = a.petType === c.pet ? 2 : 1
      const bExactPet = b.petType === c.pet ? 2 : 1
      const aExactAge = c.age !== 'all' && a.ageGroup === c.age ? 2 : 0
      const bExactAge = c.age !== 'all' && b.ageGroup === c.age ? 2 : 0
      return bExactPet + bExactAge - (aExactPet + aExactAge)
    })
    .slice(0, 8)
    .map((product) => {
      const reasons = [`Suited for ${product.petType === 'Dog and Cat' ? `${c.pet}s & shared homes` : c.pet}`]
      if (c.size !== 'all' && product.sizes.includes(c.size)) reasons.push(`Matches ${c.size} size range`)
      if (c.age !== 'all' && product.ageGroup === c.age) reasons.push(`Tagged for ${c.age}`)
      reasons.push(`Within ৳${c.budgetMax} demo budget`)
      return { product, reasons }
    })
}
