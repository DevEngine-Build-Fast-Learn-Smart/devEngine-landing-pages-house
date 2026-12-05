import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type Dispatch, type ReactNode } from 'react'
import { categoryLabels } from '../data/collections.ts'
import { products, type CategoryId } from '../data/products.ts'
import { addToBag, bagCount, bagSubtotal, lineKey, MAX_QTY, resolveBag, sanitizeBag, type BagItem, type BagLine } from '../lib/bag.ts'
import { applyFilters, defaultFilters, type ShopFilters } from '../lib/catalog.ts'
import { scrollToSection } from '../lib/scroll.ts'

/**
 * Storefront state: bag, wishlist, overlays and shop filters.
 * A single reducer + context — no external state library. Bag and wishlist are
 * persisted to localStorage (validated on read; failures are ignored).
 */

export type Panel = 'bag' | 'wishlist' | 'filters' | 'menu' | 'account' | 'checkout' | null

interface State {
  bag: BagItem[]
  wishlist: string[]
  panel: Panel
  quickView: string | null
  filters: ShopFilters
  toast: { id: number; text: string } | null
}

type Action =
  | { type: 'add'; item: BagItem; productName: string }
  | { type: 'setQty'; key: string; quantity: number }
  | { type: 'remove'; key: string }
  | { type: 'toggleWish'; id: string }
  | { type: 'panel'; panel: Panel }
  | { type: 'quickView'; id: string | null }
  | { type: 'filters'; patch: Partial<ShopFilters> }
  | { type: 'resetFilters' }
  | { type: 'toast'; text: string | null }

const STORAGE_KEY = 'velora-demo-v1'

function load(): Pick<State, 'bag' | 'wishlist'> {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as { bag?: unknown; wishlist?: unknown } | null
    const known = new Set(products.map((p) => p.id))
    return {
      // Keep only lines that still match the catalogue (unknown products/colours/sizes are dropped).
      bag: resolveBag(sanitizeBag(raw?.bag)).map(({ productId, colorId, size, quantity }) => ({ productId, colorId, size, quantity })),
      wishlist: Array.isArray(raw?.wishlist) ? raw.wishlist.filter((id): id is string => typeof id === 'string' && known.has(id)) : [],
    }
  } catch {
    return { bag: [], wishlist: [] }
  }
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add':
      return { ...state, bag: addToBag(state.bag, action.item), toast: { id: Date.now(), text: `${action.productName} added to your bag` } }
    case 'setQty':
      return {
        ...state,
        bag: state.bag.map((i) => (lineKey(i) === action.key ? { ...i, quantity: Math.max(1, Math.min(MAX_QTY, action.quantity)) } : i)),
      }
    case 'remove':
      return { ...state, bag: state.bag.filter((i) => lineKey(i) !== action.key) }
    case 'toggleWish': {
      const has = state.wishlist.includes(action.id)
      const name = products.find((p) => p.id === action.id)?.name ?? 'Item'
      return {
        ...state,
        wishlist: has ? state.wishlist.filter((id) => id !== action.id) : [...state.wishlist, action.id],
        toast: { id: Date.now(), text: has ? `${name} removed from your wishlist` : `${name} saved to your wishlist` },
      }
    }
    case 'panel':
      return { ...state, panel: action.panel }
    case 'quickView':
      return { ...state, quickView: action.id }
    case 'filters':
      return { ...state, filters: { ...state.filters, ...action.patch } }
    case 'resetFilters':
      return { ...state, filters: defaultFilters }
    case 'toast':
      return { ...state, toast: action.text ? { id: Date.now(), text: action.text } : null }
  }
}

interface Store extends State {
  lines: BagLine[]
  count: number
  subtotal: number
  results: ReturnType<typeof applyFilters>
  dispatch: Dispatch<Action>
  openPanel: (panel: Panel) => void
  showCategory: (category: CategoryId) => void
}

const StoreContext = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    ...load(),
    panel: null,
    quickView: null,
    filters: defaultFilters,
    toast: null,
  }))

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ bag: state.bag, wishlist: state.wishlist }))
    } catch {
      /* storage unavailable (private mode) — the demo still works in memory */
    }
  }, [state.bag, state.wishlist])

  const lines = useMemo(() => resolveBag(state.bag), [state.bag])
  const results = useMemo(() => applyFilters(products, state.filters, (id) => categoryLabels[id]), [state.filters])
  const openPanel = useCallback((panel: Panel) => dispatch({ type: 'panel', panel }), [])
  const showCategory = useCallback((category: CategoryId) => {
    dispatch({ type: 'filters', patch: { ...defaultFilters, category } })
    scrollToSection('shop')
  }, [])

  const value = useMemo<Store>(
    () => ({ ...state, lines, count: bagCount(lines), subtotal: bagSubtotal(lines), results, dispatch, openPanel, showCategory }),
    [state, lines, results, openPanel, showCategory],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore(): Store {
  const store = useContext(StoreContext)
  if (!store) throw new Error('useStore must be used inside <StoreProvider>')
  return store
}
