/**
 * Catalog engine — every number shown on the page (durations, lesson counts, category counts,
 * path totals) is derived here from the data files, never typed into JSX.
 */
import { categories, type CategoryId } from '../data/categories.ts'
import { courses, courseById, type Course, type Level } from '../data/courses.ts'
import { instructorById, type InstructorId } from '../data/instructors.ts'
import type { LearningPath } from '../data/learning-paths.ts'

export const lessonsOf = (course: Course) => course.modules.flatMap((m) => m.lessons)
export const lessonCount = (course: Course) => lessonsOf(course).length
export const courseMinutes = (course: Course) => lessonsOf(course).reduce((sum, l) => sum + l.minutes, 0)

/** "7h 40m", "1h 46m", "45m". */
export function formatMinutes(minutes: number) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (!h) return `${m}m`
  return m ? `${h}h ${m}m` : `${h}h`
}

/** Rounded hours for compact metadata: "7.5 h". */
export const formatHours = (minutes: number) => `${Math.round((minutes / 60) * 2) / 2} h`

export const levelLabel: Record<Level, string> = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', all: 'All Levels' }

/** "Beginner → Intermediate", "All Levels". */
export const levelsLabel = (levels: readonly Level[]) => levels.map((l) => levelLabel[l]).join(' → ')

export const priceLabel = (price: number) => (price === 0 ? 'Free' : `$${price}`)

export const coursesInCategory = (id: CategoryId) => courses.filter((c) => c.category === id)
export const categoryCount = (id: CategoryId) => coursesInCategory(id).length
export const coursesByInstructor = (id: InstructorId) => courses.filter((c) => c.instructor === id)

export const pathCourses = (path: LearningPath) => path.steps.map((s) => courseById[s.courseId])
export const pathMinutes = (path: LearningPath) => pathCourses(path).reduce((sum, c) => sum + courseMinutes(c), 0)
export const pathLessons = (path: LearningPath) => pathCourses(path).reduce((sum, c) => sum + lessonCount(c), 0)

/* ------------------------------------------------------------------------------------------ */
/* Filtering & sorting                                                                        */
/* ------------------------------------------------------------------------------------------ */

export type DurationBucket = 'lt2' | '2to5' | '5to10' | '10plus'
export type PriceFilter = 'all' | 'free' | 'paid'
export type SortKey = 'featured' | 'newest' | 'shortest' | 'longest' | 'price-asc' | 'price-desc'

export const durationOptions: readonly { id: DurationBucket; label: string }[] = [
  { id: 'lt2', label: 'Under 2 hours' },
  { id: '2to5', label: '2–5 hours' },
  { id: '5to10', label: '5–10 hours' },
  { id: '10plus', label: '10+ hours' },
]

export const levelOptions: readonly { id: Level; label: string }[] = [
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
  { id: 'all', label: 'All Levels' },
]

export const sortOptions: readonly { id: SortKey; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest' },
  { id: 'shortest', label: 'Shortest' },
  { id: 'longest', label: 'Longest' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
]

export const priceOptions: readonly { id: PriceFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'free', label: 'Free' },
  { id: 'paid', label: 'Paid' },
]

export function durationBucket(minutes: number): DurationBucket {
  if (minutes < 120) return 'lt2'
  if (minutes < 300) return '2to5'
  if (minutes < 600) return '5to10'
  return '10plus'
}

export interface CatalogFilters {
  query: string
  categories: CategoryId[]
  levels: Level[]
  durations: DurationBucket[]
  price: PriceFilter
  instructor: InstructorId | null
  sort: SortKey
}

export const emptyFilters: CatalogFilters = { query: '', categories: [], levels: [], durations: [], price: 'all', instructor: null, sort: 'featured' }

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')

/** Text searched for each course: title, category, instructor, topics and skills. */
const haystack = new Map(
  courses.map((c) => {
    const cat = categories.find((k) => k.id === c.category)!
    return [c.id, norm([c.title, c.short, cat.name, cat.short, instructorById[c.instructor].name, ...c.topics, ...c.skills].join(' '))]
  }),
)

export function filterCourses(f: CatalogFilters): Course[] {
  const terms = norm(f.query).split(/\s+/).filter(Boolean)
  const list = courses.filter((c) => {
    if (terms.length && !terms.every((t) => haystack.get(c.id)!.includes(t))) return false
    if (f.categories.length && !f.categories.includes(c.category)) return false
    if (f.levels.length && !c.levels.some((l) => f.levels.includes(l))) return false
    if (f.durations.length && !f.durations.includes(durationBucket(courseMinutes(c)))) return false
    if (f.price === 'free' && c.price !== 0) return false
    if (f.price === 'paid' && c.price === 0) return false
    if (f.instructor && c.instructor !== f.instructor) return false
    return true
  })
  const by: Record<SortKey, (a: Course, b: Course) => number> = {
    featured: (a, b) => a.rank - b.rank,
    newest: (a, b) => b.added - a.added,
    shortest: (a, b) => courseMinutes(a) - courseMinutes(b),
    longest: (a, b) => courseMinutes(b) - courseMinutes(a),
    'price-asc': (a, b) => a.price - b.price || a.rank - b.rank,
    'price-desc': (a, b) => b.price - a.price || a.rank - b.rank,
  }
  return list.sort(by[f.sort])
}

export const activeFilterCount = (f: CatalogFilters) =>
  (f.query.trim() ? 1 : 0) + f.categories.length + f.levels.length + f.durations.length + (f.price !== 'all' ? 1 : 0) + (f.instructor ? 1 : 0)
