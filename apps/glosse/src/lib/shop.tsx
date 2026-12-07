/* eslint-disable react-refresh/only-export-components -- provider, hook and helpers belong together */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { defaultShade, productById, sizeOf, type Product } from '../data/catalog.ts'

export type Line = { id: string; size: string; shade: string; qty: number }
export type SavedItem = { id: string; size: string; shade: string }
export type ShippingZone = 'dhaka' | 'outside'

export type LightboxImage = { src?: string; key?: string; alt: string; caption?: string }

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
  shippingZone: ShippingZone
  paymentMethod: string
  items: Array<{ id: string; name: string; size: string; shade: string; qty: number; unitPrice: number }>
  promoCode: string
  subtotal: number
  discount: number
  shipping: number
  total: number
}

export const SHIPPING_FEES: Record<ShippingZone, { label: string; note: string; fee: number }> = {
  dhaka: { label: 'Inside Dhaka (Sample)', note: 'Demonstration standard estimate', fee: 120 },
  outside: { label: 'Outside Dhaka (Sample)', note: 'Demonstration nationwide estimate', fee: 220 },
}

const PROMO_CODES: Record<string, { label: string; compute: (subtotal: number) => number }> = {
  GLOSSE10: { label: '10% sample preview discount', compute: (subtotal) => Math.round(subtotal * 0.1) },
  RITUAL5: { label: '৳500 sample ritual credit', compute: (subtotal) => Math.min(subtotal, 500) },
}

const KEYS = {
  bag: 'glosse:bag',
  saved: 'glosse:saved',
  promo: 'glosse:promo',
  shipping: 'glosse:shipping',
  recentSearches: 'glosse:recent-searches',
  recentViewed: 'glosse:recent-viewed',
  announceDismissed: 'glosse:announce-dismissed',
  lastOrder: 'glosse:last-order',
} as const

function readBag(): Line[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEYS.bag) || '[]')
    if (!Array.isArray(raw)) return []
    const valid: Line[] = []
    for (const item of raw) {
      if (typeof item !== 'object' || item === null) continue
      const rec = item as Partial<Line>
      const product = typeof rec.id === 'string' ? productById(rec.id) : undefined
      if (!product || !Number.isInteger(rec.qty) || (rec.qty ?? 0) < 1) continue
      const size = product.sizes.some((s) => s.label === rec.size) ? (rec.size as string) : product.sizes[0].label
      const shade =
        product.shades && rec.shade && product.shades.some((s) => s.code === rec.shade && s.available)
          ? rec.shade
          : defaultShade(product)
      valid.push({ id: product.id, size, shade, qty: rec.qty as number })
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
    for (const entry of raw) {
      if (typeof entry === 'string') {
        const product = productById(entry)
        if (product) valid.push({ id: product.id, size: product.sizes[0].label, shade: defaultShade(product) })
      } else if (typeof entry === 'object' && entry !== null) {
        const rec = entry as Partial<SavedItem>
        const product = typeof rec.id === 'string' ? productById(rec.id) : undefined
        if (!product) continue
        const size = product.sizes.some((s) => s.label === rec.size) ? (rec.size as string) : product.sizes[0].label
        const shade =
          product.shades && rec.shade && product.shades.some((s) => s.code === rec.shade)
            ? rec.shade
            : defaultShade(product)
        valid.push({ id: product.id, size, shade })
      }
    }
    return valid
  } catch {
    return []
  }
}

function readStringArray(key: string): string[] {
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

export const isKnownPromo = (code: string) => code.trim().toUpperCase() in PROMO_CODES
export const promoDescription = (code: string) => PROMO_CODES[code.trim().toUpperCase()]?.label ?? ''

export function bagTotals(cart: Line[], promoCode = '', shippingZone: ShippingZone = 'dhaka') {
  const subtotal = cart.reduce((sum, line) => {
    const product = productById(line.id)
    if (!product) return sum
    return sum + sizeOf(product, line.size).price * line.qty
  }, 0)
  const key = promoCode.trim().toUpperCase()
  const discount = subtotal > 0 ? (PROMO_CODES[key]?.compute(subtotal) ?? 0) : 0
  const shipping = subtotal > 0 ? SHIPPING_FEES[shippingZone].fee : 0
  return {
    subtotal,
    discount,
    shipping,
    total: Math.max(0, subtotal - discount + shipping),
  }
}

export function createDemoOrderId(): string {
  const stamp = new Date().toISOString().slice(2, 10).replace(/-/g, '')
  const suffix = Math.floor(1000 + Math.random() * 9000)
  return `GLS-DEMO-${stamp}-${suffix}`
}

type ShopContextValue = {
  cart: Line[]
  cartCount: number
  saved: SavedItem[]
  promoCode: string
  shippingZone: ShippingZone
  recentSearches: string[]
  recentlyViewed: string[]
  announceDismissed: boolean
  lastOrder: DemoOrder | null
  dialog: Dialog
  toast: { id: number; text: string } | null
  add: (product: Product, size?: string, shade?: string, qty?: number, openDrawer?: boolean) => void
  addMany: (items: Array<{ product: Product; size?: string; shade?: string }>) => void
  setQty: (target: Line, qty: number) => void
  updateVariant: (target: Line, next: { size?: string; shade?: string }) => void
  removeLine: (target: Line) => void
  clearCart: () => void
  applyPromo: (code: string) => { ok: boolean; message: string }
  clearPromo: () => void
  setShippingZone: (zone: ShippingZone) => void
  isSaved: (id: string) => boolean
  toggleSaved: (product: Product, size?: string, shade?: string) => void
  clearSaved: () => void
  recordSearch: (term: string) => void
  recordViewed: (productId: string) => void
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
  const [promoCode, setPromoCode] = useState<string>(() => localStorage.getItem(KEYS.promo) || '')
  const [shippingZone, setShippingZoneState] = useState<ShippingZone>(() =>
    localStorage.getItem(KEYS.shipping) === 'outside' ? 'outside' : 'dhaka',
  )
  const [recentSearches, setRecentSearches] = useState<string[]>(() => readStringArray(KEYS.recentSearches).slice(0, 5))
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readStringArray(KEYS.recentViewed).filter((id) => Boolean(productById(id))).slice(0, 6),
  )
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
      // ignore storage quota errors in demo mode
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
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const notify = useCallback((text: string) => {
    setToast({ id: Date.now(), text })
  }, [])

  const open = useCallback((next: Dialog) => setDialog(next), [])
  const close = useCallback(() => setDialog(null), [])

  const add = useCallback(
    (product: Product, size = product.sizes[0].label, shade = defaultShade(product), qty = 1, openDrawer = true) => {
      setCart((old) => {
        const existing = old.find((line) => line.id === product.id && line.size === size && line.shade === shade)
        if (existing) {
          return old.map((line) => (line === existing ? { ...line, qty: line.qty + qty } : line))
        }
        return [...old, { id: product.id, size, shade, qty }]
      })
      notify(`${product.name}${shade ? ` (${shade})` : ''} added to your bag`)
      if (openDrawer) setDialog({ kind: 'bag' })
    },
    [notify],
  )

  const addMany = useCallback(
    (items: Array<{ product: Product; size?: string; shade?: string }>) => {
      setCart((old) => {
        let next = [...old]
        for (const item of items) {
          const size = item.size || item.product.sizes[0].label
          const shade = item.shade ?? defaultShade(item.product)
          const existing = next.find((line) => line.id === item.product.id && line.size === size && line.shade === shade)
          if (existing) {
            next = next.map((line) => (line === existing ? { ...line, qty: line.qty + 1 } : line))
          } else {
            next.push({ id: item.product.id, size, shade, qty: 1 })
          }
        }
        return next
      })
      notify(`${items.length} sample products added to your bag`)
      setDialog({ kind: 'bag' })
    },
    [notify],
  )

  const setQty = useCallback((target: Line, qty: number) => {
    setCart((old) =>
      qty < 1
        ? old.filter((line) => !(line.id === target.id && line.size === target.size && line.shade === target.shade))
        : old.map((line) =>
            line.id === target.id && line.size === target.size && line.shade === target.shade ? { ...line, qty } : line,
          ),
    )
  }, [])

  const updateVariant = useCallback(
    (target: Line, next: { size?: string; shade?: string }) => {
      const nextSize = next.size ?? target.size
      const nextShade = next.shade ?? target.shade
      if (nextSize === target.size && nextShade === target.shade) return
      setCart((old) => {
        const matchIndex = old.findIndex(
          (line) => line.id === target.id && line.size === target.size && line.shade === target.shade,
        )
        if (matchIndex === -1) return old
        const duplicate = old.find(
          (line, idx) => idx !== matchIndex && line.id === target.id && line.size === nextSize && line.shade === nextShade,
        )
        if (duplicate) {
          return old
            .map((line) => (line === duplicate ? { ...line, qty: line.qty + target.qty } : line))
            .filter((_, idx) => idx !== matchIndex)
        }
        return old.map((line, idx) => (idx === matchIndex ? { ...line, size: nextSize, shade: nextShade } : line))
      })
      notify('Updated selection in your bag')
    },
    [notify],
  )

  const removeLine = useCallback(
    (target: Line) => {
      setCart((old) =>
        old.filter((line) => !(line.id === target.id && line.size === target.size && line.shade === target.shade)),
      )
      notify('Removed item from your bag')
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
      if (!code) return { ok: false, message: 'Enter a demonstration code such as GLOSSE10 or RITUAL5.' }
      if (!isKnownPromo(code)) {
        return { ok: false, message: `“${code}” is not recognised. Try GLOSSE10 or RITUAL5.` }
      }
      setPromoCode(code)
      localStorage.setItem(KEYS.promo, code)
      notify(`Sample code ${code} applied`)
      return { ok: true, message: `${code} applied — ${promoDescription(code)}.` }
    },
    [notify],
  )

  const clearPromo = useCallback(() => {
    setPromoCode('')
    localStorage.removeItem(KEYS.promo)
    notify('Sample code removed')
  }, [notify])

  const setShippingZone = useCallback((zone: ShippingZone) => {
    setShippingZoneState(zone)
    localStorage.setItem(KEYS.shipping, zone)
  }, [])

  const isSaved = useCallback((id: string) => saved.some((item) => item.id === id), [saved])

  const toggleSaved = useCallback(
    (product: Product, size = product.sizes[0].label, shade = defaultShade(product)) => {
      setSaved((old) => {
        const exists = old.some((item) => item.id === product.id)
        if (exists) {
          notify(`Removed ${product.name} from wishlist`)
          return old.filter((item) => item.id !== product.id)
        }
        notify(`Saved ${product.name} to wishlist`)
        return [{ id: product.id, size, shade }, ...old]
      })
    },
    [notify],
  )

  const clearSaved = useCallback(() => {
    setSaved([])
    notify('Wishlist cleared')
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

  const recordViewed = useCallback((productId: string) => {
    setRecentlyViewed((old) => {
      const next = [productId, ...old.filter((id) => id !== productId)].slice(0, 6)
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

  const cartCount = useMemo(() => cart.reduce((sum, line) => sum + line.qty, 0), [cart])

  const value = useMemo<ShopContextValue>(
    () => ({
      cart,
      cartCount,
      saved,
      promoCode,
      shippingZone,
      recentSearches,
      recentlyViewed,
      announceDismissed,
      lastOrder,
      dialog,
      toast,
      add,
      addMany,
      setQty,
      updateVariant,
      removeLine,
      clearCart,
      applyPromo,
      clearPromo,
      setShippingZone,
      isSaved,
      toggleSaved,
      clearSaved,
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
      promoCode,
      shippingZone,
      recentSearches,
      recentlyViewed,
      announceDismissed,
      lastOrder,
      dialog,
      toast,
      add,
      addMany,
      setQty,
      updateVariant,
      removeLine,
      clearCart,
      applyPromo,
      clearPromo,
      setShippingZone,
      isSaved,
      toggleSaved,
      clearSaved,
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
