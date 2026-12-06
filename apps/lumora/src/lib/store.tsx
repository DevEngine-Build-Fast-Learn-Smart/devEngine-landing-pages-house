/* eslint-disable react-refresh/only-export-components -- provider and hooks belong together */
/**
 * Demo progress store: a reducer over DemoState, persisted to localStorage under
 * `lumora:demo-progress` (non-sensitive demo data only; no accounts, nothing leaves the
 * browser). Also owns a polite live region so progress changes are announced.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react'
import { courseById } from '../data/courses.ts'
import type { ProjectId } from '../data/projects.ts'
import { QUIZ_LESSON } from '../data/lessons.ts'
import { achievements, isoDay, seedState, type DemoState } from './progress.ts'
import { lessonsOf } from './catalog.ts'

const KEY = 'lumora:demo-progress'

const lessonIndex = new Map<string, { courseId: string; minutes: number }>()
for (const course of Object.values(courseById)) for (const l of lessonsOf(course)) lessonIndex.set(l.id, { courseId: course.id, minutes: l.minutes })

type Action =
  | { type: 'toggle-lesson'; id: string; done?: boolean }
  | { type: 'view-lesson'; id: string }
  | { type: 'enroll'; courseId: string }
  | { type: 'wishlist'; courseId: string }
  | { type: 'quiz'; score: number; total: number }
  | { type: 'project'; id: ProjectId }
  | { type: 'reset' }

const toggle = <T,>(list: readonly T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item])
const pushRecent = (recent: readonly string[], id: string) => [id, ...recent.filter((x) => x !== id)].slice(0, 6)

function addMinutes(activity: Record<string, number>, minutes: number) {
  const today = isoDay(new Date())
  return { ...activity, [today]: Math.max(0, (activity[today] ?? 0) + minutes) }
}

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'toggle-lesson': {
      const info = lessonIndex.get(action.id)
      if (!info) return state
      const isDone = state.completed.includes(action.id)
      const target = action.done ?? !isDone
      if (target === isDone) return { ...state, recent: pushRecent(state.recent, action.id) }
      return {
        ...state,
        completed: target ? [...state.completed, action.id] : state.completed.filter((x) => x !== action.id),
        enrolled: state.enrolled.includes(info.courseId) ? state.enrolled : [...state.enrolled, info.courseId],
        activity: addMinutes(state.activity, target ? info.minutes : -info.minutes),
        recent: pushRecent(state.recent, action.id),
      }
    }
    case 'view-lesson':
      return lessonIndex.has(action.id) ? { ...state, recent: pushRecent(state.recent, action.id) } : state
    case 'enroll':
      return state.enrolled.includes(action.courseId) ? state : { ...state, enrolled: [...state.enrolled, action.courseId] }
    case 'wishlist':
      return { ...state, wishlist: toggle(state.wishlist, action.courseId) }
    case 'quiz': {
      const info = lessonIndex.get(QUIZ_LESSON)!
      const already = state.completed.includes(QUIZ_LESSON)
      return {
        ...state,
        quiz: [...state.quiz, { score: action.score, total: action.total, at: Date.now() }].slice(-10),
        completed: already ? state.completed : [...state.completed, QUIZ_LESSON],
        enrolled: state.enrolled.includes(info.courseId) ? state.enrolled : [...state.enrolled, info.courseId],
        activity: already ? state.activity : addMinutes(state.activity, info.minutes),
        recent: pushRecent(state.recent, QUIZ_LESSON),
      }
    }
    case 'project':
      return { ...state, submitted: toggle(state.submitted, action.id) }
    case 'reset':
      return seedState()
  }
}

function load(): DemoState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as DemoState
      if (parsed?.version === 1 && Array.isArray(parsed.completed)) {
        return { ...seedState(), ...parsed, completed: parsed.completed.filter((id) => lessonIndex.has(id)) }
      }
    }
  } catch {
    /* storage unavailable or corrupt → fall back to the seed */
  }
  return seedState()
}

interface ProgressApi {
  state: DemoState
  completed: ReadonlySet<string>
  toggleLesson: (id: string, done?: boolean) => void
  viewLesson: (id: string) => void
  enroll: (courseId: string) => void
  toggleWishlist: (courseId: string) => void
  recordQuiz: (score: number, total: number) => void
  toggleProject: (id: ProjectId) => void
  reset: () => void
  announce: (message: string) => void
}

const ProgressContext = createContext<ProgressApi | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const [message, setMessage] = useState('')
  const unlockedRef = useRef<Set<string> | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* private mode / quota — the demo still works for this visit */
    }
  }, [state])

  const announce = useCallback((text: string) => {
    // Clear first so repeating the same sentence is still announced.
    setMessage('')
    window.setTimeout(() => setMessage(text), 60)
  }, [])

  // Announce newly unlocked achievements.
  useEffect(() => {
    const unlocked = new Set(achievements(state).filter((a) => a.unlocked).map((a) => a.title))
    const before = unlockedRef.current
    unlockedRef.current = unlocked
    if (!before) return
    const fresh = [...unlocked].filter((t) => !before.has(t))
    if (fresh.length) {
      window.dispatchEvent(new CustomEvent('lumora:achievement', { detail: fresh }))
      window.setTimeout(() => announce(`Achievement unlocked: ${fresh.join(', ')}.`), 900)
    }
  }, [state, announce])

  const api = useMemo<ProgressApi>(
    () => ({
      state,
      completed: new Set(state.completed),
      toggleLesson: (id, done) => dispatch({ type: 'toggle-lesson', id, done }),
      viewLesson: (id) => dispatch({ type: 'view-lesson', id }),
      enroll: (courseId) => dispatch({ type: 'enroll', courseId }),
      toggleWishlist: (courseId) => dispatch({ type: 'wishlist', courseId }),
      recordQuiz: (score, total) => dispatch({ type: 'quiz', score, total }),
      toggleProject: (id) => dispatch({ type: 'project', id }),
      reset: () => dispatch({ type: 'reset' }),
      announce,
    }),
    [state, announce],
  )

  return (
    <ProgressContext.Provider value={api}>
      {children}
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {message}
      </p>
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>')
  return ctx
}
