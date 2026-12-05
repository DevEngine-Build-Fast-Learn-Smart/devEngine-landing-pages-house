import type { DestinationId, Environment } from './destinations.ts'
import type { ImageKey } from './images.ts'

/**
 * AEROLUX collection — six fictional, conceptual properties for a website demonstration.
 * Prices are illustrative sample values in USD. Nothing here represents real availability.
 */
export type PropertyType = 'private-island' | 'beachfront' | 'mountain' | 'boutique' | 'wellness'
export type ExperienceId = 'private' | 'wellness' | 'culinary' | 'culture' | 'adventure'
export type TravelStyle = 'restorative' | 'ocean' | 'culture' | 'adventure' | 'romance'

export interface Property {
  id: string
  name: string
  destinationId: DestinationId
  country: string
  region: string
  category: string
  types: PropertyType[]
  experiences: ExperienceId[]
  styles: TravelStyle[]
  environment: Environment
  shortDescription: string
  description: string[]
  accommodation: string
  rooms: string
  maxGuests: number
  /** Illustrative starting nightly rate, USD. */
  priceFrom: number
  images: { key: ImageKey; caption: string }[]
  amenities: string[]
  highlights: string[]
  architecture: string
  checkIn: string
  checkOut: string
  featuredRank: number
  status: 'Conceptual property'
}

export const typeLabels: Record<PropertyType, string> = {
  'private-island': 'Private Islands',
  beachfront: 'Beachfront Escapes',
  mountain: 'Mountain Retreats',
  boutique: 'Boutique Stays',
  wellness: 'Wellness Retreats',
}

export const experienceLabels: Record<ExperienceId, string> = {
  private: 'Private Escapes',
  wellness: 'Wellness & Reconnection',
  culinary: 'Culinary Journeys',
  culture: 'Culture & Discovery',
  adventure: 'Adventure & Nature',
}

export const styleLabels: Record<TravelStyle, string> = {
  restorative: 'Quiet & Restorative',
  ocean: 'Ocean & Island',
  culture: 'Culture & Discovery',
  adventure: 'Nature & Adventure',
  romance: 'Romance & Privacy',
}

export const properties: Property[] = [
  {
    id: 'azure-cay',
    name: 'Azure Cay Private Island',
    destinationId: 'maldives',
    country: 'Maldives',
    region: 'Indian Ocean',
    category: 'Private island',
    types: ['private-island', 'beachfront', 'wellness'],
    experiences: ['private', 'wellness', 'adventure'],
    styles: ['ocean', 'romance', 'restorative'],
    environment: 'ocean',
    shortDescription: 'A private island of overwater villas, wrapped in a lagoon of every possible blue.',
    description: [
      'Azure Cay imagines a whole island given over to a handful of villas. Timber walkways reach across the lagoon, each one ending in a private deck, a pool that meets the horizon and steps that lead straight into the water.',
      'Inside, the palette is sand, linen and pale wood, so the view does all the talking. Mornings begin with the reef; evenings close with dinner on the sandbank and a sky full of stars.',
    ],
    accommodation: 'Overwater and beach villas',
    rooms: 'Villas with one or two bedrooms',
    maxGuests: 4,
    priceFrom: 3200,
    images: [
      { key: 'azure1', caption: 'Overwater villas across the lagoon' },
      { key: 'azure2', caption: 'A villa bedroom open to the ocean' },
      { key: 'azure3', caption: 'Deck, water and evening light' },
    ],
    amenities: ['Private pool', 'Overwater deck', 'Lagoon access', 'In-villa dining', 'Spa pavilion', 'Snorkel equipment'],
    highlights: ['Sandbank dinners under the stars', 'House reef a few steps from the villa', 'Sunrise and sunset villa orientations'],
    architecture: 'Low timber pavilions on stilts, thatched roofs and deep shaded decks — architecture that sits lightly above the water.',
    checkIn: 'Check-in from 14:00',
    checkOut: 'Check-out by 12:00',
    featuredRank: 1,
    status: 'Conceptual property',
  },
  {
    id: 'casa-solenne',
    name: 'Casa Solenne',
    destinationId: 'amalfi',
    country: 'Italy',
    region: 'Campania',
    category: 'Cliffside boutique hotel',
    types: ['boutique', 'beachfront'],
    experiences: ['culinary', 'culture', 'private'],
    styles: ['romance', 'culture'],
    environment: 'coast',
    shortDescription: 'Terraced suites above the sea, with lemon groves, long lunches and Mediterranean light.',
    description: [
      'Casa Solenne is imagined as a former family villa stepped into the cliffside, its terraces cascading toward the water. Every suite opens to the sea; every terrace catches the late-afternoon sun.',
      'Cream walls, terracotta floors and hand-painted details set a quietly joyful tone. The kitchen follows the market and the seasons, and the table is always laid outdoors.',
    ],
    accommodation: 'Sea-view suites and terrace rooms',
    rooms: 'Suites with private terraces',
    maxGuests: 3,
    priceFrom: 1450,
    images: [
      { key: 'casa1', caption: 'Terraces stepping down to the sea' },
      { key: 'casa2', caption: 'A long table under lime-washed walls' },
      { key: 'casa3', caption: 'A table laid for a long lunch' },
    ],
    amenities: ['Sea-view terrace', 'Cliffside pool', 'Garden restaurant', 'Boat excursions', 'Lemon grove', 'Concierge'],
    highlights: ['Cooking sessions with regional produce', 'Private boat days along the coast', 'Terraces for golden-hour aperitivo'],
    architecture: 'Whitewashed terraces, vaulted ceilings and ceramic tiles, following the curve of the cliff.',
    checkIn: 'Check-in from 15:00',
    checkOut: 'Check-out by 11:00',
    featuredRank: 2,
    status: 'Conceptual property',
  },
  {
    id: 'sereia-cove',
    name: 'Sereia Cove',
    destinationId: 'bali',
    country: 'Indonesia',
    region: 'Bali',
    category: 'Tropical wellness retreat',
    types: ['wellness', 'beachfront'],
    experiences: ['wellness', 'adventure', 'culture'],
    styles: ['restorative', 'adventure'],
    environment: 'jungle',
    shortDescription: 'Pool villas in the greenery above a quiet cove, built from stone, timber and air.',
    description: [
      'Sereia Cove imagines a retreat where the jungle meets the sea. Villas are open pavilions of stone and timber, each with its own pool and a canopy of palms.',
      'Days follow a gentle rhythm: movement at sunrise, a swim in the cove, treatments inspired by local botanicals and evenings lit by lanterns.',
    ],
    accommodation: 'Jungle pool villas',
    rooms: 'Pavilion villas with one to two bedrooms',
    maxGuests: 4,
    priceFrom: 980,
    images: [
      { key: 'sereia1', caption: 'A pool villa in the greenery' },
      { key: 'sereia2', caption: 'Open-air living in natural materials' },
      { key: 'sereia3', caption: 'Stone, flowers and stillness' },
    ],
    amenities: ['Private pool', 'Open-air bathroom', 'Yoga pavilion', 'Botanical spa', 'Cove access', 'Plant-led kitchen'],
    highlights: ['Sunrise movement sessions', 'Botanical treatments', 'Walks through terraced hillsides'],
    architecture: 'Open pavilions under steep roofs, volcanic stone walls and screens that let the breeze move through.',
    checkIn: 'Check-in from 14:00',
    checkOut: 'Check-out by 12:00',
    featuredRank: 3,
    status: 'Conceptual property',
  },
  {
    id: 'alira-dunes',
    name: 'Alira Dunes',
    destinationId: 'marrakech',
    country: 'Morocco',
    region: 'Marrakech-Safi',
    category: 'Courtyard retreat',
    types: ['boutique', 'wellness'],
    experiences: ['culture', 'culinary', 'wellness'],
    styles: ['culture', 'romance'],
    environment: 'desert',
    shortDescription: 'Courtyard suites around still pools, in warm earth tones and sculptural shade.',
    description: [
      'Alira Dunes imagines a sequence of courtyards, each quieter than the last, arranged around a long still pool. Thick earthen walls keep the rooms cool; arches frame slices of sky.',
      'The interiors are textured and warm — plaster, woven textiles and brass lanterns — with a hammam-inspired spa and dinners served under the stars.',
    ],
    accommodation: 'Courtyard suites',
    rooms: 'Suites around private courtyards',
    maxGuests: 3,
    priceFrom: 1180,
    images: [
      { key: 'alira1', caption: 'A courtyard pool in the afternoon' },
      { key: 'alira2', caption: 'A lounge in earth and plaster' },
      { key: 'alira3', caption: 'Arches, lanterns and texture' },
    ],
    amenities: ['Courtyard pool', 'Hammam-inspired spa', 'Rooftop terrace', 'Courtyard dining', 'Library', 'Private guides'],
    highlights: ['Courtyard dinners by lantern light', 'Rooftop evenings', 'Craft and architecture walks'],
    architecture: 'Rammed-earth walls, deep arches and courtyards that choreograph light and shade throughout the day.',
    checkIn: 'Check-in from 15:00',
    checkOut: 'Check-out by 12:00',
    featuredRank: 4,
    status: 'Conceptual property',
  },
  {
    id: 'kiso-house',
    name: 'Kiso House',
    destinationId: 'kyoto',
    country: 'Japan',
    region: 'Kansai',
    category: 'Garden house',
    types: ['boutique', 'wellness'],
    experiences: ['culture', 'wellness', 'culinary'],
    styles: ['restorative', 'culture'],
    environment: 'garden',
    shortDescription: 'A handful of quiet rooms around a moss garden, shaped by timber, paper and light.',
    description: [
      'Kiso House imagines a small garden house of just a few rooms. Each one opens onto a veranda and a garden of moss, stone and maple, designed to be looked at slowly.',
      'Craft is everywhere: hand-planed timber, ceramics, linen and paper screens. Breakfasts are seasonal and precise; afternoons are for tea, bathing and reading.',
    ],
    accommodation: 'Garden rooms',
    rooms: 'Rooms with garden verandas',
    maxGuests: 2,
    priceFrom: 1320,
    images: [
      { key: 'kiso1', caption: 'Timber, garden and veranda' },
      { key: 'kiso2', caption: 'A calm, minimal room' },
      { key: 'kiso3', caption: 'Ceramics and quiet detail' },
    ],
    amenities: ['Garden veranda', 'Deep soaking tub', 'Tea room', 'Seasonal breakfast', 'Library', 'Bicycle loan'],
    highlights: ['Morning garden hours', 'Tea and ceramics sessions', 'Architecture walks across the city'],
    architecture: 'Low timber structures, sliding screens and deep eaves, arranged around a garden as the main room.',
    checkIn: 'Check-in from 15:00',
    checkOut: 'Check-out by 11:00',
    featuredRank: 5,
    status: 'Conceptual property',
  },
  {
    id: 'valea-lodge',
    name: 'Valea Lodge',
    destinationId: 'dolomites',
    country: 'Italy',
    region: 'South Tyrol',
    category: 'Alpine lodge',
    types: ['mountain', 'wellness'],
    experiences: ['adventure', 'wellness', 'culinary'],
    styles: ['adventure', 'restorative', 'romance'],
    environment: 'mountain',
    shortDescription: 'A contemporary timber lodge facing the peaks, with fires, saunas and endless views.',
    description: [
      'Valea Lodge imagines a contemporary lodge of timber and stone, set where the meadows meet the mountains. Wide windows turn every room into a viewpoint.',
      'Days lead outdoors — trails, snow and high meadows — and end in warmth: a wood-fired sauna, a fireplace and a kitchen rooted in alpine produce.',
    ],
    accommodation: 'Panorama suites and chalets',
    rooms: 'Suites and two-bedroom chalets',
    maxGuests: 4,
    priceFrom: 1640,
    images: [
      { key: 'valea1', caption: 'The ridges at golden hour' },
      { key: 'valea2', caption: 'Warm wood and a mountain window' },
      { key: 'valea3', caption: 'Fireside evenings' },
    ],
    amenities: ['Panoramic windows', 'Wood-fired sauna', 'Fireplace lounge', 'Ski and hiking concierge', 'Alpine kitchen', 'Outdoor hot tub'],
    highlights: ['Guided trails and snow days', 'Sauna with a view', 'Dinners rooted in alpine produce'],
    architecture: 'Larch timber, local stone and deep roofs, with glazing that frames the peaks.',
    checkIn: 'Check-in from 16:00',
    checkOut: 'Check-out by 11:00',
    featuredRank: 6,
    status: 'Conceptual property',
  },
]

export const propertyById = (id: string) => properties.find((p) => p.id === id)
