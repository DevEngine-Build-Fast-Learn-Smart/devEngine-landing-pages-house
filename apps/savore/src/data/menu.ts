import type { ImageAsset } from '../components/ui/Picture.tsx'
import { images } from './images.ts'

/**
 * The SAVORÉ menu — FICTIONAL and illustrative. Prices are demonstration figures only;
 * dietary and allergen markers are examples and must be confirmed with a real restaurant.
 */

export const categories = [
  { id: 'opening', label: 'The Opening' },
  { id: 'small', label: 'Small Plates' },
  { id: 'garden', label: 'From the Garden' },
  { id: 'seafood', label: 'Seafood' },
  { id: 'main', label: 'Main Course' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'journey', label: 'The Tasting Journey' },
  { id: 'pairings', label: 'Beverage Pairings' },
] as const

export type CategoryId = (typeof categories)[number]['id']

/** Dietary markers shown on cards. "contains-*" markers double as allergen hints. */
export const dietary = {
  vegetarian: { short: 'V', label: 'Vegetarian' },
  vegan: { short: 'VG', label: 'Vegan' },
  dairy: { short: 'D', label: 'Contains dairy' },
  nuts: { short: 'N', label: 'Contains nuts' },
  seafood: { short: 'S', label: 'Contains seafood' },
  gluten: { short: 'G', label: 'Contains gluten' },
  eggs: { short: 'E', label: 'Contains eggs' },
} as const

export type Dietary = keyof typeof dietary

/** Menu filters. "include" keeps items that carry the marker; "exclude" hides items that carry it. */
export const filters = [
  { id: 'vegetarian', label: 'Vegetarian', marker: 'vegetarian', mode: 'include' },
  { id: 'vegan', label: 'Vegan', marker: 'vegan', mode: 'include' },
  { id: 'no-seafood', label: 'No seafood', marker: 'seafood', mode: 'exclude' },
  { id: 'no-dairy', label: 'No dairy', marker: 'dairy', mode: 'exclude' },
  { id: 'no-gluten', label: 'No gluten', marker: 'gluten', mode: 'exclude' },
  { id: 'no-nuts', label: 'No nuts', marker: 'nuts', mode: 'exclude' },
] as const satisfies readonly { id: string; label: string; marker: Dietary; mode: 'include' | 'exclude' }[]

export type FilterId = (typeof filters)[number]['id']

export interface MenuItem {
  id: string
  name: string
  description: string
  /** Longer note for the dish detail dialog. */
  story: string
  category: CategoryId
  /** Illustrative demonstration price (no real menu or currency agreement implied). */
  price: number
  image: ImageAsset
  secondImage?: ImageAsset
  ingredients: readonly string[]
  dietary: readonly Dietary[]
  allergens: readonly string[]
  featured?: boolean
  seasonal?: boolean
}

export const menu: readonly MenuItem[] = [
  {
    id: 'garden-in-bloom',
    name: 'Garden in Bloom',
    description: 'Young leaves, shaved roots and edible petals over a chilled herb emulsion.',
    story:
      'The first plate of the evening is designed to wake the palate gently: cool, green and bright, with petals and tender shoots arranged as they might appear in a kitchen garden at first light.',
    category: 'opening',
    price: 18,
    image: images.dishGarden,
    ingredients: ['Seasonal leaves', 'Shaved heritage roots', 'Edible petals', 'Herb emulsion', 'Cold-pressed oil'],
    dietary: ['vegetarian', 'vegan'],
    allergens: [],
    featured: true,
    seasonal: true,
  },
  {
    id: 'smoked-tomato-consomme',
    name: 'Smoked Tomato Consommé',
    description: 'A clear, gently smoked tomato broth poured at the table over a single herb oil pearl.',
    story:
      'Ripe tomatoes are slowly clarified until only their colour and perfume remain, then lightly smoked. The result is crystal clear yet surprisingly deep, served warm in a small porcelain bowl.',
    category: 'opening',
    price: 16,
    image: images.dishConsomme,
    ingredients: ['Late-summer tomatoes', 'Light smoke', 'Basil oil', 'Sea salt'],
    dietary: ['vegetarian', 'vegan'],
    allergens: [],
    seasonal: true,
  },
  {
    id: 'forest-mushroom-tartlet',
    name: 'Forest Mushroom Tartlet',
    description: 'A thin, crisp tart shell filled with mushroom duxelles, thyme and aged cheese.',
    story:
      'A two-bite tartlet that carries the earthiness of the woods: finely chopped mushrooms cooked down with shallot and thyme, finished with a grating of aged cheese.',
    category: 'small',
    price: 19,
    image: images.dishTartlet,
    ingredients: ['Wild and cultivated mushrooms', 'Butter pastry', 'Shallot', 'Thyme', 'Aged hard cheese'],
    dietary: ['vegetarian', 'dairy', 'gluten', 'eggs'],
    allergens: ['Dairy', 'Gluten (wheat)', 'Eggs'],
  },
  {
    id: 'cured-citrus-crudo',
    name: 'Cured Citrus Crudo',
    description: 'Lightly cured fish of the day with citrus, young herbs and a bright green herb paste.',
    story:
      'Thin slices of the day’s fish are cured briefly with citrus zest and salt, then dressed at the last moment so the texture stays silky and the flavour clean.',
    category: 'small',
    price: 24,
    image: images.dishSeaBream,
    ingredients: ['Fish of the day', 'Citrus zest', 'Young herbs', 'Green herb paste', 'Olive oil'],
    dietary: ['seafood'],
    allergens: ['Fish'],
    featured: true,
  },
  {
    id: 'coastal-shellfish',
    name: 'Coastal Shellfish Composition',
    description: 'Chilled shellfish on crushed ice with a shallot mignonette and seaweed butter.',
    story:
      'A celebration of the shoreline served cold: a small selection of shellfish, a sharp shallot vinegar and a slice of seaweed butter on warm bread.',
    category: 'seafood',
    price: 34,
    image: images.dishShellfish,
    ingredients: ['Selected shellfish', 'Shallot mignonette', 'Seaweed butter', 'Lemon'],
    dietary: ['seafood', 'dairy', 'gluten'],
    allergens: ['Molluscs', 'Crustaceans', 'Dairy', 'Gluten (wheat)'],
    seasonal: true,
  },
  {
    id: 'butter-poached-lobster',
    name: 'Butter-Poached Lobster',
    description: 'Tender lobster poached in brown butter, with sweetcorn purée and a coral bisque.',
    story:
      'Lobster is poached slowly in beurre noisette so it stays sweet and tender. A purée of sweetcorn and a concentrated bisque bring warmth and depth.',
    category: 'seafood',
    price: 52,
    image: images.dishLobster,
    ingredients: ['Lobster', 'Brown butter', 'Sweetcorn', 'Shellfish bisque', 'Tarragon'],
    dietary: ['seafood', 'dairy'],
    allergens: ['Crustaceans', 'Dairy'],
    featured: true,
  },
  {
    id: 'charred-octopus',
    name: 'Charred Octopus',
    description: 'Slow-braised then flame-charred octopus over wilted greens and a saffron potato purée.',
    story:
      'Braised until meltingly tender, then finished over open flame for a lightly blistered edge. Wilted greens and a golden saffron purée keep it grounded and generous.',
    category: 'seafood',
    price: 36,
    image: images.dishOctopus,
    ingredients: ['Octopus', 'Saffron', 'Potato', 'Seasonal greens', 'Lemon'],
    dietary: ['seafood'],
    allergens: ['Molluscs'],
  },
  {
    id: 'seabass-fennel-citrus',
    name: 'Seabass, Fennel & Citrus',
    description: 'Crisp-skinned seabass, soft braised fennel and leeks, and a warm citrus beurre blanc.',
    story:
      'A study in balance: the gentle richness of seabass, the soft anise of slow-braised fennel and a butter sauce brightened with citrus.',
    category: 'seafood',
    price: 42,
    image: images.dishSeabass,
    ingredients: ['Seabass', 'Fennel', 'Citrus beurre blanc', 'Dill'],
    dietary: ['seafood', 'dairy'],
    allergens: ['Fish', 'Dairy'],
  },
  {
    id: 'heritage-poultry',
    name: 'Heritage Poultry',
    description: 'Roasted duck breast, crisp kale, a golden potato rösti and glazed roots.',
    story:
      'A classic treated with patience: the duck is roasted on the bone, rested and carved, then served with a crisp rösti, glazed roots and a jus reduced over many hours.',
    category: 'main',
    price: 46,
    image: images.dishPoultry,
    ingredients: ['Duck breast', 'Kale', 'Potato rösti', 'Glazed roots', 'Roasting jus'],
    dietary: ['dairy'],
    allergens: ['Dairy', 'Celery'],
  },
  {
    id: 'wild-mushroom-grain',
    name: 'Wild Mushroom & Woodland Grain',
    description: 'Creamy slow-cooked grains, roasted wild mushrooms, parsley and a toasted hazelnut crumb.',
    story:
      'A warm, comforting plate built on texture: creamy grains, deeply roasted mushrooms and a scattering of toasted hazelnuts for crunch.',
    category: 'garden',
    price: 34,
    image: images.dishGrain,
    ingredients: ['Heritage grains', 'Roasted mushrooms', 'Hazelnut', 'Aged cheese', 'Herbs'],
    dietary: ['vegetarian', 'dairy', 'nuts', 'gluten'],
    allergens: ['Dairy', 'Tree nuts (hazelnut)', 'Gluten (spelt)'],
  },
  {
    id: 'aged-beef',
    name: 'Aged Beef',
    description: 'Dry-aged beef cooked over embers, bitter leaves and a glossy bone-marrow jus.',
    story:
      'The centrepiece of the savoury courses: beef aged for depth of flavour, cooked over embers, rested, and served simply with bitter leaves and a glossy jus.',
    category: 'main',
    price: 64,
    image: images.dishBeef,
    secondImage: images.kitchenFlame,
    ingredients: ['Dry-aged beef', 'Bitter leaves', 'Bone-marrow jus', 'Shallot', 'Butter'],
    dietary: ['dairy'],
    allergens: ['Dairy', 'Celery', 'Sulphites'],
    featured: true,
  },
  {
    id: 'seasonal-vegetable',
    name: 'Seasonal Vegetable Composition',
    description: 'Roasted, pickled and raw vegetables of the moment with a smoked seed dressing.',
    story:
      'The garden at its most generous: one vegetable family prepared several ways, so that sweetness, acidity and freshness meet on a single plate.',
    category: 'garden',
    price: 30,
    image: images.dishVegetable,
    ingredients: ['Seasonal vegetables', 'Pickling liquor', 'Smoked seeds', 'Herb oil'],
    dietary: ['vegetarian', 'vegan'],
    allergens: ['Sesame'],
    seasonal: true,
  },
  {
    id: 'dark-chocolate-hazelnut',
    name: 'Dark Chocolate & Hazelnut',
    description: 'A dense dark-chocolate cake, hazelnut cream, a cherry and a whisper of sea salt.',
    story:
      'A dessert for those who like depth over sweetness: a dense dark-chocolate cake, a soft hazelnut cream and a touch of salt to lengthen the finish.',
    category: 'desserts',
    price: 18,
    image: images.dishChocolate,
    ingredients: ['Dark chocolate', 'Hazelnut cream', 'Cherry', 'Sea salt'],
    dietary: ['vegetarian', 'dairy', 'nuts', 'eggs'],
    allergens: ['Dairy', 'Tree nuts (hazelnut)', 'Eggs', 'Soy'],
    featured: true,
  },
  {
    id: 'white-peach-vanilla-thyme',
    name: 'White Peach, Vanilla & Thyme',
    description: 'White peach sorbet, a burnt vanilla custard, a thin thyme tuile and garden flowers.',
    story:
      'Light and perfumed: a sorbet of ripe white peach, a vanilla custard with a caramelised top and a delicate tuile scented with thyme.',
    category: 'desserts',
    price: 17,
    image: images.dishPeach,
    ingredients: ['White peach', 'Vanilla', 'Cream', 'Thyme', 'Edible flowers'],
    dietary: ['vegetarian', 'dairy', 'gluten', 'eggs'],
    allergens: ['Dairy', 'Gluten (wheat)', 'Eggs'],
    seasonal: true,
  },
  {
    id: 'citrus-blossom',
    name: 'Citrus Blossom',
    description: 'A sharp lemon tart crowned with citrus slices and the first summer berries.',
    story:
      'A bright interlude between savoury and sweet: a thin, crisp shell, a sharp lemon cream brushed with blossom syrup and a scattering of berries.',
    category: 'desserts',
    price: 14,
    image: images.dishCitrus,
    ingredients: ['Lemon', 'Blossom syrup', 'Summer berries', 'Butter pastry'],
    dietary: ['vegetarian', 'dairy', 'gluten', 'eggs'],
    allergens: ['Dairy', 'Gluten (wheat)', 'Eggs'],
  },
  {
    id: 'the-last-impression',
    name: 'The Last Impression',
    description: 'Small layered squares of chocolate and pistachio to close the evening, with coffee or tea.',
    story:
      'The final gesture: a few small layered sweets of dark chocolate and pistachio, designed to linger with the conversation.',
    category: 'desserts',
    price: 12,
    image: images.dishLast,
    ingredients: ['Dark chocolate', 'Pistachio', 'Almond', 'Butter'],
    dietary: ['vegetarian', 'dairy', 'nuts', 'gluten', 'eggs'],
    allergens: ['Dairy', 'Tree nuts (pistachio, almond)', 'Gluten (wheat)', 'Eggs'],
  },
  {
    id: 'savore-journey',
    name: 'The SAVORÉ Journey',
    description: 'Eight courses that move from garden to sea to hearth, composed around the season.',
    story:
      'Our complete tasting experience: a sequence of eight courses served at an unhurried pace. It is a conceptual journey — the composition shown on this page is illustrative and would change with the season.',
    category: 'journey',
    price: 165,
    image: images.gallery1,
    secondImage: images.dishLobster,
    ingredients: ['Eight seasonal courses', 'Bread and cultured butter', 'Petits fours'],
    dietary: ['seafood', 'dairy', 'gluten', 'nuts', 'eggs'],
    allergens: ['Fish', 'Crustaceans', 'Dairy', 'Gluten', 'Tree nuts', 'Eggs'],
    featured: true,
  },
  {
    id: 'garden-journey',
    name: 'The Garden Journey',
    description: 'A fully vegetarian tasting sequence, with a vegan version available on request.',
    story:
      'The same pacing and care as the SAVORÉ Journey, composed entirely from the garden. In a real restaurant, a vegan version would be agreed in advance.',
    category: 'journey',
    price: 140,
    image: images.gallery2,
    ingredients: ['Seven seasonal vegetable courses', 'Bread and olive oil', 'Petits fours'],
    dietary: ['vegetarian', 'dairy', 'gluten', 'nuts'],
    allergens: ['Dairy', 'Gluten', 'Tree nuts'],
  },
  {
    id: 'wine-pairing',
    name: 'Cellar Pairing',
    description: 'A glass chosen for each course of the tasting journey, from crisp whites to aged reds.',
    story:
      'A pairing that follows the menu’s arc: mineral and bright at the start, deeper and more structured as the courses build. Illustrative only — this concept does not sell or ship beverages.',
    category: 'pairings',
    price: 95,
    image: images.bevWine,
    ingredients: ['Sparkling', 'White', 'Orange', 'Red', 'Dessert wine'],
    dietary: [],
    allergens: ['Sulphites'],
  },
  {
    id: 'garden-pairing',
    name: 'Garden Pairing (non-alcoholic)',
    description: 'House infusions, ferments and cold-brewed teas composed course by course.',
    story:
      'Given the same attention as the cellar pairing: clarified juices, gentle ferments and teas brewed to echo each course without alcohol.',
    category: 'pairings',
    price: 65,
    image: images.bevTea,
    ingredients: ['Cold-brewed teas', 'Clarified juices', 'House ferments', 'Botanical infusions'],
    dietary: ['vegetarian', 'vegan'],
    allergens: [],
  },
]

export const formatPrice = (value: number) => `$${value}`
