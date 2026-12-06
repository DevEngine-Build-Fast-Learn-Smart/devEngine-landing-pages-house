/**
 * The six LUMORA learning categories. Each owns one pastel accent (`tone`) and a darker
 * text-safe ink (`ink`, ≥ 4.5:1 on its tone and on white) — category colour is used to make
 * subjects recognisable, never all at once in one block.
 * Course counts are NOT stored here: they are computed from the catalogue (see lib/catalog.ts).
 */
export type CategoryId = 'technology' | 'design' | 'business' | 'data-ai' | 'marketing' | 'growth'

export interface Category {
  id: CategoryId
  /** Number shown as a section marker, e.g. "01". */
  number: string
  name: string
  /** Short label used in filters, chips and the mega-menu. */
  short: string
  blurb: string
  concepts: readonly string[]
  /** Pastel background accent. */
  tone: string
  /** Text/icon colour that stays readable on `tone` and on white. */
  ink: string
}

export const categories: readonly Category[] = [
  {
    id: 'technology',
    number: '01',
    name: 'Technology & Development',
    short: 'Technology',
    blurb: 'Write code that works, then make it clear, responsive and kind to the people using it.',
    concepts: ['Web development', 'Frontend development', 'Programming fundamentals', 'Software engineering'],
    tone: '#E8EEFF',
    ink: '#2747B5',
  },
  {
    id: 'design',
    number: '02',
    name: 'Design & Creativity',
    short: 'Design',
    blurb: 'Learn to see problems clearly and shape interfaces, identities and motion with intent.',
    concepts: ['UI/UX design', 'Graphic design', 'Brand identity', 'Motion design', 'Creative workflows'],
    tone: '#EDE7FF',
    ink: '#5A41C2',
  },
  {
    id: 'business',
    number: '03',
    name: 'Business & Entrepreneurship',
    short: 'Business',
    blurb: 'Turn ideas into plans: understand customers, test assumptions and decide what comes first.',
    concepts: ['Product thinking', 'Business fundamentals', 'Startup foundations', 'Project management'],
    tone: '#FFF0C8',
    ink: '#7A5300',
  },
  {
    id: 'data-ai',
    number: '04',
    name: 'Data & AI',
    short: 'Data & AI',
    blurb: 'Read data with confidence, ask better questions and use modern AI tools responsibly.',
    concepts: ['Data analytics', 'Python for data', 'AI literacy', 'Working with modern AI tools'],
    tone: '#DDF4E9',
    ink: '#1C6E4D',
  },
  {
    id: 'marketing',
    number: '05',
    name: 'Marketing & Communication',
    short: 'Marketing',
    blurb: 'Find your audience, say something worth hearing and learn from how people respond.',
    concepts: ['Digital marketing', 'Content strategy', 'Brand storytelling', 'Communication'],
    tone: '#FFE7D4',
    ink: '#A24A16',
  },
  {
    id: 'growth',
    number: '06',
    name: 'Personal & Professional Growth',
    short: 'Personal Growth',
    blurb: 'Build the habits around the work: focus, planning, creative routines and clear communication.',
    concepts: ['Productivity', 'Creative thinking', 'Communication skills', 'Professional development'],
    tone: '#FCE6EE',
    ink: '#A2335E',
  },
]

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<CategoryId, Category>
