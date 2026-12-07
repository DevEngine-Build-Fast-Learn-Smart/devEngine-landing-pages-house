/* eslint-disable react-refresh/only-export-components -- provider, hook and helpers belong together */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { defaultFinish, productById, type Product } from '../data/catalog.ts'

export type Line = { id: string; config: string; finish: string; qty: number }
export type SavedItem = { id: string; config: string; finish: string }
export type ShippingTier = 'dhaka' | 'outside'

export type LightboxImage = { key: string; alt: string; caption?: string }

export type Dialog =
  | { kind: 'quick'; productId: string }
  | { kind: 'bag' }
  | { kind: 'search' }
  | { kind: 'lightbox'; title: string; items: LightboxImage[]; index: number }
  | null

export type DemoOrder = {
  id: string
  createdAt: string
  customer: {
    name: string
    email: string
    phone: string
    address: string
    city: string
    postal: string
    country: string
  }
  shippingTier: ShippingTier
  paymentMethod: string
  items: Array<{ id: string; name: string; config: string; finish: string; qty: number; unitPrice: number }>
  promoCode: string
  subtotal: number
  discount: number
  shipping: number
  total: number
}

export const COMPARE_LIMIT = 3

export const DELIVERY_TIERS: Record<ShippingTier, { label: string; note: string; fee: number }> = {
  dhaka: { label: 'Inside Dhaka (Sample Furniture Courier)', note: 'Illustrative demo room-delivery estimate', fee: 1200 },
  outside: { label: 'Outside Dhaka (Sample Regional Freight)', note: 'Illustrative demo regional estimate', fee: 2400 },
}

const PROMO_CODES: Record<string, { label: string; compute: (subtotal: number) => number }> = {
  FORME10: { label: '10% sample demonstration discount', compute: (sub) => Math.round(sub * 0.1) },
  HOME5: { label: '৳2,500 sample home preview credit', compute: (sub) => Math.min(sub, 2500) },
}

const KEYS = {
  bag: 'forme-living:bag',
  saved: 'forme-living:wishlist',
  compare: 'forme-living:compare',
  promo: 'forme-living:promo',
  shipping: 'forme-living:shipping',
  recentSearches: 'forme-living:recent-searches',
  recentViewed: 'forme-living:recent-viewed',
  announceDismissed: 'forme-living:announce-dismissed',
  lastOrder: 'forme-living:last-order',
} as const

function readBag(): Line[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEYS.bag) || '[]')
    if (!Array.isArray(raw)) return []
    const valid: Line[] = []
    for (const item of raw) {
      if (typeof item !== 'object' || item === null) continue
      const rec = item as Partial<Line>
      const p = typeof rec.id === 'string' ? productById(rec.id) : undefined
      if (!p || !Number.isInteger(rec.qty) || (rec.qty ?? 0) < 1) continue
      const config = p.configs.some((c) => c.label === rec.config) ? (rec.config as string) : p.configs[0].label
      const finish = p.finishes.some((f) => f.code === rec.finish && f.available)
        ? (rec.finish as string)
        : defaultFinish(p)
      valid.push({ id: p.id, config, finish, qty: rec.qty as number })
    }
    return valid
  } catch {
    return []
  }
}

function readSaved(): SavedItem[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEYS.saved) || '[]')
    if (!Array.isArray(raw)) return []
    const valid: SavedItem[] = []
    for (const item of raw) {
      if (typeof item !== 'object' || item === null) continue
      const rec = item as Partial<SavedItem>
      const p = typeof rec.id === 'string' ? productById(rec.id) : undefined
      if (!p) continue
      const config = p.configs.some((c) => c.label === rec.config) ? (rec.config as string) : p.configs[0].label
      const finish = p.finishes.some((f) => f.code === rec.finish) ? (rec.finish as string) : defaultFinish(p)
      valid.push({ id: p.id, config, finish })
    }
    return valid
  } catch {
    return []
  }
}

function readIds(key: string): string[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(raw) ? raw.filter((v): v is string => typeof v === 'string' && Boolean(productById(v))) : []
  } catch {
    return []
  }
}

function readStrings(key: string): string[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(raw) ? raw.filter((v): v is string => typeof v === 'string' && v.trim() !== '') : []
  } catch {
    return []
  }
}

function readOrder(): DemoOrder | null {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEYS.lastOrder) || 'null')
    if (typeof raw === 'object' && raw !== null && typeof (raw as DemoOrder).id === 'string') {
      return raw as DemoOrder
    }
    return null
  } catch {
    return null
  }
}

export function lineUnitPrice(product: Product, configLabel: string): number {
  return product.configs.find((c) => c.label === configLabel)?.price ?? product.price
}

export const isKnownPromo = (code: string) => code.trim().toUpperCase() in PROMO_CODES
export const promoNote = (code: string) => PROMO_CODES[code.trim().toUpperCase()]?.label ?? ''

export function bagTotals(cart: Line[], promoCode = '', shippingTier: ShippingTier = 'dhaka') {
  const subtotal = cart.reduce((sum, line) => {
    const p = productById(line.id)
    if (!p) return sum
    return sum + lineUnitPrice(p, line.config) * line.qty
  }, 0)
  const key = promoCode.trim().toUpperCase()
  const discount = subtotal > 0 ? (PROMO_CODES[key]?.compute(subtotal) ?? 0) : 0
  const shipping = subtotal > 0 ? DELIVERY_TIERS[shippingTier].fee : 0
  return {
    subtotal,
    discount,
    shipping,
    total: Math.max(0, subtotal - discount + shipping),
  }
}

export function createDemoOrderId(): string {
  const d = new Date().toISOString().slice(2, 10).replace(/-/g, '')
  const n = Math.floor(1000 + Math.random() * 9000)
  return `FRM-DEMO-${d}-${n}`
}

type ShopContextValue = {
  cart: Line[]
  cartCount: number
  saved: SavedItem[]
  compared: string[]
  promoCode: string
  shippingTier: ShippingTier
  recentSearches: string[]
  recentlyViewed: string[]
  announceDismissed: boolean
  lastOrder: DemoOrder | null
  dialog: Dialog
  toast: { id: number; text: string } | null
  add: (product: Product, config?: string, finish?: string, qty?: number, openDrawer?: boolean) => void
  addMany: (items: Array<{ product: Product; config?: string; finish?: string }>) => void
  setQty: (target: Line, qty: number) => void
  updateLineVariant: (target: Line, next: { config?: string; finish?: string }) => void
  removeLine: (target: Line) => void
  clearCart: () => void
  applyPromo: (raw: string) => { ok: boolean; message: string }
  clearPromo: () => void
  setShippingTier: (tier: ShippingTier) => void
  isSaved: (id: string) => boolean
  toggleSaved: (product: Product, config?: string, finish?: string) => void
  clearSaved: () => void
  toggleCompare: (id: string) => void
  replaceCompare: (ids: string[]) => void
  clearCompare: () => void
  recordSearch: (term: string) => void
  recordViewed: (id: string) => void
  dismissAnnouncement: () => void
  placeDemoOrder: (order: DemoOrder) => void
  open: (dialog: Dialog) => void
  close: () => void
  notify: (text: string) => void
}

const ShopContext = createContext<ShopContextValue | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Line[]>(readBag)
  const [saved, setSaved] = useState<SavedItem[]>(readSaved)
  const [compared, setCompared] = useState<string[]>(() => readIds(KEYS.compare).slice(0, COMPARE_LIMIT))
  const [promoCode, setPromoCode] = useState<string>(() => localStorage.getItem(KEYS.promo) || '')
  const [shippingTier, setShippingTierState] = useState<ShippingTier>(() =>
    localStorage.getItem(KEYS.shipping) === 'outside' ? 'outside' : 'dhaka',
  )
  const [recentSearches, setRecentSearches] = useState<string[]>(() => readStrings(KEYS.recentSearches).slice(0, 5))
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => readIds(KEYS.recentViewed).slice(0, 6))
  const [announceDismissed, setAnnounceDismissed] = useState<boolean>(
    () => localStorage.getItem(KEYS.announceDismissed) === '1',
  )
  const [lastOrder, setLastOrder] = useState<DemoOrder | null>(readOrder)
  const [dialog, setDialog] = useState<Dialog>(null)
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.bag, JSON.stringify(cart))
    } catch {
      // ignore storage quota errors
    }
  }, [cart])

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.saved, JSON.stringify(saved))
    } catch {
      // ignore
    }
  }, [saved])

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.compare, JSON.stringify(compared))
    } catch {
      // ignore
    }
  }, [compared])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const notify = useCallback((text: string) => setToast({ id: Date.now(), text }), [])
  const open = useCallback((d: Dialog) => setDialog(d), [])
  const close = useCallback(() => setDialog(null), [])

  const add = useCallback(
    (product: Product, config = product.configs[0].label, finish = defaultFinish(product), qty = 1, openDrawer = true) => {
      setCart((old) => {
        const hit = old.find((l) => l.id === product.id && l.config === config && l.finish === finish)
        if (hit) return old.map((l) => (l === hit ? { ...l, qty: l.qty + qty } : l))
        return [...old, { id: product.id, config, finish, qty }]
      })
      notify(`${product.name} (${finish}) added to your bag`)
      if (openDrawer) setDialog({ kind: 'bag' })
    },
    [notify],
  )

  const addMany = useCallback(
    (items: Array<{ product: Product; config?: string; finish?: string }>) => {
      setCart((old) => {
        let next = [...old]
        for (const item of items) {
          const cfg = item.config || item.product.configs[0].label
          const fin = item.finish || defaultFinish(item.product)
          const hit = next.find((l) => l.id === item.product.id && l.config === cfg && l.finish === fin)
          if (hit) {
            next = next.map((l) => (l === hit ? { ...l, qty: l.qty + 1 } : l))
          } else {
            next.push({ id: item.product.id, config: cfg, finish: fin, qty: 1 })
          }
        }
        return next
      })
      notify(`Added ${items.length} coordinated pieces to your bag`)
      setDialog({ kind: 'bag' })
    },
    [notify],
  )

  const setQty = useCallback((target: Line, qty: number) => {
    setCart((old) =>
      qty < 1
        ? old.filter((l) => !(l.id === target.id && l.config === target.config && l.finish === target.finish))
        : old.map((l) =>
            l.id === target.id && l.config === target.config && l.finish === target.finish ? { ...l, qty } : l,
          ),
    )
  }, [])

  const updateLineVariant = useCallback(
    (target: Line, next: { config?: string; finish?: string }) => {
      const nextCfg = next.config ?? target.config
      const nextFin = next.finish ?? target.finish
      if (nextCfg === target.config && nextFin === target.finish) return
      setCart((old) => {
        const idx = old.findIndex((l) => l.id === target.id && l.config === target.config && l.finish === target.finish)
        if (idx === -1) return old
        const dup = old.find((l, i) => i !== idx && l.id === target.id && l.config === nextCfg && l.finish === nextFin)
        if (dup) {
          return old
            .map((l) => (l === dup ? { ...l, qty: l.qty + target.qty } : l))
            .filter((_, i) => i !== idx)
        }
        return old.map((l, i) => (i === idx ? { ...l, config: nextCfg, finish: nextFin } : l))
      })
      notify('Updated item selection')
    },
    [notify],
  )

  const removeLine = useCallback(
    (target: Line) => {
      setCart((old) =>
        old.filter((l) => !(l.id === target.id && l.config === target.config && l.finish === target.finish)),
      )
      notify('Removed item from bag')
    },
    [notify],
  )

  const clearCart = useCallback(() => {
    setCart([])
    setPromoCode('')
    localStorage.removeItem(KEYS.promo)
  }, [])

  const applyPromo = useCallback(
    (raw: string) => {
      const code = raw.trim().toUpperCase()
      if (!code) return { ok: false, message: 'Enter a demo code such as FORME10 or HOME5.' }
      if (!isKnownPromo(code)) return { ok: false, message: `“${code}” is not a recognised demo code. Try FORME10 or HOME5.` }
      setPromoCode(code)
      localStorage.setItem(KEYS.promo, code)
      notify(`Demo code ${code} applied`)
      return { ok: true, message: `${code} applied — ${promoNote(code)}.` }
    },
    [notify],
  )

  const clearPromo = useCallback(() => {
    setPromoCode('')
    localStorage.removeItem(KEYS.promo)
    notify('Demo code removed')
  }, [notify])

  const setShippingTier = useCallback((tier: ShippingTier) => {
    setShippingTierState(tier)
    localStorage.setItem(KEYS.shipping, tier)
  }, [])

  const isSaved = useCallback((id: string) => saved.some((s) => s.id === id), [saved])

  const toggleSaved = useCallback(
    (product: Product, config = product.configs[0].label, finish = defaultFinish(product)) => {
      setSaved((old) => {
        if (old.some((s) => s.id === product.id)) {
          notify(`Removed ${product.name} from wishlist`)
          return old.filter((s) => s.id !== product.id)
        }
        notify(`Saved ${product.name} to wishlist`)
        return [{ id: product.id, config, finish }, ...old]
      })
    },
    [notify],
  )

  const clearSaved = useCallback(() => {
    setSaved([])
    notify('Wishlist cleared')
  }, [notify])

  const toggleCompare = useCallback(
    (id: string) => {
      const p = productById(id)
      setCompared((old) => {
        if (old.includes(id)) {
          notify(`Removed ${p?.name ?? 'item'} from comparison`)
          return old.filter((x) => x !== id)
        }
        if (old.length >= COMPARE_LIMIT) {
          notify(`Compare supports up to ${COMPARE_LIMIT} products at a time`)
          return old
        }
        notify(`Added ${p?.name ?? 'item'} to comparison`)
        return [...old, id]
      })
    },
    [notify],
  )

  const replaceCompare = useCallback((ids: string[]) => {
    setCompared(ids.filter((id) => Boolean(productById(id))).slice(0, COMPARE_LIMIT))
  }, [])

  const clearCompare = useCallback(() => {
    setCompared([])
    notify('Comparison cleared')
  }, [notify])

  const recordSearch = useCallback((term: string) => {
    const clean = term.trim()
    if (!clean) return
    setRecentSearches((old) => {
      const next = [clean, ...old.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 5)
      localStorage.setItem(KEYS.recentSearches, JSON.stringify(next))
      return next
    })
  }, [])

  const recordViewed = useCallback((id: string) => {
    setRecentlyViewed((old) => {
      const next = [id, ...old.filter((x) => x !== id)].slice(0, 6)
      localStorage.setItem(KEYS.recentViewed, JSON.stringify(next))
      return next
    })
  }, [])

  const dismissAnnouncement = useCallback(() => {
    setAnnounceDismissed(true)
    localStorage.setItem(KEYS.announceDismissed, '1')
  }, [])

  const placeDemoOrder = useCallback((order: DemoOrder) => {
    setLastOrder(order)
    try {
      localStorage.setItem(KEYS.lastOrder, JSON.stringify(order))
    } catch {
      // ignore
    }
    setCart([])
    setPromoCode('')
    localStorage.removeItem(KEYS.promo)
  }, [])

  const cartCount = useMemo(() => cart.reduce((s, l) => s + l.qty, 0), [cart])

  const value = useMemo<ShopContextValue>(
    () => ({
      cart,
      cartCount,
      saved,
      compared,
      promoCode,
      shippingTier,
      recentSearches,
      recentlyViewed,
      announceDismissed,
      lastOrder,
      dialog,
      toast,
      add,
      addMany,
      setQty,
      updateLineVariant,
      removeLine,
      clearCart,
      applyPromo,
      clearPromo,
      setShippingTier,
      isSaved,
      toggleSaved,
      clearSaved,
      toggleCompare,
      replaceCompare,
      clearCompare,
      recordSearch,
      recordViewed,
      dismissAnnouncement,
      placeDemoOrder,
      open,
      close,
      notify,
    }),
    [
      cart,
      cartCount,
      saved,
      compared,
      promoCode,
      shippingTier,
      recentSearches,
      recentlyViewed,
      announceDismissed,
      lastOrder,
      dialog,
      toast,
      add,
      addMany,
      setQty,
      updateLineVariant,
      removeLine,
      clearCart,
      applyPromo,
      clearPromo,
      setShippingTier,
      isSaved,
      toggleSaved,
      clearSaved,
      toggleCompare,
      replaceCompare,
      clearCompare,
      recordSearch,
      recordViewed,
      dismissAnnouncement,
      placeDemoOrder,
      open,
      close,
      notify,
    ],
  )

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used inside ShopProvider')
  return ctx
}
