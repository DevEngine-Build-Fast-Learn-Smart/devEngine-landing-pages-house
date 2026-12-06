import type { ImageAsset } from '../components/ui/Picture.tsx'
import { images } from './images.ts'

/** Ingredient stories — evocative, with no sourcing, farm or certification claims. */
export const ingredients = [
  {
    title: 'The Garden',
    text: 'Leaves, herbs and blossoms chosen at their most expressive moment, then handled as little as possible.',
    image: images.ingHerbs,
  },
  {
    title: 'The Pantry',
    text: 'Spices, seeds and aromatics toasted, ground and balanced by hand to give each plate its quiet depth.',
    image: images.ingSpice,
  },
  {
    title: 'The Season',
    text: 'Citrus in winter, stone fruit in summer — the menu follows what is ripe rather than what is expected.',
    image: images.ingCitrus,
  },
] as const

/** The SAVORÉ Kitchen — no named chef, no awards. */
export const kitchenPrinciples = [
  { title: 'Curiosity', text: 'Every season begins with questions: what could this ingredient become, and what should it never lose?' },
  { title: 'Precision', text: 'Temperature, texture and timing are treated as ingredients in their own right.' },
  { title: 'Restraint', text: 'A plate is finished when nothing else needs to be added — and nothing can be taken away.' },
] as const

/** Beverage pairing styles. Cellar and non-alcoholic options are given equal weight. */
export const pairingStyles = {
  cellar: {
    title: 'Cellar Pairing',
    text: 'Glasses chosen course by course, moving from crisp and mineral to deeper, more structured wines as the evening builds.',
    notes: ['Sparkling to begin', 'Textured whites with the sea', 'Mature reds with the hearth', 'A sweet glass to close'],
    image: images.bevWine,
  },
  garden: {
    title: 'Garden Pairing',
    text: 'Non-alcoholic infusions, gentle ferments and cold-brewed teas composed with the same care as every plate.',
    notes: ['Botanical spritz to begin', 'Clarified juices with the sea', 'Smoked and roasted teas with the hearth', 'Floral cordial to close'],
    image: images.bevTea,
  },
} as const

export const spaceNotes = [
  { title: 'The Dining Room', text: 'Low, warm light and generous spacing between tables, so conversation stays your own.' },
  { title: 'The Table', text: 'Linen, hand-thrown ceramics and fine glassware — simple objects chosen to frame each course.' },
  { title: 'The Atmosphere', text: 'Quiet music, unhurried service and a room that slowly darkens as the evening unfolds.' },
] as const

export interface Experience {
  id: string
  title: string
  text: string
  capacity: string
  image: ImageAsset
}

/** Private & special experiences. Capacities are illustrative examples only. */
export const experiences: readonly Experience[] = [
  {
    id: 'private-dining',
    title: 'Private Dining',
    text: 'A separate room with its own table, a menu composed with you in advance and dedicated service throughout.',
    capacity: 'Illustrative: up to 14 guests',
    image: images.interiorPrivate,
  },
  {
    id: 'celebrations',
    title: 'Celebrations',
    text: 'Anniversaries, milestones and quiet proposals — marked with a personal touch rather than a performance.',
    capacity: 'Illustrative: 2–10 guests',
    image: images.gallery3,
  },
  {
    id: 'chefs-table',
    title: 'Chef’s Table',
    text: 'Seats facing the pass, where courses are finished in front of you and the kitchen’s rhythm becomes part of the meal.',
    capacity: 'Illustrative: up to 6 guests',
    image: images.kitchenPass,
  },
  {
    id: 'seasonal-tasting',
    title: 'Seasonal Tasting',
    text: 'Occasional evenings dedicated to a single ingredient or season, served as a shared tasting for the whole room.',
    capacity: 'Illustrative: limited seats',
    image: images.ingCitrus,
  },
  {
    id: 'events',
    title: 'Events',
    text: 'Exclusive use of the dining room for gatherings that call for a complete, considered evening.',
    capacity: 'Illustrative: up to 48 guests',
    image: images.interiorRoom,
  },
]

/** Guest experience — five moments of an evening. */
export const guestSteps = [
  { number: '01', title: 'Arrival', text: 'A warm welcome, a quiet moment to settle and a first glass while the room comes into focus.' },
  { number: '02', title: 'Discovery', text: 'The evening’s menu is introduced, with time to talk through preferences and requirements.' },
  { number: '03', title: 'The Experience', text: 'Courses arrive at an unhurried rhythm, each introduced briefly so the food can speak.' },
  { number: '04', title: 'The Details', text: 'Glassware, temperature and timing are adjusted around you — noticed only when they are missing.' },
  { number: '05', title: 'The Memory', text: 'A final sweet, a warm cup and a written note of the evening’s menu to take with you.' },
] as const

export interface GalleryItem {
  image: ImageAsset
  caption: string
  shape: 'tall' | 'wide' | 'square'
}

/** "The Table" gallery — opens in the lightbox. */
export const gallery: readonly GalleryItem[] = [
  { image: images.gallery1, caption: 'A course arriving at the table', shape: 'tall' },
  { image: images.interiorTable, caption: 'The table, set for the evening', shape: 'wide' },
  { image: images.dishShellfish, caption: 'From the shore, served cold', shape: 'square' },
  { image: images.kitchenFlame, caption: 'Fire and patience in the kitchen', shape: 'square' },
  { image: images.gallery2, caption: 'Colour and texture from the garden', shape: 'wide' },
  { image: images.dishPeach, caption: 'A light, perfumed dessert', shape: 'square' },
  { image: images.gallery3, caption: 'A course, finished at the table', shape: 'wide' },
  { image: images.dishOctopus, caption: 'Charred over open flame', shape: 'square' },
]
