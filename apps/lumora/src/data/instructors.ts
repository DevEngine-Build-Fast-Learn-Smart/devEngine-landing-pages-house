import type { CategoryId } from './categories.ts'
import type { ImageKey } from './images.ts'

/**
 * Four FICTIONAL instructors. Biographies describe a teaching focus and approach only —
 * no degrees, employers, awards, credentials or career achievements are claimed.
 * Portraits are licensed stock photography used for illustration (see ASSET_CREDITS.md).
 */
export type InstructorId = 'alex' | 'maya' | 'jordan' | 'sam'

export interface Instructor {
  id: InstructorId
  name: string
  focus: string
  category: CategoryId
  bio: string
  philosophy: string
  /** A short "how they teach" list shown on the profile. */
  approach: readonly string[]
  image: ImageKey
}

export const instructors: readonly Instructor[] = [
  {
    id: 'alex',
    name: 'Alex Morgan',
    focus: 'Frontend Development & Technology',
    category: 'technology',
    bio: 'Alex teaches the craft of building for the web from the first HTML element to interfaces that respond to every screen. Lessons start with something visible on the page within minutes, then slow down to explain why it works.',
    philosophy: 'Make it work, make it readable, then make it delightful — in that order.',
    approach: ['Short build-along lessons', 'Real browser DevTools from day one', 'Small projects you can keep'],
    image: 'instructorAlex',
  },
  {
    id: 'maya',
    name: 'Maya Reed',
    focus: 'UI/UX Design & Creative Practice',
    category: 'design',
    bio: 'Maya guides learners through the whole arc of digital design — listening to people, sketching ideas, shaping interfaces and testing them. Her courses mix critique, quick exercises and visual examples.',
    philosophy: 'Good design starts with understanding someone else’s day.',
    approach: ['Sketch first, polish later', 'Visual before-and-after examples', 'Gentle, specific critique'],
    image: 'instructorMaya',
  },
  {
    id: 'jordan',
    name: 'Jordan Lee',
    focus: 'Business & Product Strategy',
    category: 'business',
    bio: 'Jordan helps learners turn loose ideas into decisions they can explain. Courses use plain-language frameworks, worked examples and templates that make trade-offs visible.',
    philosophy: 'Strategy is just a series of honest choices written down.',
    approach: ['Worked examples', 'One-page templates', 'Decision journals'],
    image: 'instructorJordan',
  },
  {
    id: 'sam',
    name: 'Sam Rivera',
    focus: 'Data, AI & Digital Skills',
    category: 'data-ai',
    bio: 'Sam makes data and AI approachable by starting with questions people actually ask. Lessons favour small, real datasets, careful reasoning and the habit of checking an answer before trusting it.',
    philosophy: 'Curiosity first, tools second, conclusions last.',
    approach: ['Question-led exercises', 'Small sample datasets', 'Responsible-use checklists'],
    image: 'instructorSam',
  },
]

export const instructorById = Object.fromEntries(instructors.map((i) => [i.id, i])) as Record<InstructorId, Instructor>
