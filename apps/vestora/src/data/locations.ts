import type { ImageKey } from './images.ts'

export type LocationId = 'lisbon' | 'dubai' | 'copenhagen' | 'barcelona' | 'london' | 'singapore' | 'dhaka' | 'abu-dhabi'
export type RegionId = 'europe' | 'gulf' | 'asia'

export interface Location {
  id: LocationId
  name: string
  country: string
  region: RegionId
  /** Short editorial line — character, not market data. */
  line: string
  description: string
  image: ImageKey
  /**
   * Position on the illustrative schematic map (viewBox 1000 × 580). Derived loosely from
   * longitude / latitude, then nudged apart for legibility — it is not a geographic projection.
   */
  map: { x: number; y: number }
}

export const locations: readonly Location[] = [
  {
    id: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    region: 'europe',
    line: 'Hillside light and tiled facades.',
    description:
      'A city of terraces and long views, where pale render, tiled facades and a soft Atlantic light shape the character of its homes. Courtyards and rooftops become everyday living rooms.',
    image: 'locLisbon',
    map: { x: 88, y: 212 },
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    region: 'gulf',
    line: 'Vertical living, wide horizons.',
    description:
      'Contemporary towers and low desert-modern villas sit side by side. Homes are designed around shade, glazing and terraces that open to the skyline after the heat of the day.',
    image: 'locDubai',
    map: { x: 625, y: 318 },
  },
  {
    id: 'copenhagen',
    name: 'Copenhagen',
    country: 'Denmark',
    region: 'europe',
    line: 'Brick, timber and northern light.',
    description:
      'Calm streets of brick and timber, with interiors designed to gather daylight through long seasons. Craft, restraint and comfort define the way residences are made here.',
    image: 'locCopenhagen',
    map: { x: 262, y: 68 },
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    country: 'Spain',
    region: 'europe',
    line: 'Balconies, terraces and Mediterranean air.',
    description:
      'Generous balconies, high ceilings and shaded terraces reflect a life lived partly outdoors. Between the grid of the city and the coast, homes balance heritage and openness.',
    image: 'locBarcelona',
    map: { x: 178, y: 190 },
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    region: 'europe',
    line: 'Terraces, mews and quiet squares.',
    description:
      'Period terraces and converted mews reveal contemporary interiors behind familiar brick. Compact plans are made generous through light, proportion and careful detailing.',
    image: 'locLondon',
    map: { x: 160, y: 103 },
  },
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    region: 'asia',
    line: 'Green architecture in a tropical city.',
    description:
      'Planted terraces, shaded walkways and naturally ventilated plans bring landscape into high-density living. Residences are layered with gardens at every level.',
    image: 'locSingapore',
    map: { x: 910, y: 520 },
  },
  {
    id: 'dhaka',
    name: 'Dhaka',
    country: 'Bangladesh',
    region: 'asia',
    line: 'Courtyards, brick and monsoon light.',
    description:
      'A strong tradition of brick and concrete architecture, shaped by courtyards, deep verandas and filtered light. Contemporary homes reinterpret these ideas for city living.',
    image: 'locDhaka',
    map: { x: 803, y: 342 },
  },
  {
    id: 'abu-dhabi',
    name: 'Abu Dhabi',
    country: 'United Arab Emirates',
    region: 'gulf',
    line: 'Waterfront calm and Gulf light.',
    description:
      'Low waterfront districts and island neighbourhoods favour outdoor living, broad windows and shaded terraces facing the water. A measured, unhurried pace defines its residential character.',
    image: 'locAbuDhabi',
    map: { x: 572, y: 350 },
  },
]

export const locationById = Object.fromEntries(locations.map((l) => [l.id, l])) as Record<LocationId, Location>

export const regions: readonly { id: RegionId | 'all'; label: string; view: { x: number; y: number; w: number } }[] = [
  { id: 'all', label: 'All', view: { x: 0, y: 0, w: 1000 } },
  { id: 'europe', label: 'Europe', view: { x: 10, y: 20, w: 350 } },
  { id: 'gulf', label: 'Gulf', view: { x: 480, y: 250, w: 230 } },
  { id: 'asia', label: 'Asia', view: { x: 700, y: 270, w: 300 } },
]
