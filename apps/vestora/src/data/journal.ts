import type { ImageKey } from './images.ts'

/** Fictional editorial articles — perspective on design and living, never investment or market advice. */
export interface Article {
  id: string
  title: string
  category: string
  minutes: number
  excerpt: string
  image: ImageKey
  body: readonly string[]
}

export const articles: readonly Article[] = [
  {
    id: 'modern-living',
    title: 'The Architecture of Modern Living',
    category: 'Architecture',
    minutes: 5,
    excerpt: 'How contemporary homes are being shaped less by style and more by the rhythms of daily life.',
    image: 'journalModernLiving',
    body: [
      'Modern living is often described through materials and forms, yet the most meaningful shifts are quieter. Homes are increasingly planned around how people actually spend their days: working, gathering, retreating and resting, often within the same few rooms.',
      'This has encouraged plans that are open where they need to be and enclosed where they should be. A kitchen becomes the social centre; a small study gains a door; a corridor widens into a place to pause by a window.',
      'The result is architecture that feels less like a statement and more like a well-made frame for ordinary moments — which, over time, is what a home is mostly made of.',
    ],
  },
  {
    id: 'space-planning',
    title: 'Why Thoughtful Space Planning Matters',
    category: 'Planning',
    minutes: 4,
    excerpt: 'The quiet discipline of arranging rooms, and why a good plan is felt long before it is noticed.',
    image: 'journalSpacePlanning',
    body: [
      'A floor plan is a set of decisions about movement, privacy and light. Where the entrance sits, how far the kitchen is from the dining table, which rooms receive morning sun — each choice shapes how a home feels to live in.',
      'Good planning rarely draws attention to itself. It shows up as a hallway that never feels cramped, storage exactly where it is needed, or a bedroom that stays quiet when the rest of the house is busy.',
      'When reviewing any plan, it helps to walk through an ordinary day in your mind. The plan that supports that day gracefully is usually the right one.',
    ],
  },
  {
    id: 'residential-design',
    title: 'A Study in Contemporary Residential Design',
    category: 'Design',
    minutes: 6,
    excerpt: 'Restraint, proportion and material honesty — the principles behind homes that age well.',
    image: 'journalResidentialDesign',
    body: [
      'Contemporary residential design is at its best when it is restrained. Fewer materials, carefully proportioned openings and a limited palette allow light and landscape to become part of the architecture.',
      'Material honesty matters too: timber that looks and feels like timber, stone that is allowed to weather, plaster that holds the marks of the hand. These surfaces gain character with time rather than losing it.',
      'Proportion ties it together. The relationship between ceiling height, window size and room width is what makes a space feel calm — often more than any single design gesture.',
    ],
  },
  {
    id: 'light-and-living',
    title: 'The Relationship Between Light and Living',
    category: 'Light',
    minutes: 4,
    excerpt: 'Daylight is the most important material in any home. Here is how architects shape it.',
    image: 'journalLight',
    body: [
      'Light changes everything about a room: its apparent size, its colour, its mood through the day. Architects think of daylight as a material to be shaped rather than simply admitted.',
      'Deep window reveals soften harsh sun. High windows bring light far into a plan. Courtyards and light wells allow even compact homes to feel connected to the sky.',
      'At night, the same thinking applies in reverse — layered, low and warm lighting that lets a home settle into evening.',
    ],
  },
  {
    id: 'residential-landscape',
    title: 'Understanding the New Residential Landscape',
    category: 'Perspective',
    minutes: 5,
    excerpt: 'Shared gardens, planted terraces and walkable streets are redefining what a neighbourhood offers.',
    image: 'journalLandscape',
    body: [
      'Residential design increasingly extends beyond the front door. Shared gardens, planted terraces and quiet courtyards are treated as part of the home rather than an afterthought.',
      'This reflects a broader interest in landscape as infrastructure — trees for shade, planting for biodiversity, outdoor rooms for community.',
      'For anyone exploring a new home, it is worth looking at the spaces between buildings as carefully as the rooms inside them. They shape daily life just as much.',
    ],
  },
  {
    id: 'way-we-live',
    title: 'Designing for the Way We Live Today',
    category: 'Living',
    minutes: 4,
    excerpt: 'Flexible rooms, generous storage and places to gather — the essentials of a home that adapts.',
    image: 'journalWayWeLive',
    body: [
      'The way people live continues to change, and homes are adapting. Rooms that can shift between uses — a guest room that becomes a studio, a dining table that becomes a desk — are increasingly valued.',
      'Storage, often overlooked, makes this flexibility possible. When everything has its place, rooms stay calm and adaptable.',
      'Above all, homes are places to gather. Generous kitchens, outdoor tables and comfortable living rooms remain the heart of residential design, however much else evolves.',
    ],
  },
]
