import { createContext, useContext, useMemo, useReducer, type Dispatch, type ReactNode } from 'react'
import type { Day } from '../data/classes.ts'
import type { IntroPackageId, PlanId } from '../data/memberships.ts'
import type { CoachId } from '../data/coaches.ts'
import type { ProgramId } from '../data/programs.ts'

export type Detail = { kind: 'class'; id: string } | { kind: 'featured'; id: string }
export type Inquiry = { kind: 'membership'; planId: PlanId; intro: IntroPackageId } | { kind: 'consultation' }

export interface State {
  menuOpen: boolean
  /** Class / featured-session detail dialog. */
  detail: Detail | null
  /** Booking inquiry dialog; `bookingClassId` pre-selects a session (null = choose in the form). */
  bookingOpen: boolean
  bookingClassId: string | null
  bookingKey: number
  inquiry: Inquiry | null
  articleId: string | null
  galleryIndex: number | null
  /** Filters pushed into the schedule from elsewhere (bumped `scheduleKey` re-applies them). */
  schedulePreset: { program: ProgramId | 'all'; day: Day | null; coach: CoachId | 'all' }
  scheduleKey: number
}

export type Action =
  | { type: 'menu'; open: boolean }
  | { type: 'detail'; detail: Detail | null }
  | { type: 'book'; classId: string | null }
  | { type: 'closeBooking' }
  | { type: 'inquiry'; inquiry: Inquiry | null }
  | { type: 'article'; id: string | null }
  | { type: 'gallery'; index: number | null }
  | { type: 'schedule'; program: ProgramId | 'all'; day?: Day | null; coach?: CoachId | 'all' }

const initial: State = {
  menuOpen: false,
  detail: null,
  bookingOpen: false,
  bookingClassId: null,
  bookingKey: 0,
  inquiry: null,
  articleId: null,
  galleryIndex: null,
  schedulePreset: { program: 'all', day: null, coach: 'all' },
  scheduleKey: 0,
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'menu':
      return { ...state, menuOpen: action.open }
    case 'detail':
      return { ...state, detail: action.detail }
    case 'book':
      // Opening the booking form closes the detail dialog it was launched from.
      return { ...state, detail: null, bookingOpen: true, bookingClassId: action.classId, bookingKey: state.bookingKey + 1 }
    case 'closeBooking':
      return { ...state, bookingOpen: false }
    case 'inquiry':
      return { ...state, inquiry: action.inquiry }
    case 'article':
      return { ...state, articleId: action.id }
    case 'gallery':
      return { ...state, galleryIndex: action.index }
    case 'schedule':
      return { ...state, schedulePreset: { program: action.program, day: action.day ?? null, coach: action.coach ?? 'all' }, scheduleKey: state.scheduleKey + 1 }
  }
}

const StoreContext = createContext<{ state: State; dispatch: Dispatch<Action> } | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial)
  const value = useMemo(() => ({ state, dispatch }), [state])
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}
