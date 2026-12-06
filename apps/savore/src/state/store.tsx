import { createContext, useContext, useMemo, useReducer, type Dispatch, type ReactNode } from 'react'

export type ExperienceChoice = 'standard' | 'tasting' | 'private'

export interface State {
  menuOpen: boolean
  dishId: string | null
  articleId: string | null
  galleryIndex: number | null
  /** Experience pre-selected in the reservation form (bumped `presetKey` re-applies it). */
  preset: ExperienceChoice | null
  presetKey: number
}

export type Action =
  | { type: 'menu'; open: boolean }
  | { type: 'dish'; id: string | null }
  | { type: 'article'; id: string | null }
  | { type: 'gallery'; index: number | null }
  | { type: 'preset'; experience: ExperienceChoice }

const initial: State = { menuOpen: false, dishId: null, articleId: null, galleryIndex: null, preset: null, presetKey: 0 }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'menu':
      return { ...state, menuOpen: action.open }
    case 'dish':
      return { ...state, dishId: action.id }
    case 'article':
      return { ...state, articleId: action.id }
    case 'gallery':
      return { ...state, galleryIndex: action.index }
    case 'preset':
      return { ...state, preset: action.experience, presetKey: state.presetKey + 1 }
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
