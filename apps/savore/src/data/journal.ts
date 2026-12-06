import type { ImageAsset } from '../components/ui/Picture.tsx'
import { images } from './images.ts'

/** "Notes from the kitchen" — short, original editorial pieces for a fictional restaurant. */
export interface Article {
  id: string
  title: string
  category: string
  readingTime: string
  excerpt: string
  image: ImageAsset
  body: readonly string[]
}

export const articles: readonly Article[] = [
  {
    id: 'seasonal-ingredients',
    title: 'The Poetry of Seasonal Ingredients',
    category: 'Ingredients',
    readingTime: '4 min read',
    excerpt: 'Why a menu that changes with the weeks tastes more alive than one that stays the same all year.',
    image: images.ingHerbs,
    body: [
      'A season is not a date on a calendar; it is a window. Tomatoes arrive pale and watery, then for a few weeks they are extraordinary, then they fade again. Cooking with the season means watching for that window and building a plate around it.',
      'It also means accepting change. A dish that works beautifully in early summer may need a different acid, a different herb or a different temperature a month later, simply because the ingredient itself has moved on.',
      'For the guest, the reward is a menu that feels present: food that tastes of now, rather than of a recipe written long ago.',
    ],
  },
  {
    id: 'texture-temperature',
    title: 'A Study in Texture and Temperature',
    category: 'Technique',
    readingTime: '5 min read',
    excerpt: 'Crisp against soft, warm against cool — the quiet contrasts that make a plate memorable.',
    image: images.dishSeaBream,
    body: [
      'Flavour gets most of the attention, but texture and temperature are what make a dish feel complete. A silky purée needs something crisp beside it; a warm sauce feels more vivid next to something cool.',
      'In a tasting journey these contrasts also pace the evening. A chilled course after a rich one resets the palate; a warm broth after something raw brings comfort.',
      'The goal is never novelty for its own sake. It is balance — the sense that every element on the plate has a reason to be there.',
    ],
  },
  {
    id: 'art-of-tasting-journey',
    title: 'The Art of a Tasting Journey',
    category: 'Experience',
    readingTime: '6 min read',
    excerpt: 'How a sequence of small courses can tell a story with a beginning, a middle and an end.',
    image: images.gallery1,
    body: [
      'A tasting journey is closer to music than to a meal. It needs an opening that invites you in, a build of intensity, a moment of rest and a closing that lingers.',
      'That shape guides every decision: portion size, the order of richness, where acidity appears, when the bread arrives and how long the pauses between courses should be.',
      'Done well, guests rarely notice the structure. They simply feel that the evening flowed — and remember it as a whole rather than as a list of dishes.',
    ],
  },
  {
    id: 'flavor-memory',
    title: 'Flavor, Memory, and Imagination',
    category: 'Philosophy',
    readingTime: '4 min read',
    excerpt: 'The most moving dishes often feel familiar and surprising at the same time.',
    image: images.journal2,
    body: [
      'Taste is closely tied to memory. A single aroma can bring back a kitchen, a season or a person. Many of the most affecting dishes begin from something familiar — a tomato, a peach, a roast — and then look at it from a new angle.',
      'Imagination enters when that familiar flavour is placed in a new form: a clear broth that tastes intensely of tomato, or a granita that carries the scent of a herb garden.',
      'The aim is recognition followed by wonder — the feeling of meeting something you know as if for the first time.',
    ],
  },
  {
    id: 'thoughtful-presentation',
    title: 'The Beauty of Thoughtful Presentation',
    category: 'Craft',
    readingTime: '3 min read',
    excerpt: 'Plating is not decoration. It is a way of guiding how a dish is eaten and remembered.',
    image: images.journal1,
    body: [
      'A well-plated dish tells you how to eat it. Height, negative space and the placement of a sauce all suggest where to begin and what belongs together on the fork.',
      'Restraint matters more than abundance. A few carefully chosen elements, given room to breathe, are almost always more beautiful than a crowded plate.',
      'The ceramics, the light and even the angle at which the plate is set down are part of the composition — small choices that, together, make a moment feel considered.',
    ],
  },
]

export const faqs = [
  {
    q: 'Is SAVORÉ a real restaurant?',
    a: 'No. SAVORÉ is a fictional fine-dining concept created by DevEngine to demonstrate a restaurant website design. There is no physical venue, kitchen or team behind it.',
  },
  {
    q: 'Can I actually book a table here?',
    a: 'No. The reservation form is a demonstration: it validates your details and prepares a preview, but nothing is booked, stored or transmitted. A real restaurant would connect this form to its own reservation system.',
  },
  {
    q: 'Are the menu prices real?',
    a: 'No. All prices are illustrative demonstration figures. They show how a menu could be presented and do not represent an actual offer.',
  },
  {
    q: 'How are dietary requirements handled?',
    a: 'The menu shows example dietary markers and allergen notes, and the reservation preview includes a field for requirements. In a real restaurant, guests should always confirm ingredients and preparation directly with the team.',
  },
  {
    q: 'Is there a vegetarian or vegan tasting journey?',
    a: 'The concept includes an illustrative Garden Journey that is fully vegetarian, with a vegan version described as available on request. Use the menu filters to explore vegetarian and vegan dishes.',
  },
  {
    q: 'Is there a non-alcoholic pairing?',
    a: 'Yes — in the concept, the Garden Pairing of infusions, ferments and teas is presented alongside the Cellar Pairing with equal weight. No beverages are sold through this website.',
  },
  {
    q: 'Can I arrange private dining or an event?',
    a: 'The page demonstrates how private dining, celebrations, a chef’s table and events could be presented. Choosing “Private dining inquiry” in the reservation form prepares a preview only; capacities shown are illustrative.',
  },
  {
    q: 'Where is SAVORÉ located?',
    a: 'SAVORÉ has no address because it does not exist. The interior photography is licensed stock imagery used to illustrate the atmosphere of the concept.',
  },
  {
    q: 'Can I use this design for my own restaurant?',
    a: 'This design is an original DevEngine concept. To purchase it or obtain commercial usage rights, follow the licensing link in the footer or contact the DevEngine team.',
  },
] as const
