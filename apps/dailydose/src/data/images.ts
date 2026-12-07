import { PRODUCT_PHOTO_HEIGHT } from './productDimensions.ts'

export type ImageKey =
  | 'heroMarket'
  | 'produceSpread'
  | 'bakeryBreakfast'
  | 'pantryBottles'
  | 'fruitHarvest'
  | 'greensMarket'

export type ImageAsset = {
  src: string
  width: number
  height: number
  widths: number[]
  alt: string
  focus: string
}

const PRODUCT_FOCUS: Record<string, string> = {
  'pasteurized-milk': '50% 45%',
  'shampoo-daily': '50% 45%',
  'hand-wash': '50% 50%',
  'beef-mince': '50% 50%',
  'butter-croissant': '50% 50%',
  'dish-care': '50% 50%',
  'oat-bites': '50% 55%',
}

export function productPhoto(slug: string, name?: string): ImageAsset {
  return {
    src: `images/products/${slug}`,
    width: 720,
    height: PRODUCT_PHOTO_HEIGHT[slug] ?? 540,
    widths: [360, 720],
    alt: name ? `${name} — fresh grocery studio photograph` : 'Grocery product studio photograph',
    focus: PRODUCT_FOCUS[slug] ?? '50% 50%',
  }
}

export const images: Record<ImageKey, ImageAsset> = {
  heroMarket: {
    src: 'images/editorial/hero-market',
    width: 1376,
    height: 768,
    widths: [640, 1200, 1376],
    alt: 'Woven market basket filled with leafy greens, bananas, vine tomatoes and lemons beside sourdough bread, eggs and amber glass bottles on a sunlit cream kitchen counter.',
    focus: '50% 50%',
  },
  produceSpread: {
    src: 'images/editorial/produce-spread',
    width: 1200,
    height: 896,
    widths: [480, 800, 1200],
    alt: 'Overhead daylight spread of fresh red and green apples, oranges, mangoes, red onions, vine tomatoes, carrots, cucumbers and spinach on travertine and oak.',
    focus: '50% 50%',
  },
  bakeryBreakfast: {
    src: 'images/editorial/bakery-breakfast',
    width: 624,
    height: 468,
    widths: [480, 624],
    alt: 'Morning kitchen table with crusted bakery loaf, bread knife, brown eggs tray and bananas in a woven market tote.',
    focus: '50% 55%',
  },
  pantryBottles: {
    src: 'images/editorial/pantry-bottles',
    width: 660,
    height: 540,
    widths: [480, 660],
    alt: 'Amber kitchen glass bottles with oak stopper beside a market basket of fresh tomatoes, citrus and leafy herbs.',
    focus: '50% 50%',
  },
  fruitHarvest: {
    src: 'images/editorial/fruit-harvest',
    width: 650,
    height: 780,
    widths: [480, 650],
    alt: 'Fresh crisp red apples, tart green apples, oranges, golden mangoes and red onions arranged in bright morning light.',
    focus: '50% 50%',
  },
  greensMarket: {
    src: 'images/editorial/greens-market',
    width: 680,
    height: 780,
    widths: [480, 680],
    alt: 'Fresh carrots with leafy tops, spinach leaves, heirloom tomatoes and crisp green cucumbers arranged on cool travertine stone.',
    focus: '50% 50%',
  },
}
