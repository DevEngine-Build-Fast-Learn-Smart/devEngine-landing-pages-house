/**
 * MONOGRAPH archive — five fictional, self-initiated concept studies.
 * None of these are client commissions; no outcomes, metrics or awards are claimed.
 */

export type Discipline = 'branding' | 'digital' | 'campaigns' | 'motion'
export type ArtKey = 'kinfield' | 'openform' | 'signalearth' | 'stillhouse' | 'afterimage'

export interface CaseSection {
  heading: string
  body: string
}

export interface Project {
  id: ArtKey
  number: string
  title: string
  category: string
  disciplines: Discipline[]
  deliverables: string[]
  summary: string
  description: string
  status: 'Concept project' | 'Self-initiated study' | 'Independent visual exploration'
  year: string
  palette: { name: string; hex: string; ink?: boolean }[]
  typefaces: string
  caseStudy: CaseSection[]
}

export const disciplineLabels: Record<Discipline, string> = {
  branding: 'Branding',
  digital: 'Digital',
  campaigns: 'Campaigns',
  motion: 'Motion',
}

export const projects: Project[] = [
  {
    id: 'kinfield',
    number: '01',
    title: 'Kinfield',
    category: 'Brand Identity / Packaging / Art Direction',
    disciplines: ['branding', 'campaigns'],
    deliverables: ['Brand strategy', 'Visual identity', 'Packaging design', 'Art direction', 'Campaign imagery'],
    summary: 'A botanical personal-care brand where routine meets material.',
    description:
      'An identity for a contemporary botanical personal-care brand, built on the quiet tension between modern daily routines and the slowness of natural materials.',
    status: 'Self-initiated study',
    year: '2026',
    palette: [
      { name: 'Seed', hex: '#E9E2D2' },
      { name: 'Sage', hex: '#9AA58C' },
      { name: 'Clay', hex: '#B9714F' },
      { name: 'Root', hex: '#2E3328', ink: true },
    ],
    typefaces: 'Archivo (wide) for the wordmark, Instrument Serif for botanical names',
    caseStudy: [
      { heading: 'Context', body: 'Personal-care shelves are loud — saturated colour, oversized claims, a crowd of near-identical bottles. Kinfield imagines a brand that earns attention by doing less, and doing it with care.' },
      { heading: 'Concept', body: '“Kept close.” The products belong to the small rituals of the day, so the identity behaves like something kept on a windowsill: tactile, calm, and quietly particular.' },
      { heading: 'Creative challenge', body: 'Express “botanical” without leaves-on-everything clichés, and build a system that scales from a 30 ml dropper to a campaign wall without losing its restraint.' },
      { heading: 'Strategic approach', body: 'We positioned the brand around material honesty: every ingredient is named by its common and botanical name, set side by side — science and folklore on the same label.' },
      { heading: 'Design direction', body: 'A wide, low wordmark sits like a horizon line. A single drawn stem — the “kin mark” — changes length per product, becoming a quiet measurement system across the range.' },
      { heading: 'Identity system', body: 'Four earth tones, one grotesk in two widths, one serif for names. A strict label grid places the kin mark, ingredient pair and volume in the same positions on every format.' },
      { heading: 'Visual applications', body: 'Amber and frosted bottles, uncoated paper sleeves, refill pouches, shelf talkers and a campaign of close-up still lifes lit by morning window light.' },
      { heading: 'Final presentation', body: 'A range that reads as one family from across a room and rewards a closer look — each label a small specimen sheet.' },
    ],
  },
  {
    id: 'openform',
    number: '02',
    title: 'Open Form',
    category: 'Brand Identity / Digital Experience / Cultural Design',
    disciplines: ['branding', 'digital', 'campaigns'],
    deliverables: ['Brand identity', 'Visual system', 'Digital experience', 'Campaign graphics', 'Editorial design'],
    summary: 'A cultural institution whose identity is never finished.',
    description:
      'A flexible identity for a fictional contemporary art institution presenting exhibitions, events and experimental work — designed to change with every programme.',
    status: 'Concept project',
    year: '2026',
    palette: [
      { name: 'Gallery', hex: '#F4F4F2' },
      { name: 'Cobalt', hex: '#304CFF' },
      { name: 'Signal', hex: '#F05A3A' },
      { name: 'Black', hex: '#111111', ink: true },
    ],
    typefaces: 'Archivo across its full width range — condensed for listings, wide for posters',
    caseStudy: [
      { heading: 'Context', body: 'Cultural identities often freeze a single moment. Open Form needed a voice that could host a sculpture retrospective one month and a sound residency the next.' },
      { heading: 'Concept', body: '“The frame is open.” The logo is a modular frame that is never fully closed — each exhibition completes it differently.' },
      { heading: 'Creative challenge', body: 'Build enough structure for recognition, and enough freedom for artists and curators to feel the identity belongs to them.' },
      { heading: 'Strategic approach', body: 'A kit, not a logo: a 6 × 6 module grid, three typographic widths and two accent colours, governed by a few simple rules anyone on staff can apply.' },
      { heading: 'Design direction', body: 'Posters stretch the same typeface from condensed to wide to express each programme’s character — compressed and urgent, or expansive and slow.' },
      { heading: 'Identity system', body: 'Modular frame, variable-width type, cobalt for institution, signal orange reserved for live events. Every layout snaps to the module grid.' },
      { heading: 'Visual applications', body: 'Poster series, wayfinding, membership cards, an exhibition guide, and a digital programme where listings re-flow like the posters.' },
      { heading: 'Final presentation', body: 'An identity that looks different every season and is still unmistakably Open Form.' },
    ],
  },
  {
    id: 'signalearth',
    number: '03',
    title: 'Signal Earth',
    category: 'Brand Strategy / Digital / Visual Communication',
    disciplines: ['branding', 'digital'],
    deliverables: ['Brand positioning', 'Identity design', 'Digital experience', 'Data visualisation direction', 'Campaign assets'],
    summary: 'Making environmental data legible, and human.',
    description:
      'A fictional environmental intelligence organisation that translates complex planetary data into visual experiences people can understand and act on.',
    status: 'Independent visual exploration',
    year: '2026',
    palette: [
      { name: 'Deep', hex: '#0E1B2A', ink: true },
      { name: 'Contour', hex: '#6FA3C7' },
      { name: 'Signal', hex: '#D7F25A' },
      { name: 'Mist', hex: '#E6ECEF' },
    ],
    typefaces: 'IBM Plex Mono for data, Archivo for narrative',
    caseStudy: [
      { heading: 'Context', body: 'Climate data is abundant and abstract. Most of it arrives as dense dashboards that inform specialists and lose everyone else.' },
      { heading: 'Concept', body: '“Read the planet.” The identity treats contour lines as a language — the brand mark itself is a contour that redraws with live data.' },
      { heading: 'Creative challenge', body: 'Stay rigorous enough for scientists and clear enough for the public, without making data decorative.' },
      { heading: 'Strategic approach', body: 'Every visual begins with one sentence a reader should take away; charts are designed backwards from that sentence.' },
      { heading: 'Design direction', body: 'Deep navy ground, contour linework, and a single acid signal colour used only to mark change.' },
      { heading: 'Identity system', body: 'Contour mark, annotation style, chart grammar, mono data labels and a strict rule: one highlight per view.' },
      { heading: 'Visual applications', body: 'Interactive reports, a public data explorer, social explainers and printed field guides.' },
      { heading: 'Final presentation', body: 'A visual language where data feels observed rather than generated.' },
    ],
  },
  {
    id: 'stillhouse',
    number: '04',
    title: 'Still House',
    category: 'Brand Identity / Hospitality / Digital Experience',
    disciplines: ['branding', 'digital'],
    deliverables: ['Identity', 'Art direction', 'Website design', 'Digital experience', 'Campaign presentation'],
    summary: 'A retreat brand designed around slowness.',
    description:
      'An identity and digital experience for a fictional retreat and hospitality brand focused on thoughtful spaces, meaningful time and a slower way to travel.',
    status: 'Concept project',
    year: '2026',
    palette: [
      { name: 'Linen', hex: '#EFE8DC' },
      { name: 'Stone', hex: '#C9BBA6' },
      { name: 'Dusk', hex: '#6E6A7C' },
      { name: 'Hearth', hex: '#3B2F2A', ink: true },
    ],
    typefaces: 'Instrument Serif for the wordmark, Archivo for information',
    caseStudy: [
      { heading: 'Context', body: 'Hospitality branding often sells activity — more to see, more to do. Still House imagines a brand that sells the opposite: permission to pause.' },
      { heading: 'Concept', body: '“Room to arrive.” Generous margins, slow pacing and an arched window motif that frames each view like a held breath.' },
      { heading: 'Creative challenge', body: 'Make stillness feel premium rather than empty, and make a booking flow feel unhurried without hiding information.' },
      { heading: 'Strategic approach', body: 'The digital experience leads with time — a day, a season — rather than room types, and the identity follows the rhythm of light through a day.' },
      { heading: 'Design direction', body: 'A soft serif wordmark, a muted dusk palette, photography direction built on early and late light, and plenty of space.' },
      { heading: 'Identity system', body: 'Arch frame, serif wordmark, a time-of-day colour scale, and a typographic system with only two sizes on printed matter.' },
      { heading: 'Visual applications', body: 'Website and booking concept, room cards, environmental signage, a printed welcome journal.' },
      { heading: 'Final presentation', body: 'A brand that lowers the volume and invites a longer stay.' },
    ],
  },
  {
    id: 'afterimage',
    number: '05',
    title: 'Afterimage',
    category: 'Art Direction / Campaign / Motion / Graphic Design',
    disciplines: ['campaigns', 'motion'],
    deliverables: ['Campaign concept', 'Creative direction', 'Typography system', 'Motion identity', 'Graphic applications'],
    summary: 'A festival identity that lingers after you look away.',
    description:
      'Campaign and motion identity for a fictional independent festival of experimental music, sound and visual art.',
    status: 'Self-initiated study',
    year: '2026',
    palette: [
      { name: 'Signal', hex: '#F05A3A' },
      { name: 'Ultra', hex: '#304CFF' },
      { name: 'Flare', hex: '#FFB3C7' },
      { name: 'Night', hex: '#0B0B0D', ink: true },
    ],
    typefaces: 'Archivo distorted across width and weight in motion',
    caseStudy: [
      { heading: 'Context', body: 'Festival campaigns compete in a blur of posters and feeds. Afterimage needed an identity that registers in a glance and stays with you.' },
      { heading: 'Concept', body: '“What stays when the light is gone.” Every graphic carries a displaced echo — the visual equivalent of an afterimage on the retina.' },
      { heading: 'Creative challenge', body: 'Be vivid and experimental while keeping dates, venues and line-ups instantly readable.' },
      { heading: 'Strategic approach', body: 'Separate the two jobs: an expressive layer that moves and distorts, and an information layer that never does.' },
      { heading: 'Design direction', body: 'Complementary colour pairs, offset echoes, and type that stretches with the rhythm of sound in motion pieces.' },
      { heading: 'Identity system', body: 'Echo offset rules, a three-colour palette, a variable-type motion toolkit and a fixed information grid.' },
      { heading: 'Visual applications', body: 'Poster series, animated social pieces, stage visuals, wristbands and a programme booklet.' },
      { heading: 'Final presentation', body: 'A campaign that feels like the festival sounds — and still tells you exactly where to be.' },
    ],
  },
]

export const projectById = (id: string) => projects.find((p) => p.id === id)
