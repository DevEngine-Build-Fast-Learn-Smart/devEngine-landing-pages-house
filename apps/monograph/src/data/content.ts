import type { ArtKey } from './projects.ts'

export const principles = [
  { lead: 'We search for the essential idea.', note: 'Before a single mark is drawn, we look for the one thought everything else can grow from.' },
  { lead: 'We create systems with intention.', note: 'Rules that leave room for character — so a brand can flex without losing itself.' },
  { lead: 'We make identities that remain recognisable.', note: 'Distinct at a glance, consistent over years, legible in a crowd.' },
  { lead: 'We connect visual craft with digital experience.', note: 'Identity doesn’t stop at the logo; it continues into every interaction.' },
  { lead: 'Distinctiveness begins with a point of view.', note: 'We would rather be clear than safe.' },
]

export const services: { id: string; number: string; title: string; summary: string; detail: string; includes: string[]; related: ArtKey[] }[] = [
  {
    id: 'strategy',
    number: '01',
    title: 'Strategy & Positioning',
    summary: 'Finding the idea worth building on.',
    detail: 'Discovery sessions, audience understanding and competitive mapping lead to a clear position and a creative concept the whole team can stand behind.',
    includes: ['Brand discovery', 'Positioning', 'Audience insight', 'Concept development'],
    related: ['signalearth', 'kinfield'],
  },
  {
    id: 'identity',
    number: '02',
    title: 'Brand Identity',
    summary: 'Systems that are recognisable and alive.',
    detail: 'Wordmarks and symbols, typography, colour, graphic language and guidelines — designed as a system that flexes across every format it will meet.',
    includes: ['Logo & wordmark', 'Typography', 'Colour systems', 'Guidelines'],
    related: ['openform', 'kinfield', 'stillhouse'],
  },
  {
    id: 'digital',
    number: '03',
    title: 'Digital Experiences',
    summary: 'Websites and products with character.',
    detail: 'Web design and development, digital product experiences and interaction design — built to feel as considered as the identity behind them.',
    includes: ['Web design', 'Development', 'Interaction design', 'Creative technology'],
    related: ['stillhouse', 'signalearth', 'openform'],
  },
  {
    id: 'direction',
    number: '04',
    title: 'Art Direction',
    summary: 'Images and campaigns with a clear voice.',
    detail: 'Campaign concepts, photography direction and visual storytelling that extend a brand into the world without diluting it.',
    includes: ['Campaign concepts', 'Photography direction', 'Visual storytelling', 'Editorial design'],
    related: ['kinfield', 'afterimage'],
  },
  {
    id: 'motion',
    number: '05',
    title: 'Motion & Graphic Systems',
    summary: 'Identity, in movement.',
    detail: 'Motion identities, animation principles and expressive graphic systems that give brands a behaviour as well as an appearance.',
    includes: ['Motion identity', 'Animation', 'Graphic systems', 'Campaign movement'],
    related: ['afterimage', 'openform'],
  },
]

export const process = [
  { title: 'Understand', body: 'We learn the idea, context, audience and ambition.' },
  { title: 'Define', body: 'We establish a clear direction and creative strategy.' },
  { title: 'Create', body: 'We develop the visual identity, concepts and experiences.' },
  { title: 'Refine', body: 'We test, improve and bring every detail into alignment.' },
  { title: 'Deliver', body: 'We create a considered system designed for real-world use.' },
]

export const journal: { id: string; number: string; title: string; category: string; summary: string; art: ArtKey; body: string[] }[] = [
  {
    id: 'visual-system',
    number: '01',
    title: 'The Value of a Strong Visual System',
    category: 'Identity',
    summary: 'Why a few good rules beat a hundred brand assets.',
    art: 'openform',
    body: [
      'A logo is a signature; a system is a voice. The brands we remember are rarely the ones with the cleverest mark — they are the ones whose every touchpoint feels written by the same hand.',
      'Good systems are small. A grid, a type scale, a colour logic and a handful of behaviours can carry a brand further than a library of one-off assets, because they let other people make good decisions without asking.',
    ],
  },
  {
    id: 'typography',
    number: '02',
    title: 'Typography as an Identity',
    category: 'Typography',
    summary: 'When the letterforms are the brand.',
    art: 'afterimage',
    body: [
      'Remove the logo, the photography and the colour, and a strong identity should still be recognisable from its typography alone.',
      'Variable fonts make this more powerful than ever: one family can whisper in a caption and shout on a poster, and the relationship between those voices becomes part of the brand.',
    ],
  },
  {
    id: 'digital-character',
    number: '03',
    title: 'Why Digital Experiences Need Character',
    category: 'Digital',
    summary: 'Templates are efficient. They are also forgettable.',
    art: 'signalearth',
    body: [
      'Most websites are built from the same parts in the same order. That consistency helps usability — and erases personality.',
      'Character lives in the details: how a page enters, how a link responds, what the empty state says. These moments cost little and are remembered for a long time.',
    ],
  },
  {
    id: 'form-function',
    number: '04',
    title: 'The Space Between Form and Function',
    category: 'Perspective',
    summary: 'Beauty is not the opposite of usefulness.',
    art: 'stillhouse',
    body: [
      '“Form follows function” is often read as a warning against expression. We read it as a challenge: find the form that makes the function obvious, and let it be beautiful.',
      'The best decisions sit in between — a layout that is both calm and clear, a colour that is both distinctive and readable.',
    ],
  },
  {
    id: 'recognition',
    number: '05',
    title: 'Designing for Recognition',
    category: 'Strategy',
    summary: 'Distinctiveness is designed, not discovered.',
    art: 'kinfield',
    body: [
      'Recognition comes from repetition of something worth repeating. That means choosing a few distinctive assets and protecting them relentlessly.',
      'Our test is simple: could someone describe this brand to a friend without naming it? If not, it isn’t distinctive yet.',
    ],
  },
]
