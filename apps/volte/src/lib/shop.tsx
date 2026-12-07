/* eslint-disable react-refresh/only-export-components -- provider, hook and helpers belong together */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { productById, type Product } from '../data/catalog.ts'

/**
 * Local demo shopping state: bag, saved products, comparison, toasts and the open dialog.
 * Bag, saved and comparison persist in localStorage; stored ids are checked against the
 * catalogue on load so renamed or removed products never break the page.
 */
export type Line = { id: string; color: string; quantity: number }
export type Dialog = { kind: 'quick'; productId: string } | { kind: 'bag' } | { kind: 'search' } | null

export const COMPARE_LIMIT = 3
export const DEMO_DELIVERY = 590
const CODES: Record<string, (subtotal: number) => number> = {
  VOLTE10: (subtotal) => Math.round(subtotal * 0.1),
  WELCOME5: () => 500,
}

const KEYS = { bag: 'volte:cart', saved: 'volte:wishlist', compare: 'volte:compare' } as const

function readIds(key: string): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string' && Boolean(productById(id))) : []
  } catch {
    return []
  }
}

function readBag(): Line[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEYS.bag) || '[]')
    if (!Array.isArray(value)) return []
    return value.filter(
      (line): line is Line =>
        typeof line === 'object' && line !== null && typeof line.id === 'string' && typeof line.color === 'string' &&
        Number.isInteger(line.quantity) && line.quantity > 0 && Boolean(productById(line.id)),
    )
  } catch {
    return []
  }
}

export function bagTotals(bag: Line[], code = '') {
  const subtotal = bag.reduce((sum, line) => sum + (productById(line.id)?.price ?? 0) * line.quantity, 0)
  const discount = subtotal ? (CODES[code.trim().toUpperCase()]?.(subtotal) ?? 0) : 0
  const delivery = subtotal ? DEMO_DELIVERY : 0
  return { subtotal, discount, delivery, total: subtotal - discount + delivery }
}

export const isKnownCode = (code: string) => code.trim().toUpperCase() in CODES

type ShopState = {
  bag: Line[]
  saved: string[]
  compared: string[]
  count: number
  code: string
  dialog: Dialog
  toast: { id: number; text: string } | null
  add: (product: Product, color?: string, quantity?: number) => void
  setQuantity: (line: Line, quantity: number) => void
  toggleSaved: (id: string) => void
  toggleCompare: (id: string) => void
  clearCompare: () => void
  replaceCompare: (ids: string[]) => void
  setCode: (code: string) => void
  clearBag: () => void
  open: (dialog: Dialog) => void
  close: () => void
  notify: (text: string) => void
}

const ShopContext = createContext<ShopState | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<Line[]>(readBag)
  const [saved, setSaved] = useState<string[]>(() => readIds(KEYS.saved))
  const [compared, setCompared] = useState<string[]>(() => readIds(KEYS.compare).slice(0, COMPARE_LIMIT))
  const [code, setCode] = useState('')
  const [dialog, setDialog] = useState<Dialog>(null)
  const [toast, setToast] = useState<ShopState['toast']>(null)

  useEffect(() => localStorage.setItem(KEYS.bag, JSON.stringify(bag)), [bag])
  useEffect(() => localStorage.setItem(KEYS.saved, JSON.stringify(saved)), [saved])
  useEffect(() => localStorage.setItem(KEYS.compare, JSON.stringify(compared)), [compared])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const notify = useCallback((text: string) => setToast({ id: Date.now(), text }), [])

  const add = useCallback(
    (product: Product, color = product.colors[0], quantity = 1) => {
      setBag((old) => {
        const found = old.find((line) => line.id === product.id && line.color === color)
        return found
          ? old.map((line) => (line === found ? { ...line, quantity: line.quantity + quantity } : line))
          : [...old, { id: product.id, color, quantity }]
      })
      notify(`${product.name} (${color}) added to your demo bag.`)
    },
    [notify],
  )

  const setQuantity = useCallback((target: Line, quantity: number) => {
    setBag((old) =>
      quantity < 1
        ? old.filter((line) => !(line.id === target.id && line.color === target.color))
        : old.map((line) => (line.id === target.id && line.color === target.color ? { ...line, quantity: Math.min(quantity, 9) } : line)),
    )
  }, [])

  const toggleSaved = useCallback(
    (id: string) => {
      const name = productById(id)?.name ?? 'Product'
      const removing = saved.includes(id)
      setSaved(removing ? saved.filter((x) => x !== id) : [...saved, id])
      notify(removing ? `${name} removed from saved.` : `${name} saved for later.`)
    },
    [saved, notify],
  )

  const toggleCompare = useCallback(
    (id: string) => {
      if (compared.includes(id)) {
        setCompared(compared.filter((x) => x !== id))
        return
      }
      if (compared.length >= COMPARE_LIMIT) {
        notify(`Compare up to ${COMPARE_LIMIT} products at a time. Remove one to add another.`)
        return
      }
      setCompared([...compared, id])
      notify(`${productById(id)?.name ?? 'Product'} added to comparison.`)
    },
    [compared, notify],
  )

  const value = useMemo<ShopState>(
    () => ({
      bag,
      saved,
      compared,
      count: bag.reduce((sum, line) => sum + line.quantity, 0),
      code,
      dialog,
      toast,
      add,
      setQuantity,
      toggleSaved,
      toggleCompare,
      clearCompare: () => setCompared([]),
      replaceCompare: (ids: string[]) => setCompared(ids.filter((id) => productById(id)).slice(0, COMPARE_LIMIT)),
      setCode,
      clearBag: () => setBag([]),
      open: setDialog,
      close: () => setDialog(null),
      notify,
    }),
    [bag, saved, compared, code, dialog, toast, add, setQuantity, toggleSaved, toggleCompare, notify],
  )

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const value = useContext(ShopContext)
  if (!value) throw new Error('useShop must be used inside <ShopProvider>')
  return value
}

export type DemoOrder = { ref: string; items: number; total: number }
const ORDER_KEY = 'volte:order'

/** Records a preview order reference for the confirmation page. Nothing leaves the browser. */
export function saveDemoOrder(items: number, total: number): DemoOrder {
  const order = { ref: `VLT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`, items, total }
  sessionStorage.setItem(ORDER_KEY, JSON.stringify(order))
  return order
}

export function readDemoOrder(): DemoOrder | null {
  try {
    const value: unknown = JSON.parse(sessionStorage.getItem(ORDER_KEY) || 'null')
    if (value && typeof value === 'object' && 'ref' in value && 'items' in value && 'total' in value) return value as DemoOrder
  } catch {
    /* fall through */
  }
  return null
}
