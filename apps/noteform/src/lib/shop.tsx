/* eslint-disable react-refresh/only-export-components -- provider plus pure helpers */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { describe, priceOf, productById, type CategoryId, type Config, type Product } from '../data/catalog.ts'

export type CartLine = Config & { id: string; qty: number }
export type Dialog =
  | { type: 'quick'; id: string; editKey?: string }
  | { type: 'set'; id: string }
  | { type: 'search' }
  | { type: 'wishlist' }
  | { type: 'bag' }
  | { type: 'checkout' }
  | { type: 'menu' }
  | null
export type Filter = CategoryId | 'all'

const CART_KEY = 'noteform:bag:v1'
const WISH_KEY = 'noteform:wishlist:v1'
export const MAX_QTY = 10
export const TEXT_MAX = 14
export const TEXT_PATTERN = /^[A-Za-z0-9 .&'-]*$/

export const lineKey = (l: Omit<CartLine, 'qty'>) =>
  [l.id, l.format, l.ruling, l.color, l.layout, l.ink, l.text?.trim()].map((v) => v ?? '').join('|')

export const linePrice = (l: Pick<CartLine, 'id' | 'format'>) => {
  const p = productById(l.id)
  return p ? priceOf(p, l.format) : 0
}

/** Every stored line is re-checked against the catalogue, so stale or edited storage can't break the bag. */
function isValidLine(v: unknown): v is CartLine {
  if (!v || typeof v !== 'object') return false
  const l = v as CartLine
  const p = productById(l.id)
  if (!p || !p.formats.some((f) => f.label === l.format)) return false
  const ok = <T,>(value: T | undefined, list: T[] | undefined) => (list ? value !== undefined && list.includes(value) : value === undefined)
  if (!ok(l.ruling, p.rulings) || !ok(l.layout, p.layouts) || !ok(l.ink, p.inks)) return false
  if (!ok(l.color, p.colors?.map((c) => c.name))) return false
  if (l.text !== undefined && (!p.customizable || l.text.length > TEXT_MAX || !TEXT_PATTERN.test(l.text))) return false
  return Number.isInteger(l.qty) && l.qty >= 1 && l.qty <= MAX_QTY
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
    /* storage unavailable — the session still works in memory */
  }
}
const isProductId = (v: unknown): v is string => typeof v === 'string' && !!productById(v)

/** Demo order reference, generated outside render. */
export function demoReference() {
  const stamp = Date.now().toString(36).slice(-4).toUpperCase()
  const rnd = Math.floor(Math.random() * 36 ** 3)
    .toString(36)
    .padStart(3, '0')
    .toUpperCase()
  return `NF-DEMO-${stamp}${rnd}`
}

export function scrollToId(id: string) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' })
}

const clean = (c: Config): Config => ({ ...c, text: c.text?.trim() ? c.text.trim() : undefined })

type ShopValue = {
  cart: CartLine[]
  count: number
  subtotal: number
  add: (p: Product, config: Config, qty?: number, quiet?: boolean) => void
  replace: (oldKey: string, p: Product, config: Config, qty: number) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
  wishlist: string[]
  isSaved: (id: string) => boolean
  toggleSaved: (p: Product) => void
  dialog: Dialog
  open: (d: Dialog) => void
  close: () => void
  filter: Filter
  setFilter: (f: Filter) => void
  shop: (f: Filter) => void
  message: string
  announce: (m: string) => void
  bump: number
}

const ShopContext = createContext<ShopValue | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => load(CART_KEY, isValidLine))
  const [wishlist, setWishlist] = useState<string[]>(() => load(WISH_KEY, isProductId))
  const [dialog, setDialog] = useState<Dialog>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [message, setMessage] = useState('')
  const [bump, setBump] = useState(0)

  useEffect(() => save(CART_KEY, cart), [cart])
  useEffect(() => save(WISH_KEY, wishlist), [wishlist])
  useEffect(() => {
    if (!message) return
    const t = window.setTimeout(() => setMessage(''), 3200)
    return () => window.clearTimeout(t)
  }, [message])

  const merge = (prev: CartLine[], line: CartLine) => {
    const key = lineKey(line)
    const hit = prev.find((l) => lineKey(l) === key)
    return hit
      ? prev.map((l) => (l === hit ? { ...l, qty: Math.min(MAX_QTY, l.qty + line.qty) } : l))
      : [...prev, { ...line, qty: Math.min(MAX_QTY, line.qty) }]
  }

  const add = useCallback((p: Product, config: Config, qty = 1, quiet = false) => {
    setCart((prev) => merge(prev, { ...clean(config), id: p.id, qty }))
    setBump((n) => n + 1)
    if (!quiet) setMessage(`Added ${p.name} (${describe(p, config)}) to your bag.`)
  }, [])

  const replace = useCallback((oldKey: string, p: Product, config: Config, qty: number) => {
    setCart((prev) => {
      const index = prev.findIndex((l) => lineKey(l) === oldKey)
      const rest = prev.filter((_, i) => i !== index)
      const line: CartLine = { ...clean(config), id: p.id, qty }
      const key = lineKey(line)
      if (rest.some((l) => lineKey(l) === key)) return merge(rest, line)
      if (index < 0) return [...rest, line]
      return [...rest.slice(0, index), line, ...rest.slice(index)]
    })
    setMessage(`Updated ${p.name} in your bag.`)
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      qty < 1 ? prev.filter((l) => lineKey(l) !== key) : prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
    )
  }, [])
  const remove = useCallback((key: string) => setCart((prev) => prev.filter((l) => lineKey(l) !== key)), [])
  const clear = useCallback(() => setCart([]), [])

  const toggleSaved = useCallback(
    (p: Product) => {
      const saved = wishlist.includes(p.id)
      setWishlist((prev) => (saved ? prev.filter((id) => id !== p.id) : [...prev, p.id]))
      setMessage(saved ? `Removed ${p.name} from your wishlist.` : `Saved ${p.name} to your wishlist.`)
    },
    [wishlist],
  )

  const shop = useCallback((f: Filter) => {
    setFilter(f)
    setDialog(null)
    window.requestAnimationFrame(() => scrollToId('shop'))
  }, [])

  const value = useMemo<ShopValue>(
    () => ({
      cart,
      count: cart.reduce((n, l) => n + l.qty, 0),
      subtotal: cart.reduce((n, l) => n + linePrice(l) * l.qty, 0),
      add,
      replace,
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
      setFilter,
      shop,
      message,
      announce: setMessage,
      bump,
    }),
    [cart, add, replace, setQty, remove, clear, wishlist, toggleSaved, dialog, filter, shop, message, bump],
  )
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used inside ShopProvider')
  return ctx
}
