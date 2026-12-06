/**
 * Sample practice projects — illustrative demonstrations of the kind of work a learner could
 * produce. Previews are original SVG compositions (see components/art/ProjectArt.tsx).
 */
import type { CategoryId } from './categories.ts'

export type ProjectId = 'website' | 'brand' | 'campaign' | 'dataset' | 'product' | 'portfolio'

export interface Project {
  id: ProjectId
  title: string
  category: CategoryId
  courseId: string
  description: string
  output: string
  steps: readonly string[]
  skills: readonly string[]
  /** Rough effort for the sample brief. */
  hours: number
}

export const projects: readonly Project[] = [
  {
    id: 'website',
    title: 'Build Your First Website',
    category: 'technology',
    courseId: 'c01',
    description: 'Plan, structure and style a small multi-section website from a written brief, then make it work well on phones, tablets and desktops.',
    output: 'A responsive three-page site with semantic HTML, a reusable CSS layout and one small interactive feature.',
    steps: ['Read the brief and sketch the pages', 'Write semantic HTML for each section', 'Build the layout with Flexbox and Grid', 'Add one interaction with JavaScript', 'Test on three screen sizes'],
    skills: ['HTML', 'CSS layout', 'Responsive design', 'JavaScript basics'],
    hours: 8,
  },
  {
    id: 'brand',
    title: 'Design a Brand Identity',
    category: 'design',
    courseId: 'c04',
    description: 'Create a compact identity for a fictional neighbourhood bakery — from a positioning statement to a logo, palette, type pairing and a one-page guideline.',
    output: 'A wordmark, a colour palette with accessible pairings, a type system and a two-page brand guideline.',
    steps: ['Write a one-paragraph positioning', 'Explore three logo directions', 'Choose a palette and check contrast', 'Pair typefaces for headings and text', 'Assemble a short guideline'],
    skills: ['Brand strategy', 'Logo design', 'Colour', 'Typography'],
    hours: 10,
  },
  {
    id: 'campaign',
    title: 'Create a Marketing Campaign',
    category: 'marketing',
    courseId: 'c10',
    description: 'Plan a four-week awareness campaign for a fictional community library, choosing an audience, a message, channels and how you would measure results.',
    output: 'A campaign brief, a content calendar and three sample posts with a simple measurement plan.',
    steps: ['Define the audience and the goal', 'Write the core message', 'Pick channels and a schedule', 'Draft three pieces of content', 'Decide what to measure'],
    skills: ['Audience research', 'Messaging', 'Content planning', 'Measurement'],
    hours: 6,
  },
  {
    id: 'dataset',
    title: 'Analyze a Sample Dataset',
    category: 'data-ai',
    courseId: 'c08',
    description: 'Clean a small sample dataset of café orders, ask three clear questions and answer them with tidy charts and a short written summary.',
    output: 'A cleaned spreadsheet, three charts and a one-page summary of findings and open questions.',
    steps: ['Inspect and clean the data', 'Write three questions', 'Summarise with formulas and pivots', 'Choose a chart for each answer', 'Write up what you found'],
    skills: ['Data cleaning', 'Spreadsheets', 'Charts', 'Written insight'],
    hours: 5,
  },
  {
    id: 'product',
    title: 'Develop a Product Concept',
    category: 'business',
    courseId: 'c06',
    description: 'Turn a broad problem — planning shared meals with housemates — into a focused product concept with a clear user, a value proposition and a first-release scope.',
    output: 'A problem statement, a user profile, a prioritised feature list and a one-page concept summary.',
    steps: ['Interview two people about the problem', 'Write a problem statement', 'Describe the main user', 'List and prioritise features', 'Summarise the concept on one page'],
    skills: ['Problem discovery', 'User thinking', 'Prioritisation', 'Communication'],
    hours: 6,
  },
  {
    id: 'portfolio',
    title: 'Create an Interactive Portfolio',
    category: 'design',
    courseId: 'c03',
    description: 'Present two pieces of your own work as short case studies inside a simple interactive portfolio prototype, with clear navigation and readable project stories.',
    output: 'A clickable portfolio prototype with a home screen, two case studies and an about page.',
    steps: ['Choose two projects to feature', 'Outline each case study', 'Wireframe the screens', 'Design the key screens', 'Link them into a prototype'],
    skills: ['Storytelling', 'Interface design', 'Prototyping', 'Layout'],
    hours: 9,
  },
]

export const projectById = (id: ProjectId) => projects.find((p) => p.id === id)!
