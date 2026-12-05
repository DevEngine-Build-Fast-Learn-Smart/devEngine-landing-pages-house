import type { ImageKey } from './images.ts'
import type { CategoryId } from './products.ts'

export const categoryLabels: Record<CategoryId, string> = {
  'new-arrivals': 'New Arrivals',
  'ready-to-wear': 'Ready-to-Wear',
  outerwear: 'Outerwear',
  knitwear: 'Knitwear',
  tailoring: 'Tailoring',
  dresses: 'Dresses',
  bags: 'Bags',
  accessories: 'Accessories',
  footwear: 'Footwear',
}

/** Order of category filter chips in the shop. */
export const filterCategories: CategoryId[] = [
  'new-arrivals',
  'ready-to-wear',
  'outerwear',
  'knitwear',
  'tailoring',
  'dresses',
  'bags',
  'accessories',
  'footwear',
]

/** Shop-by-category tiles (Section 05). Each sets the shop filter and scrolls to it. */
export const categoryTiles: { id: CategoryId; title: string; image: ImageKey; note: string }[] = [
  { id: 'ready-to-wear', title: 'Ready-to-Wear', image: 'look2a', note: 'The full wardrobe' },
  { id: 'outerwear', title: 'Outerwear', image: 'coatB', note: 'Coats & layers' },
  { id: 'knitwear', title: 'Knitwear', image: 'knitB', note: 'Wool, alpaca & cashmere' },
  { id: 'tailoring', title: 'Tailoring', image: 'blazerB', note: 'Precise, never stiff' },
  { id: 'accessories', title: 'Bags & Accessories', image: 'toteB', note: 'Leather, considered' },
  { id: 'footwear', title: 'Footwear', image: 'bootsA', note: 'Grounded elegance' },
]

/** Mega-menu groups. */
export const menuGroups: { title: string; items: CategoryId[] }[] = [
  { title: 'Ready-to-Wear', items: ['new-arrivals', 'outerwear', 'knitwear', 'tailoring', 'dresses'] },
  { title: 'Accessories', items: ['bags', 'accessories', 'footwear'] },
]
