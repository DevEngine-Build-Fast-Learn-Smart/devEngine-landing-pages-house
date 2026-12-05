import type { DestinationId } from './destinations.ts'
import type { ImageKey } from './images.ts'
import type { ExperienceId } from './properties.ts'

export interface Experience {
  id: ExperienceId
  index: string
  title: string
  description: string
  detail: string
  destinations: DestinationId[]
  image: ImageKey
  status: 'Demonstration experience'
}

export const experiences: Experience[] = [
  {
    id: 'private',
    index: '01',
    title: 'Private Escapes',
    description: 'Secluded villas, private retreats, and peaceful destinations.',
    detail: 'For the days when the best plan is no plan at all: a villa of your own, a quiet shore and nobody else in sight.',
    destinations: ['maldives', 'amalfi'],
    image: 'expPrivate',
    status: 'Demonstration experience',
  },
  {
    id: 'wellness',
    index: '02',
    title: 'Wellness & Reconnection',
    description: 'Spa-inspired retreats, quiet environments, mindfulness, and restorative experiences.',
    detail: 'Slow mornings, natural treatments and spaces designed for rest — the kind of journey you return from lighter.',
    destinations: ['bali', 'kyoto', 'dolomites'],
    image: 'expWellness',
    status: 'Demonstration experience',
  },
  {
    id: 'culinary',
    index: '03',
    title: 'Culinary Journeys',
    description: 'Regional cuisine, curated dining concepts, and destination-inspired food experiences.',
    detail: 'Market mornings, long tables and kitchens that follow the season — tasting a place is often the best way to know it.',
    destinations: ['amalfi', 'marrakech', 'kyoto'],
    image: 'expCulinary',
    status: 'Demonstration experience',
  },
  {
    id: 'culture',
    index: '04',
    title: 'Culture & Discovery',
    description: 'Architecture, local traditions, creative communities, and meaningful cultural exploration.',
    detail: 'Craft studios, gardens and buildings that reward a closer look, explored at a pace that leaves room for curiosity.',
    destinations: ['marrakech', 'kyoto', 'bali'],
    image: 'expCulture',
    status: 'Demonstration experience',
  },
  {
    id: 'adventure',
    index: '05',
    title: 'Adventure & Nature',
    description: 'Ocean discovery, mountain exploration, outdoor activities, and immersive natural environments.',
    detail: 'Reefs, ridgelines and trails — days spent outdoors, followed by evenings of well-earned comfort.',
    destinations: ['maldives', 'dolomites', 'bali'],
    image: 'expAdventure',
    status: 'Demonstration experience',
  },
]
