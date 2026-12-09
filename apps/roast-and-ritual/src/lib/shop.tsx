/* eslint-disable react-refresh/only-export-components -- provider plus pure helpers */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { productById, type BrewId, type CollectionId, type Grind, type Product } from '../data/catalog.ts'

export type CartLine = { id: string; size: string; grind?: Grind; qty: number }
export type Dialog =
  | { type: 'quick'; id: string }
  | { type: 'search' }
  | { type: 'wishlist' }
  | { type: 'bag' }
  | { type: 'checkout' }
  | { type: 'menu' }
  | null
export type Filter = CollectionId | 'all'

const CART_KEY = 'roast-ritual:bag:v1'
const WISH_KEY = 'roast-ritual:wishlist:v1'
export const MAX_QTY = 10

export const lineKey = (line: Pick<CartLine, 'id' | 'size' | 'grind'>) => `${line.id}|${line.size}|${line.grind ?? ''}`

/** Unit price for a line, read from the catalogue so stored prices can never drift. */
export function unitPrice(line: Pick<CartLine, 'id' | 'size'>) {
  return productById(line.id)?.sizes.find((s) => s.label === line.size)?.price ?? 0
}

function isValidLine(value: unknown): value is CartLine {
  if (!value || typeof value !== 'object') return false
  const line = value as CartLine
  const product = productById(line.id)
  if (!product || !product.sizes.some((s) => s.label === line.size)) return false
  if (line.grind !== undefined && !product.grinds?.includes(line.grind)) return false
  if (product.grinds && line.grind === undefined) return false
  return Number.isInteger(line.qty) && line.qty >= 1 && line.qty <= MAX_QTY
}

function load<T>(key: string, guard: (v: unknown) => v is T): T[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(raw) ? raw.filter(guard) : []
  } catch {
    return []
  }
}
const save = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable: the session still works in memory */
  }
}
const isProductId = (v: unknown): v is string => typeof v === 'string' && !!productById(v)

/** Demo order reference — generated outside render so components stay pure. */
export function demoReference() {
  const stamp = Date.now().toString(36).slice(-4).toUpperCase()
  const random = Math.floor(Math.random() * 36 ** 3)
    .toString(36)
    .padStart(3, '0')
    .toUpperCase()
  return `RR-DEMO-${stamp}${random}`
}

export function scrollToId(id: string) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' })
}

type ShopValue = {
  cart: CartLine[]
  count: number
  subtotal: number
  add: (product: Product, size: string, grind: Grind | undefined, qty?: number) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
  wishlist: string[]
  isSaved: (id: string) => boolean
  toggleSaved: (product: Product) => void
  dialog: Dialog
  open: (next: Dialog) => void
  close: () => void
  filter: Filter
  brew: BrewId | null
  /** Set the grid filter (and optionally a brew method), then scroll to the shop. */
  shop: (filter: Filter, brew?: BrewId | null) => void
  setFilter: (filter: Filter) => void
  clearBrew: () => void
  message: string
  announce: (text: string) => void
  bump: number
}

const ShopContext = createContext<ShopValue | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => load(CART_KEY, isValidLine))
  const [wishlist, setWishlist] = useState<string[]>(() => load(WISH_KEY, isProductId))
  const [dialog, setDialog] = useState<Dialog>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [brew, setBrew] = useState<BrewId | null>(null)
  const [message, setMessage] = useState('')
  const [bump, setBump] = useState(0)

  useEffect(() => save(CART_KEY, cart), [cart])
  useEffect(() => save(WISH_KEY, wishlist), [wishlist])
  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => setMessage(''), 3200)
    return () => window.clearTimeout(timer)
  }, [message])

  const announce = useCallback((text: string) => setMessage(text), [])

  const add = useCallback((product: Product, size: string, grind: Grind | undefined, qty = 1) => {
    const key = lineKey({ id: product.id, size, grind })
    setCart((prev) => {
      const existing = prev.find((line) => lineKey(line) === key)
      if (existing) return prev.map((line) => (line === existing ? { ...line, qty: Math.min(MAX_QTY, line.qty + qty) } : line))
      return [...prev, { id: product.id, size, grind, qty: Math.min(MAX_QTY, qty) }]
    })
    setBump((n) => n + 1)
    setMessage(`Added ${product.name}, ${[size, grind].filter(Boolean).join(', ')}, to your bag.`)
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      qty < 1 ? prev.filter((l) => lineKey(l) !== key) : prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
    )
  }, [])
  const remove = useCallback((key: string) => setCart((prev) => prev.filter((l) => lineKey(l) !== key)), [])
  const clear = useCallback(() => setCart([]), [])

  const toggleSaved = useCallback(
    (product: Product) => {
      const saved = wishlist.includes(product.id)
      setWishlist((prev) => (saved ? prev.filter((id) => id !== product.id) : [...prev, product.id]))
      setMessage(saved ? `Removed ${product.name} from your wishlist.` : `Saved ${product.name} to your wishlist.`)
    },
    [wishlist],
  )

  const shop = useCallback((next: Filter, nextBrew: BrewId | null = null) => {
    setFilter(next)
    setBrew(nextBrew)
    setDialog(null)
    window.requestAnimationFrame(() => scrollToId('shop'))
  }, [])

  const value = useMemo<ShopValue>(
    () => ({
      cart,
      count: cart.reduce((n, l) => n + l.qty, 0),
      subtotal: cart.reduce((n, l) => n + unitPrice(l) * l.qty, 0),
      add,
      setQty,
      remove,
      clear,
      wishlist,
      isSaved: (id) => wishlist.includes(id),
      toggleSaved,
      dialog,
      open: setDialog,
      close: () => setDialog(null),
      filter,
      brew,
      shop,
      setFilter: (next) => {
        setFilter(next)
        setBrew(null)
      },
      clearBrew: () => setBrew(null),
      message,
      announce,
      bump,
    }),
    [cart, add, setQty, remove, clear, wishlist, toggleSaved, dialog, filter, brew, shop, message, announce, bump],
  )

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used inside ShopProvider')
  return ctx
}
