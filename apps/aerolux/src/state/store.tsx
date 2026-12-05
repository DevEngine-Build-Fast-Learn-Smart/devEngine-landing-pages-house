import { createContext, useContext, useMemo, useReducer, type Dispatch, type ReactNode } from 'react'
import type { DestinationId } from '../data/destinations.ts'
import { defaultFilters, type StayFilters } from '../lib/catalog.ts'

/** What the inquiry form should be pre-filled with (from the hero bar or a property). */
export interface InquiryPrefill {
  destinationId?: DestinationId | ''
  propertyId?: string
  checkIn?: string
  checkOut?: string
  adults?: number
  children?: number
  rooms?: number
}

interface State {
  filters: StayFilters
  propertyId: string | null
  storyId: string | null
  searchOpen: boolean
  menuOpen: boolean
  prefill: InquiryPrefill
  prefillVersion: number
}

export type Action =
  | { type: 'filter'; patch: Partial<StayFilters> }
  | { type: 'reset-filters' }
  | { type: 'open-property'; id: string | null }
  | { type: 'open-story'; id: string | null }
  | { type: 'search'; open: boolean }
  | { type: 'menu'; open: boolean }
  | { type: 'prefill'; prefill: InquiryPrefill }

const initial: State = {
  filters: defaultFilters,
  propertyId: null,
  storyId: null,
  searchOpen: false,
  menuOpen: false,
  prefill: {},
  prefillVersion: 0,
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'filter':
      return { ...state, filters: { ...state.filters, ...action.patch } }
    case 'reset-filters':
      return { ...state, filters: { ...defaultFilters, sort: state.filters.sort } }
    case 'open-property':
      return { ...state, propertyId: action.id }
    case 'open-story':
      return { ...state, storyId: action.id }
    case 'search':
      return { ...state, searchOpen: action.open }
    case 'menu':
      return { ...state, menuOpen: action.open }
    case 'prefill':
      return { ...state, prefill: action.prefill, prefillVersion: state.prefillVersion + 1 }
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

// eslint-disable-next-line react-refresh/only-export-components
export const setDestination = (id: DestinationId | null): Action => ({ type: 'filter', patch: { destination: id } })
