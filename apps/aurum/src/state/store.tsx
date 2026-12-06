import { createContext, useContext, useMemo, useReducer, type Dispatch, type ReactNode } from 'react'
import { budgets } from '../data/budgets.ts'
import type { DemoCard } from '../data/cards.ts'
import type { CategoryId } from '../data/categories.ts'
import type { TxType } from '../data/transactions.ts'
import type { Range } from '../lib/finance.ts'

/**
 * One predictable store for the whole demonstration. Everything here is local UI state:
 * nothing is persisted, transmitted or connected to any financial system.
 */
export type DashTab = 'overview' | 'cards' | 'activity' | 'insights' | 'budgets' | 'goals'
export type QuickAction = 'transfer' | 'request' | 'add' | null

export interface TxFilters {
  query: string
  category: CategoryId | 'all'
  type: TxType | 'all'
  sort: 'newest' | 'oldest' | 'amount-desc' | 'amount-asc'
}

// eslint-disable-next-line react-refresh/only-export-components
export const defaultTxFilters: TxFilters = { query: '', category: 'all', type: 'all', sort: 'newest' }

interface State {
  balanceHidden: boolean
  tab: DashTab
  card: DemoCard['id']
  frozen: Record<DemoCard['id'], boolean>
  cardDetails: boolean
  range: Range
  focusCategory: CategoryId | null
  tx: TxFilters
  openTx: string | null
  limits: Record<string, number>
  budget: CategoryId
  goal: string
  contributions: Record<string, number>
  quick: QuickAction
  menuOpen: boolean
  signInOpen: boolean
  toast: string | null
}

export type Action =
  | { type: 'toggle-balance' }
  | { type: 'tab'; tab: DashTab }
  | { type: 'card'; card: DemoCard['id'] }
  | { type: 'freeze'; card: DemoCard['id'] }
  | { type: 'card-details' }
  | { type: 'range'; range: Range }
  | { type: 'focus-category'; category: CategoryId | null }
  | { type: 'tx'; patch: Partial<TxFilters> }
  | { type: 'reset-tx' }
  | { type: 'open-tx'; id: string | null }
  | { type: 'limit'; category: string; limit: number }
  | { type: 'reset-limits' }
  | { type: 'budget'; category: CategoryId }
  | { type: 'goal'; id: string }
  | { type: 'contribute'; id: string; amount: number }
  | { type: 'quick'; action: QuickAction }
  | { type: 'menu'; open: boolean }
  | { type: 'sign-in'; open: boolean }
  | { type: 'toast'; message: string | null }

const initialLimits = Object.fromEntries(budgets.map((b) => [b.category, b.limit]))

const initial: State = {
  balanceHidden: false,
  tab: 'overview',
  card: 'signature',
  frozen: { signature: false, virtual: false },
  cardDetails: false,
  range: 'month',
  focusCategory: null,
  tx: defaultTxFilters,
  openTx: null,
  limits: initialLimits,
  budget: 'food',
  goal: 'home',
  contributions: {},
  quick: null,
  menuOpen: false,
  signInOpen: false,
  toast: null,
}

// eslint-disable-next-line react-refresh/only-export-components
export const LIMIT_RANGE = { min: 25, max: 2000 } as const

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'toggle-balance':
      return { ...s, balanceHidden: !s.balanceHidden }
    case 'tab':
      return { ...s, tab: a.tab }
    case 'card':
      return { ...s, card: a.card }
    case 'freeze':
      return { ...s, frozen: { ...s.frozen, [a.card]: !s.frozen[a.card] } }
    case 'card-details':
      return { ...s, cardDetails: !s.cardDetails }
    case 'range':
      return { ...s, range: a.range, focusCategory: null }
    case 'focus-category':
      return { ...s, focusCategory: a.category }
    case 'tx':
      return { ...s, tx: { ...s.tx, ...a.patch } }
    case 'reset-tx':
      return { ...s, tx: defaultTxFilters }
    case 'open-tx':
      return { ...s, openTx: a.id }
    case 'limit': {
      const limit = Math.min(LIMIT_RANGE.max, Math.max(LIMIT_RANGE.min, Math.round(a.limit)))
      return { ...s, limits: { ...s.limits, [a.category]: limit } }
    }
    case 'reset-limits':
      return { ...s, limits: initialLimits }
    case 'budget':
      return { ...s, budget: a.category }
    case 'goal':
      return { ...s, goal: a.id }
    case 'contribute':
      return { ...s, contributions: { ...s.contributions, [a.id]: Math.max(0, a.amount) } }
    case 'quick':
      return { ...s, quick: a.action }
    case 'menu':
      return { ...s, menuOpen: a.open }
    case 'sign-in':
      return { ...s, signInOpen: a.open }
    case 'toast':
      return { ...s, toast: a.message }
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
