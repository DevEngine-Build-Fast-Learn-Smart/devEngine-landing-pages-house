/* eslint-disable react-refresh/only-export-components -- context provider and helpers */
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { sneakerById } from '../data/catalog.ts'
import type { BagItem, CollectionSlug, DemoOrder, OverlayState, ShoeSize, Sneaker } from '../types/store.ts'

export type CollectionFilter = CollectionSlug | 'all'

type StoreContextValue = {
  activeCollection: CollectionFilter
  setActiveCollection: (c: CollectionFilter) => void
  newDropsOnly: boolean
  setNewDropsOnly: (v: boolean) => void
  showAll: boolean
  setShowAll: (v: boolean) => void
  overlay: OverlayState
  openOverlay: (next: OverlayState) => void
  closeOverlay: () => void
  bag: BagItem[]
  bagCount: number
  wishlist: string[]
  isWishlisted: (productId: string) => boolean
  toggleWishlist: (product: Sneaker) => void
  addToBag: (product: Sneaker, colorName: string, size: ShoeSize, qty?: number) => void
  updateBagQty: (index: number, nextQty: number) => void
  removeBagItem: (index: number) => void
  clearBag: () => void
  promoCode: string
  applyPromo: (code: string) => { ok: boolean; note: string }
  clearPromo: () => void
  lastOrder: DemoOrder | null
  setLastOrder: (order: DemoOrder) => void
  toast: string | null
  notify: (msg: string) => void
  jumpToSection: (id: string, collectionFilter?: CollectionFilter, onlyNewDrops?: boolean) => void
}

const BAG_KEY = 'stride:bag:v1'
const WISH_KEY = 'stride:wishlist:v1'
const PROMO_KEY = 'stride:promo:v1'

const StoreContext = createContext<StoreContextValue | null>(null)

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function bagTotals(bag: BagItem[], promo: string) {
  const subtotal = bag.reduce((sum, item) => {
    const s = sneakerById(item.productId)
    return sum + (s ? s.price * item.qty : 0)
  }, 0)
  const cleanPromo = promo.trim().toUpperCase()
  let discount = 0
  if (cleanPromo === 'STRIDE10' && subtotal > 0) discount = Math.round(subtotal * 0.1)
  else if (cleanPromo === 'STEP5' && subtotal >= 6500) discount = 500
  const total = Math.max(0, subtotal - discount)
  return { subtotal, discount, total, promoCode: cleanPromo }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [activeCollection, setActiveCollection] = useState<CollectionFilter>('all')
  const [newDropsOnly, setNewDropsOnly] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [overlay, setOverlay] = useState<OverlayState>(null)
  const [bag, setBag] = useState<BagItem[]>(() => loadJson(BAG_KEY, []))
  const [wishlist, setWishlist] = useState<string[]>(() => loadJson(WISH_KEY, []))
  const [promoCode, setPromoCode] = useState<string>(() => loadJson(PROMO_KEY, ''))
  const [lastOrder, setLastOrder] = useState<DemoOrder | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(bag))
    } catch {
      /* ignore */
    }
  }, [bag])

  useEffect(() => {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist))
    } catch {
      /* ignore */
    }
  }, [wishlist])

  useEffect(() => {
    try {
      localStorage.setItem(PROMO_KEY, JSON.stringify(promoCode))
    } catch {
      /* ignore */
    }
  }, [promoCode])

  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(t)
  }, [toast])

  const notify = useCallback((msg: string) => setToast(msg), [])

  const openOverlay = useCallback((next: OverlayState) => setOverlay(next), [])
  const closeOverlay = useCallback(() => setOverlay(null), [])

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist])

  const toggleWishlist = useCallback((product: Sneaker) => {
    setWishlist((prev) => {
      const exists = prev.includes(product.id)
      const next = exists ? prev.filter((id) => id !== product.id) : [...prev, product.id]
      setToast(exists ? `Removed ${product.name} from wishlist.` : `Saved ${product.name} to wishlist.`)
      return next
    })
  }, [])

  const addToBag = useCallback((product: Sneaker, colorName: string, size: ShoeSize, qty = 1) => {
    setBag((prev) => {
      const idx = prev.findIndex(
        (line) => line.productId === product.id && line.colorName === colorName && line.size === size,
      )
      if (idx >= 0) {
        return prev.map((line, i) => (i === idx ? { ...line, qty: Math.min(10, line.qty + qty) } : line))
      }
      return [...prev, { productId: product.id, colorName, size, qty }]
    })
    setToast(`Added ${product.name} (${size} · ${colorName}) to Bag.`)
  }, [])

  const updateBagQty = useCallback((index: number, nextQty: number) => {
    setBag((prev) =>
      nextQty <= 0
        ? prev.filter((_, i) => i !== index)
        : prev.map((line, i) => (i === index ? { ...line, qty: Math.min(10, nextQty) } : line)),
    )
  }, [])

  const removeBagItem = useCallback((index: number) => {
    setBag((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const clearBag = useCallback(() => setBag([]), [])

  const applyPromo = useCallback((raw: string) => {
    const clean = raw.trim().toUpperCase()
    if (clean === 'STRIDE10') {
      setPromoCode('STRIDE10')
      return { ok: true, note: 'Applied 10% demo discount (STRIDE10).' }
    }
    if (clean === 'STEP5') {
      setPromoCode('STEP5')
      return { ok: true, note: 'Applied ৳500 demo discount on orders ≥ ৳6,500 (STEP5).' }
    }
    return { ok: false, note: 'Demo codes available: STRIDE10 (10% off) or STEP5 (৳500 off ≥ ৳6,500).' }
  }, [])

  const clearPromo = useCallback(() => setPromoCode(''), [])

  const jumpToSection = useCallback((id: string, collectionFilter?: CollectionFilter, onlyNewDrops?: boolean) => {
    if (collectionFilter !== undefined) setActiveCollection(collectionFilter)
    if (onlyNewDrops !== undefined) setNewDropsOnly(onlyNewDrops)
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [])

  const bagCount = bag.reduce((s, item) => s + item.qty, 0)

  return (
    <StoreContext.Provider
      value={{
        activeCollection,
        setActiveCollection,
        newDropsOnly,
        setNewDropsOnly,
        showAll,
        setShowAll,
        overlay,
        openOverlay,
        closeOverlay,
        bag,
        bagCount,
        wishlist,
        isWishlisted,
        toggleWishlist,
        addToBag,
        updateBagQty,
        removeBagItem,
        clearBag,
        promoCode,
        applyPromo,
        clearPromo,
        lastOrder,
        setLastOrder,
        toast,
        notify,
        jumpToSection,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
