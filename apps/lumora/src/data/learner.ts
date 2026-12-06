/**
 * The fictional sample learner used by the dashboard demonstration, and the seed progress
 * the demo starts from. Nothing here is a real account; progress lives only in localStorage.
 */
import type { CategoryId } from './categories.ts'
import type { PathId } from './learning-paths.ts'

export const learner = {
  name: 'Riley',
  label: 'Sample learner',
  initials: 'R',
  goal: 'Move into product design by building a small portfolio of interface work.',
  interests: ['design', 'technology', 'data-ai'] as CategoryId[],
  weeklyGoalMinutes: 180,
  activePath: 'product-designer' as PathId,
  memberSince: 'Sample profile',
} as const

/**
 * How many lessons (in curriculum order) are complete in the seed state:
 * c03 modules 1–2 (7 of 19 ≈ 37%), c01 5 of 19 (≈ 26%), c08 1 of 11 (≈ 9%).
 * Module 3 of c03 — the lesson preview — starts untouched so the demo can be completed live.
 */
export const seedLessonCounts: Record<string, number> = { c03: 7, c01: 5, c08: 1 }

/** Courses the sample learner is enrolled in at the start of the demo. */
export const seedEnrolled = ['c03', 'c01', 'c08'] as const

/** Minutes of learning recorded for Monday→Sunday in the seed state. */
export const seedWeek = [25, 40, 0, 30, 25, 0, 0] as const

/** Milestones shown on the dashboard and progress views; `courseId` + share or a path step. */
export const milestones = [
  { id: 'm1', label: 'Finish module 3 of Designing Digital Experiences', courseId: 'c03', moduleId: 'c03-m3' },
  { id: 'm2', label: 'Complete Designing Digital Experiences', courseId: 'c03' },
  { id: 'm3', label: 'Start Design Systems in Practice', courseId: 'c15' },
  { id: 'm4', label: 'Submit a first practice project', project: true },
] as const
