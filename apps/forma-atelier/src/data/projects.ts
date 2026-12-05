import type { ImageKey } from './images.ts'

/**
 * Conceptual portfolio. These are fictional design studies for a showcase studio:
 * no client, construction or award claims are made.
 */
export interface Project {
  id: string
  number: string
  title: string
  category: string
  location: string
  status: string
  summary: string
  description: string[]
  image: ImageKey
  gallery: ImageKey[]
  facts: { label: string; value: string }[]
  /** If set, the card links to an on-page case study instead of opening the dialog. */
  caseStudy?: string
}

export const projects: Project[] = [
  {
    id: 'solstice',
    number: '01',
    title: 'The Solstice Residence',
    category: 'Private residence',
    location: 'Coastal hillside, southern Europe',
    status: 'Concept study',
    summary: 'A house organised around the sun’s annual arc.',
    description: [
      'Deep stone loggias temper the summer sun while a long clerestory traces the low winter light across the living hall. The plan steps down the hillside in three terraces, each with its own garden and its own hour of the day.',
      'The pool is set as a still plane between house and horizon — less a feature than a mirror for the evening sky.',
    ],
    image: 'solstice',
    gallery: ['solstice', 'interiorExtra'],
    facts: [
      { label: 'Typology', value: 'Hillside residence' },
      { label: 'Materials', value: 'Limestone, oak, lime plaster' },
      { label: 'Status', value: 'Conceptual design' },
    ],
  },
  {
    id: 'aurelia',
    number: '02',
    title: 'Casa Aurelia',
    category: 'Courtyard house',
    location: 'Mediterranean island',
    status: 'Concept study',
    summary: 'Lime-washed walls folded around a shaded patio.',
    description: [
      'Casa Aurelia turns its back to the road and its face to a single courtyard, planted around an existing olive tree. Every room opens to the patio; none opens to the street.',
      'Thick walls, small deep windows and a vaulted gallery keep the interior cool through the summer, while the courtyard gathers light and sound like a room without a roof.',
    ],
    image: 'aurelia',
    gallery: ['aurelia', 'hero'],
    facts: [
      { label: 'Typology', value: 'Courtyard residence' },
      { label: 'Materials', value: 'Lime render, terracotta, local stone' },
      { label: 'Status', value: 'Conceptual design' },
    ],
  },
  {
    id: 'horizon',
    number: '03',
    title: 'The Quiet Horizon',
    category: 'Landscape residence',
    location: 'Open coastal plateau',
    status: 'Concept study',
    summary: 'A single horizontal line drawn across the land.',
    description: [],
    image: 'horizon',
    gallery: [],
    facts: [],
    caseStudy: 'featured',
  },
  {
    id: 'monolith',
    number: '04',
    title: 'Monolith House',
    category: 'Sculptural residence',
    location: 'Upland valley',
    status: 'Concept study',
    summary: 'One mass, carved rather than assembled.',
    description: [
      'Monolith House is conceived as a single mineral volume — thick rendered concrete, hollowed out from within. Three deliberate cuts bring light inside — each one framing a single, specific view of the valley.',
      'Inside, the hardness of the shell gives way to oak, wool and linen, so that the house feels protective from outside and soft within.',
    ],
    image: 'monolith',
    gallery: ['monolith', 'bathroom'],
    facts: [
      { label: 'Typology', value: 'Upland residence' },
      { label: 'Materials', value: 'Rendered concrete, oak, wool' },
      { label: 'Status', value: 'Conceptual design' },
    ],
  },
]
