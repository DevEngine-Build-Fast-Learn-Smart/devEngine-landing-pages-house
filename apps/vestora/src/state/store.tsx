import { createContext, useContext, useEffect, useMemo, useReducer, type Dispatch, type ReactNode } from 'react'
import { propertyById } from '../data/properties.ts'
import type { Filters } from '../lib/search.ts'

export type InquiryKind = 'viewing' | 'property' | 'development'
export interface Inquiry {
  kind: InquiryKind
  propertyId: string | null
  unit?: string
}

export interface State {
  menuOpen: boolean
  filtersOpen: boolean
  detailId: string | null
  lightbox: { id: string; index: number } | null
  inquiry: Inquiry | null
  inquiryKey: number
  articleId: string | null
  /** Floor plan shown in the plans section; bumped key re-applies a preset from elsewhere. */
  plan: { propertyId: string; option: string | null }
  planKey: number
  planZoom: boolean
  /** Filters pushed into Discovery from the hero search, locations, chips… */
  preset: Partial<Filters> | null
  presetKey: number
  /** Saved residences — IDs only, persisted to localStorage (local demo state). */
  saved: readonly string[]
  /** Comparison — IDs only, max 3, kept for this page view. */
  compare: readonly string[]
  /** Polite live-region message. */
  status: { text: string; n: number }
}

export type Action =
  | { type: 'menu'; open: boolean }
  | { type: 'filters'; open: boolean }
  | { type: 'detail'; id: string | null }
  | { type: 'lightbox'; value: { id: string; index: number } | null }
  | { type: 'inquiry'; inquiry: Inquiry | null }
  | { type: 'article'; id: string | null }
  | { type: 'plan'; propertyId: string; option?: string | null }
  | { type: 'planZoom'; open: boolean }
  | { type: 'discover'; preset: Partial<Filters> }
  | { type: 'save'; id: string }
  | { type: 'clearSaved' }
  | { type: 'compare'; id: string }
  | { type: 'clearCompare' }
  | { type: 'say'; text: string }

export const MAX_COMPARE = 3
const STORAGE_KEY = 'vestora:saved'

function loadSaved(): string[] {
  try {
    const raw = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]') as unknown
    // Only keep IDs that still exist in the collection — never trust stored data blindly.
    return Array.isArray(raw) ? [...new Set(raw.filter((x): x is string => typeof x === 'string' && x in propertyById))] : []
  } catch {
    return []
  }
}

const say = (state: State, text: string) => ({ text, n: state.status.n + 1 })
const nameOf = (id: string) => propertyById[id]?.name ?? 'Residence'

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'menu':
      return { ...state, menuOpen: action.open }
    case 'filters':
      return { ...state, filtersOpen: action.open }
    case 'detail':
      return { ...state, detailId: action.id }
    case 'lightbox':
      return { ...state, lightbox: action.value }
    case 'inquiry':
      // Opening an inquiry closes the detail panel it was launched from.
      return action.inquiry
        ? { ...state, detailId: null, inquiry: action.inquiry, inquiryKey: state.inquiryKey + 1 }
        : { ...state, inquiry: null }
    case 'article':
      return { ...state, articleId: action.id }
    case 'plan':
      return { ...state, plan: { propertyId: action.propertyId, option: action.option ?? null }, planKey: state.planKey + 1 }
    case 'planZoom':
      return { ...state, planZoom: action.open }
    case 'discover':
      return { ...state, preset: action.preset, presetKey: state.presetKey + 1 }
    case 'save': {
      const on = state.saved.includes(action.id)
      return {
        ...state,
        saved: on ? state.saved.filter((x) => x !== action.id) : [...state.saved, action.id],
        status: say(state, on ? `${nameOf(action.id)} removed from saved residences.` : `${nameOf(action.id)} saved.`),
      }
    }
    case 'clearSaved':
      return { ...state, saved: [], status: say(state, 'Saved residences cleared.') }
    case 'compare': {
      if (state.compare.includes(action.id))
        return {
          ...state,
          compare: state.compare.filter((x) => x !== action.id),
          status: say(state, `${nameOf(action.id)} removed from comparison. ${state.compare.length - 1} of ${MAX_COMPARE} selected.`),
        }
      if (state.compare.length >= MAX_COMPARE)
        return { ...state, status: say(state, `You can compare up to ${MAX_COMPARE} residences. Remove one to add ${nameOf(action.id)}.`) }
      return {
        ...state,
        compare: [...state.compare, action.id],
        status: say(state, `${nameOf(action.id)} added to comparison. ${state.compare.length + 1} of ${MAX_COMPARE} selected.`),
      }
    }
    case 'clearCompare':
      return { ...state, compare: [], status: say(state, 'Comparison cleared.') }
    case 'say':
      return { ...state, status: say(state, action.text) }
  }
}

const init = (): State => ({
  menuOpen: false,
  filtersOpen: false,
  detailId: null,
  lightbox: null,
  inquiry: null,
  inquiryKey: 0,
  articleId: null,
  plan: { propertyId: 'solis', option: null },
  planKey: 0,
  planZoom: false,
  preset: null,
  presetKey: 0,
  saved: loadSaved(),
  compare: [],
  status: { text: '', n: 0 },
})

const StoreContext = createContext<{ state: State; dispatch: Dispatch<Action> } | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, init)
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved))
    } catch {
      /* storage unavailable (private mode / disabled) — saved state stays in memory */
    }
  }, [state.saved])
  const value = useMemo(() => ({ state, dispatch }), [state])
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}
