/**
 * Community concept content. Everything here is ILLUSTRATIVE — there are no members, posts or
 * statistics. Authors are described by role only ("A design learner"), never as named people.
 */
import type { CategoryId } from './categories.ts'

export const communityPillars = [
  { title: 'Share projects', text: 'Post work in progress and finished pieces to a showcase built around learning, not likes.' },
  { title: 'Discuss ideas', text: 'Course-linked threads keep questions next to the lessons they relate to.' },
  { title: 'Collaborate', text: 'Pair up on practice briefs and review each other’s work with a simple feedback guide.' },
  { title: 'Celebrate milestones', text: 'Finishing a module or a path becomes a moment to share, at your choice.' },
] as const

export const showcases: readonly { title: string; by: string; category: CategoryId; courseId: string }[] = [
  { title: 'A bakery identity in three colours', by: 'A brand design learner', category: 'design', courseId: 'c04' },
  { title: 'My first responsive landing page', by: 'A web development learner', category: 'technology', courseId: 'c01' },
  { title: 'What café orders say about mornings', by: 'A data analytics learner', category: 'data-ai', courseId: 'c08' },
]

export const discussions: readonly { title: string; courseId: string; replies: string }[] = [
  { title: 'How do you decide which action is “primary”?', courseId: 'c03', replies: 'Sample thread' },
  { title: 'Grid or Flexbox for a simple card layout?', courseId: 'c01', replies: 'Sample thread' },
  { title: 'Ways to keep a weekly learning rhythm', courseId: 'c12', replies: 'Sample thread' },
]

export const challenge = {
  title: 'Monthly challenge concept: Redesign one screen',
  text: 'Pick a screen you use every day, apply the module 3 principles — one clear primary action, a spacing scale and strong hierarchy — and share a before-and-after.',
  courseId: 'c03',
} as const
