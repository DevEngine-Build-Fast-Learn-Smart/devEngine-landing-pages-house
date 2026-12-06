import type { CategoryId } from './categories.ts'

/**
 * Four structured SAMPLE learning paths. A path orders existing catalogue courses into a
 * sequence; total duration, lesson count and progress are derived from those courses
 * (lib/catalog.ts, lib/progress.ts). Paths make no job, placement or accreditation claims.
 */
export type PathId = 'frontend' | 'product-designer' | 'brand-builder' | 'data-ai'

export interface PathStep {
  /** Stage name shown on the path, e.g. "Web Development Foundations". */
  stage: string
  courseId: string
  /** Why this course sits at this point in the journey. */
  why: string
}

export interface LearningPath {
  id: PathId
  number: string
  title: string
  description: string
  skillArea: string
  /** Accent category used for the path artwork. */
  category: CategoryId
  level: string
  prerequisites: readonly string[]
  outcomes: readonly string[]
  finalProject: { title: string; output: string }
  steps: readonly PathStep[]
}

export const learningPaths: readonly LearningPath[] = [
  {
    id: 'frontend',
    number: '01',
    title: 'Frontend Developer',
    description: 'Build a structured foundation in modern web development, from your first page to accessible, component-based interfaces.',
    skillArea: 'Web & frontend development',
    category: 'technology',
    level: 'Beginner → Advanced',
    prerequisites: ['No coding experience needed to start'],
    outcomes: ['Build responsive pages with HTML and CSS', 'Write confident, readable JavaScript', 'Design interfaces with users in mind', 'Structure accessible, component-based UIs'],
    finalProject: { title: 'A multi-screen learning dashboard', output: 'A responsive, tested interface that brings every course in the path together.' },
    steps: [
      { stage: 'Web Development Foundations · HTML, CSS & Layouts', courseId: 'c01', why: 'Start with how pages are structured and laid out.' },
      { stage: 'JavaScript Fundamentals', courseId: 'c13', why: 'Understand the language that makes pages interactive.' },
      { stage: 'Interface Thinking', courseId: 'c03', why: 'Learn why interfaces are shaped the way they are.' },
      { stage: 'Modern Frontend Interfaces', courseId: 'c14', why: 'Bring it together with components, state and accessibility.' },
    ],
  },
  {
    id: 'product-designer',
    number: '02',
    title: 'Product Designer',
    description: 'Understand user experience and create thoughtful digital interfaces — then systematise, prototype and present them.',
    skillArea: 'UX, UI & product design',
    category: 'design',
    level: 'Beginner → Advanced',
    prerequisites: ['No design experience needed to start'],
    outcomes: ['Research and frame user needs', 'Design clear, consistent interfaces', 'Prototype interactions with motion', 'Present design decisions with product context'],
    finalProject: { title: 'A tested product flow with a mini system', output: 'A researched, prototyped flow built from documented components.' },
    steps: [
      { stage: 'UX Foundations · Interface Design', courseId: 'c03', why: 'Learn research, layout and hierarchy together.' },
      { stage: 'Design Systems', courseId: 'c15', why: 'Turn one-off screens into a consistent system.' },
      { stage: 'Prototyping in Motion', courseId: 'c05', why: 'Use motion to explain how an interface behaves.' },
      { stage: 'Presenting Product Decisions', courseId: 'c06', why: 'Connect design choices to problems and priorities.' },
    ],
  },
  {
    id: 'brand-builder',
    number: '03',
    title: 'Creative Brand Builder',
    description: 'Develop creative and professional brand identity skills — from a story worth telling to an identity that works in the world.',
    skillArea: 'Brand identity & creative communication',
    category: 'marketing',
    level: 'Beginner → Intermediate',
    prerequisites: ['Curiosity about brands; no experience needed'],
    outcomes: ['Find and tell an honest brand story', 'Build a coherent visual identity', 'Bring an identity to life in motion', 'Apply a brand across real channels'],
    finalProject: { title: 'A brand launch kit', output: 'A story, identity, short animation and channel plan for a fictional brand.' },
    steps: [
      { stage: 'Creative Foundations', courseId: 'c11', why: 'Start with the story the brand needs to tell.' },
      { stage: 'Visual Identity · Typography & Composition', courseId: 'c04', why: 'Build the mark, type and colour system.' },
      { stage: 'Identity in Motion', courseId: 'c05', why: 'Give the identity rhythm and movement.' },
      { stage: 'Brand Applications', courseId: 'c10', why: 'Apply the brand in campaigns and content.' },
    ],
  },
  {
    id: 'data-ai',
    number: '04',
    title: 'Data & AI Explorer',
    description: 'Build a practical understanding of data and artificial intelligence, one careful question at a time.',
    skillArea: 'Data analysis & AI literacy',
    category: 'data-ai',
    level: 'Beginner → Intermediate',
    prerequisites: ['Comfort with a spreadsheet is helpful'],
    outcomes: ['Clean and summarise real-world style data', 'Write small Python programs', 'Design honest, readable charts', 'Use AI tools with judgement'],
    finalProject: { title: 'An explained data story', output: 'A cleaned dataset, a one-page dashboard and an AI-assisted summary you have checked.' },
    steps: [
      { stage: 'Data Fundamentals', courseId: 'c08', why: 'Learn the everyday analyst workflow.' },
      { stage: 'Python Foundations', courseId: 'c02', why: 'Automate the repetitive parts with code.' },
      { stage: 'Data Visualization', courseId: 'c16', why: 'Show what the data says, honestly.' },
      { stage: 'AI Literacy', courseId: 'c09', why: 'Understand and responsibly use AI tools.' },
    ],
  },
]

export const pathById = Object.fromEntries(learningPaths.map((p) => [p.id, p])) as Record<PathId, LearningPath>
