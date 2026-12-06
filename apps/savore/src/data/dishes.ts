import type { ImageAsset } from '../components/ui/Picture.tsx'
import { images } from './images.ts'

/**
 * THE SAVORÉ JOURNEY — a conceptual eight-course tasting sequence.
 * Illustrative only: a real kitchen would change it with the season.
 */
export interface Course {
  number: string
  name: string
  moment: string
  description: string
  ingredient: string
  image: ImageAsset
  /** Menu item this course is drawn from (opens the dish detail). */
  dishId: string
  pairing: { cellar: string; garden: string }
}

export const journey: readonly Course[] = [
  {
    number: '01',
    name: 'Garden in Bloom',
    moment: 'The Awakening',
    description: 'Cool leaves, petals and a herb emulsion — the evening begins quietly, with freshness and colour.',
    ingredient: 'Young leaves & edible petals',
    image: images.dishGarden,
    dishId: 'garden-in-bloom',
    pairing: { cellar: 'Mineral sparkling wine', garden: 'Elderflower & green-tea spritz' },
  },
  {
    number: '02',
    name: 'Smoked Tomato Consommé',
    moment: 'The Clarity',
    description: 'A crystal-clear broth that tastes of high summer, poured warm at the table.',
    ingredient: 'Late-summer tomatoes',
    image: images.dishConsomme,
    dishId: 'smoked-tomato-consomme',
    pairing: { cellar: 'Dry fino-style aperitif', garden: 'Tomato water & basil tonic' },
  },
  {
    number: '03',
    name: 'Forest Mushroom Tartlet',
    moment: 'The Earth',
    description: 'Two crisp bites carrying the depth of the woods — mushroom, thyme and aged cheese.',
    ingredient: 'Wild mushrooms',
    image: images.dishTartlet,
    dishId: 'forest-mushroom-tartlet',
    pairing: { cellar: 'Textured skin-contact white', garden: 'Roasted barley & mushroom tea' },
  },
  {
    number: '04',
    name: 'Cured Citrus Crudo',
    moment: 'The Shore',
    description: 'Silky cured fish brightened with citrus and a vivid green herb paste.',
    ingredient: 'Fish of the day & citrus',
    image: images.dishSeaBream,
    dishId: 'cured-citrus-crudo',
    pairing: { cellar: 'Saline coastal white', garden: 'Cucumber, yuzu & sea-herb soda' },
  },
  {
    number: '05',
    name: 'Butter-Poached Lobster',
    moment: 'The Depth',
    description: 'Sweet lobster, brown butter and a concentrated bisque — the richest moment of the sea.',
    ingredient: 'Lobster & brown butter',
    image: images.dishLobster,
    dishId: 'butter-poached-lobster',
    pairing: { cellar: 'Barrel-aged chardonnay', garden: 'Smoked apple & chamomile infusion' },
  },
  {
    number: '06',
    name: 'Aged Beef',
    moment: 'The Hearth',
    description: 'Cooked over embers and served simply, with bitter leaves and a glossy jus.',
    ingredient: 'Dry-aged beef',
    image: images.dishBeef,
    dishId: 'aged-beef',
    pairing: { cellar: 'Mature, structured red', garden: 'Black-cherry & cacao shrub' },
  },
  {
    number: '07',
    name: 'Citrus Blossom',
    moment: 'The Pause',
    description: 'A sharp lemon tart with summer berries — brightness before the final sweet.',
    ingredient: 'Lemon & summer berries',
    image: images.dishCitrus,
    dishId: 'citrus-blossom',
    pairing: { cellar: 'Off-dry aromatic white', garden: 'Bergamot & blossom cordial' },
  },
  {
    number: '08',
    name: 'The Last Impression',
    moment: 'The Memory',
    description: 'Small sweets and a warm cup — designed to linger with the conversation.',
    ingredient: 'Chocolate & pistachio',
    image: images.dishLast,
    dishId: 'the-last-impression',
    pairing: { cellar: 'Late-harvest dessert wine', garden: 'Roasted grain tea or coffee' },
  },
]

/** Signature dishes — ids from menu.ts, shown in a varied editorial layout. */
export const signatureIds = [
  'aged-beef',
  'garden-in-bloom',
  'butter-poached-lobster',
  'cured-citrus-crudo',
  'dark-chocolate-hazelnut',
] as const
