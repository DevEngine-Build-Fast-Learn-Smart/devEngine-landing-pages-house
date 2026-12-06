/**
 * Pure progress derivations. Everything the dashboard, progress section, path dialogs and
 * course cards show is computed from the small demo state (completed lesson ids, enrolments,
 * quiz history, submitted projects, daily minutes) — nothing is stored twice.
 */
import { categories, type CategoryId } from '../data/categories.ts'
import { courses, courseById, type Course } from '../data/courses.ts'
import type { LearningPath } from '../data/learning-paths.ts'
import { learner, seedEnrolled, seedLessonCounts, seedWeek } from '../data/learner.ts'
import type { ProjectId } from '../data/projects.ts'
import { lessonsOf } from './catalog.ts'

export interface QuizAttempt {
  score: number
  total: number
  at: number
}

export interface DemoState {
  version: 1
  completed: string[]
  enrolled: string[]
  wishlist: string[]
  quiz: QuizAttempt[]
  submitted: ProjectId[]
  /** Minutes per ISO date (yyyy-mm-dd), local time. */
  activity: Record<string, number>
  /** Most recently opened/completed lesson ids, newest first. */
  recent: string[]
}

export const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/** The last seven local days, oldest first, ending today. */
export function lastSevenDays(now = new Date()) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now)
    d.setDate(now.getDate() - (6 - i))
    return d
  })
}

export function seedState(now = new Date()): DemoState {
  const completed = Object.entries(seedLessonCounts).flatMap(([id, n]) => lessonsOf(courseById[id]).slice(0, n).map((l) => l.id))
  const activity: Record<string, number> = {}
  lastSevenDays(now).forEach((d, i) => {
    if (seedWeek[i]) activity[isoDay(d)] = seedWeek[i]
  })
  return {
    version: 1,
    completed,
    enrolled: [...seedEnrolled],
    wishlist: ['c15'],
    quiz: [],
    submitted: [],
    activity,
    recent: ['c03-m2-l4', 'c01-m2-l2', 'c03-m2-l3', 'c08-m1-l1'],
  }
}

/* ---------------------------------------------------------------------------------------- */

export interface CourseProgress {
  done: number
  total: number
  /** 0–1 */
  share: number
  /** First incomplete lesson (or the last lesson when finished). */
  next: ReturnType<typeof lessonsOf>[number]
}

export function courseProgress(course: Course, completed: ReadonlySet<string>): CourseProgress {
  const lessons = lessonsOf(course)
  const done = lessons.filter((l) => completed.has(l.id)).length
  return { done, total: lessons.length, share: lessons.length ? done / lessons.length : 0, next: lessons.find((l) => !completed.has(l.id)) ?? lessons[lessons.length - 1] }
}

export const percent = (share: number) => Math.round(share * 100)

export function pathProgress(path: LearningPath, completed: ReadonlySet<string>) {
  const steps = path.steps.map((s) => ({ ...s, course: courseById[s.courseId], progress: courseProgress(courseById[s.courseId], completed) }))
  const done = steps.reduce((sum, s) => sum + s.progress.done, 0)
  const total = steps.reduce((sum, s) => sum + s.progress.total, 0)
  const nextStep = steps.find((s) => s.progress.share < 1) ?? null
  return { steps, done, total, share: total ? done / total : 0, coursesDone: steps.filter((s) => s.progress.share === 1).length, nextStep }
}

/* Mastery --------------------------------------------------------------------------------- */

export type MasteryState = 'not-started' | 'exploring' | 'practicing' | 'confident' | 'completed'

export const masteryLabel: Record<MasteryState, string> = {
  'not-started': 'Not Started',
  exploring: 'Exploring',
  practicing: 'Practicing',
  confident: 'Confident',
  completed: 'Completed',
}

export const masteryOrder: readonly MasteryState[] = ['not-started', 'exploring', 'practicing', 'confident', 'completed']

export function masteryFor(share: number): MasteryState {
  if (share <= 0) return 'not-started'
  if (share >= 1) return 'completed'
  if (share < 0.25) return 'exploring'
  if (share < 0.6) return 'practicing'
  return 'confident'
}

/**
 * Demo mastery per category = completed lessons ÷ lessons across the courses the learner has
 * started or enrolled in within that category. It describes activity in this demo, not
 * competence.
 */
export function categoryMastery(state: Pick<DemoState, 'completed' | 'enrolled'>) {
  const completed = new Set(state.completed)
  return categories.map((cat) => {
    const active = courses.filter((c) => c.category === cat.id && (state.enrolled.includes(c.id) || lessonsOf(c).some((l) => completed.has(l.id))))
    const total = active.reduce((sum, c) => sum + lessonsOf(c).length, 0)
    const done = active.reduce((sum, c) => sum + lessonsOf(c).filter((l) => completed.has(l.id)).length, 0)
    const share = total ? done / total : 0
    return { category: cat, courses: active.length, done, total, share, state: masteryFor(share) }
  })
}

/* Achievements ---------------------------------------------------------------------------- */

export type AchievementId = 'first-lesson' | 'explorer' | 'knowledge-check' | 'first-course' | 'first-project' | 'weekly-goal'

export interface Achievement {
  id: AchievementId
  title: string
  text: string
  hint: string
  unlocked: boolean
}

export function weekMinutes(activity: Record<string, number>, now = new Date()) {
  return lastSevenDays(now).map((d) => ({ date: d, minutes: activity[isoDay(d)] ?? 0 }))
}

export function achievements(state: DemoState): Achievement[] {
  const completed = new Set(state.completed)
  const startedCategories = new Set<CategoryId>(courses.filter((c) => lessonsOf(c).some((l) => completed.has(l.id))).map((c) => c.category))
  const finishedCourse = courses.some((c) => courseProgress(c, completed).share === 1)
  const week = weekMinutes(state.activity).reduce((s, d) => s + d.minutes, 0)
  return [
    { id: 'first-lesson', title: 'First Lesson Completed', text: 'Completed a first lesson.', hint: 'Mark any lesson complete.', unlocked: completed.size > 0 },
    { id: 'explorer', title: 'Learning Explorer', text: 'Started lessons in three or more categories.', hint: 'Start lessons in three categories.', unlocked: startedCategories.size >= 3 },
    { id: 'knowledge-check', title: 'Knowledge Check', text: 'Finished a module knowledge check.', hint: 'Finish the knowledge check in the lesson preview.', unlocked: state.quiz.length > 0 },
    { id: 'first-course', title: 'First Course Finished', text: 'Completed every lesson in a course.', hint: 'Complete every lesson in one course.', unlocked: finishedCourse },
    { id: 'first-project', title: 'First Project Submitted', text: 'Marked a practice project as submitted.', hint: 'Mark a practice project as submitted.', unlocked: state.submitted.length > 0 },
    { id: 'weekly-goal', title: 'Weekly Goal Met', text: `Reached ${learner.weeklyGoalMinutes} minutes in seven days.`, hint: `Reach ${learner.weeklyGoalMinutes} minutes this week.`, unlocked: week >= learner.weeklyGoalMinutes },
  ]
}
