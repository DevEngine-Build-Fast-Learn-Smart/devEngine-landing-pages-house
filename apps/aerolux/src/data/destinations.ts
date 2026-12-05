import type { ImageKey } from './images.ts'

export type DestinationId = 'maldives' | 'amalfi' | 'bali' | 'marrakech' | 'kyoto' | 'dolomites'
export type Environment = 'ocean' | 'coast' | 'jungle' | 'desert' | 'garden' | 'mountain'

export interface Destination {
  id: DestinationId
  index: string
  name: string
  country: string
  region: string
  /** Approximate coordinates of the region, used as an editorial label. */
  coordinates: string
  environment: Environment
  theme: string
  introduction: string
  image: ImageKey
  propertyId: string
}

export const destinations: Destination[] = [
  {
    id: 'maldives',
    index: '01',
    name: 'The Maldives',
    country: 'Maldives',
    region: 'Indian Ocean',
    coordinates: '4.17° N · 73.51° E',
    environment: 'ocean',
    theme: 'Private islands & turquoise lagoons',
    introduction:
      'Islands that seem to float between two blues. Days are measured by the tide and the light — a lagoon at dawn, a sandbank at noon, a sky that slowly turns to amber.',
    image: 'destMaldives',
    propertyId: 'azure-cay',
  },
  {
    id: 'amalfi',
    index: '02',
    name: 'Amalfi Coast',
    country: 'Italy',
    region: 'Campania',
    coordinates: '40.63° N · 14.60° E',
    environment: 'coast',
    theme: 'Cliffside terraces & Mediterranean light',
    introduction:
      'Villages stacked against the cliffs, terraces that lean toward the sea, and long lunches that become evenings. A coast of colour, citrus and conversation.',
    image: 'destAmalfi',
    propertyId: 'casa-solenne',
  },
  {
    id: 'bali',
    index: '03',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Lesser Sunda Islands',
    coordinates: '8.51° S · 115.26° E',
    environment: 'jungle',
    theme: 'Tropical retreats & living architecture',
    introduction:
      'Green on green: palms, ferns and terraced hillsides, with open pavilions built to let the breeze through. A place to slow your breathing to the rhythm of rain and birdsong.',
    image: 'destBali',
    propertyId: 'sereia-cove',
  },
  {
    id: 'marrakech',
    index: '04',
    name: 'Marrakech',
    country: 'Morocco',
    region: 'Marrakech-Safi',
    coordinates: '31.63° N · 7.99° W',
    environment: 'desert',
    theme: 'Hidden courtyards & desert tones',
    introduction:
      'Behind plain walls, a different world: shaded courtyards, still pools and the warm geometry of arches. Beyond the city, the land opens toward stone and sand.',
    image: 'destMarrakech',
    propertyId: 'alira-dunes',
  },
  {
    id: 'kyoto',
    index: '05',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Kansai',
    coordinates: '35.01° N · 135.77° E',
    environment: 'garden',
    theme: 'Quiet gardens & considered design',
    introduction:
      'Moss, timber and raked gravel; light filtered through paper. A city that rewards attention, where a single garden view can hold an entire morning.',
    image: 'destKyoto',
    propertyId: 'kiso-house',
  },
  {
    id: 'dolomites',
    index: '06',
    name: 'The Dolomites',
    country: 'Italy',
    region: 'South Tyrol & Veneto',
    coordinates: '46.54° N · 12.14° E',
    environment: 'mountain',
    theme: 'Alpine stillness & panoramic views',
    introduction:
      'Pale peaks that glow at the end of the day, meadows below and clear air everywhere. Mountain days end by the fire, in wood-lined rooms that frame the view.',
    image: 'destDolomites',
    propertyId: 'valea-lodge',
  },
]

export const destinationById = (id: string) => destinations.find((d) => d.id === id)
