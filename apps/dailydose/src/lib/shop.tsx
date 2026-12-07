/* eslint-disable react-refresh/only-export-components -- store provider, hook and math helpers belong together */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { defaultVariant, productById, variantOf, type Product } from '../data/catalog.ts'
import { areaById, DELIVERY_SLOTS, type DeliveryAreaId } from './areas.ts'

export type SubPreference = 'best-match' | 'ask-first' | 'do-not-replace'

export type BagLine = {
  id: string
  variant: string
  qty: number
  subPref?: SubPreference
  customSubId?: string
}

export type SavedLine = { id: string; variant: string }

export type ShoppingListEntry = {
  uid: string
  name: string
  productId?: string
  variant: string
  qty: number
  done: boolean
}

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
  areaName: string
  slotLabel: string
  paymentMethod: 'bKash' | 'Nagad' | 'Card' | 'Cash on Delivery'
  globalSubPref: SubPreference
  items: Array<{
    id: string
    name: string
    variant: string
    unitRate: string
    qty: number
    unitPrice: number
    subLabel: string
  }>
  promoCode: string
  subtotal: number
  discount: number
  shipping: number
  total: number
}

export type LightboxImage = { key: string; alt: string; caption?: string }

export type Dialog =
  | { kind: 'quick'; productId: string }
  | { kind: 'bag' }
  | { kind: 'search' }
  | { kind: 'area' }
  | { kind: 'lightbox'; title: string; image: LightboxImage }
  | null

const PROMOS: Record<string, { label: string; compute: (sub: number) => number }> = {
  DAILY10: { label: '10% sample basket discount', compute: (sub) => Math.round(sub * 0.1) },
  FRESH5: { label: '৳150 sample produce credit', compute: (sub) => Math.min(sub, 150) },
}

const KEYS = {
  bag: 'dailydose:bag',
  savedLater: 'dailydose:saved-later',
  wishlist: 'dailydose:wishlist',
  list: 'dailydose:shopping-list',
  area: 'dailydose:area',
  slot: 'dailydose:slot',
  subPref: 'dailydose:sub-pref',
  promo: 'dailydose:promo',
  recentSearches: 'dailydose:recent-searches',
  recentViewed: 'dailydose:recent-viewed',
  recentAdded: 'dailydose:recent-added',
  announceDismissed: 'dailydose:announce-dismissed',
  lastOrder: 'dailydose:last-order',
  unavailableDemo: 'dailydose:unavailable-demo',
} as const

const DEFAULT_LIST: ShoppingListEntry[] = [
  { uid: 'l-1', name: 'FRESH MILK', productId: 'pasteurized-milk', variant: '1 L Carton', qty: 1, done: false },
  { uid: 'l-2', name: 'FARM EGGS', productId: 'farm-eggs', variant: '12 pieces Tray', qty: 1, done: false },
  { uid: 'l-3', name: 'BANANA', productId: 'fresh-bananas', variant: '1 kg (8–10 pcs)', qty: 1, done: false },
  { uid: 'l-4', name: 'TOMATO', productId: 'fresh-tomatoes', variant: '1 kg', qty: 1, done: true },
]

export const SUB_PREF_LABELS: Record<SubPreference, string> = {
  'best-match': 'Choose best matching alternative',
  'ask-first': 'Ask me before replacing (demo cue)',
  'do-not-replace': 'Do not replace; remove item',
}

function safeJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function readBag(): BagLine[] {
  const arr = safeJson<unknown[]>(KEYS.bag, [])
  if (!Array.isArray(arr)) return []
  const valid: BagLine[] = []
  for (const row of arr) {
    if (typeof row !== 'object' || row === null) continue
    const rec = row as Partial<BagLine>
    const p = typeof rec.id === 'string' ? productById(rec.id) : undefined
    if (!p || !Number.isInteger(rec.qty) || (rec.qty ?? 0) < 1) continue
    const variant = variantOf(p, rec.variant).label
    valid.push({
      id: p.id,
      variant,
      qty: rec.qty as number,
      subPref: rec.subPref,
      customSubId: rec.customSubId && productById(rec.customSubId) ? rec.customSubId : undefined,
    })
  }
  return valid
}

function readSaved(key: string): SavedLine[] {
  const arr = safeJson<unknown[]>(key, [])
  if (!Array.isArray(arr)) return []
  const out: SavedLine[] = []
  for (const row of arr) {
    if (typeof row !== 'object' || row === null) continue
    const rec = row as Partial<SavedLine>
    const p = typeof rec.id === 'string' ? productById(rec.id) : undefined
    if (!p) continue
    out.push({ id: p.id, variant: variantOf(p, rec.variant).label })
  }
  return out
}

function readList(): ShoppingListEntry[] {
  const raw = localStorage.getItem(KEYS.list)
  if (!raw) return DEFAULT_LIST
  const arr = safeJson<unknown[]>(KEYS.list, DEFAULT_LIST)
  if (!Array.isArray(arr)) return DEFAULT_LIST
  return arr
    .filter((r): r is ShoppingListEntry => typeof r === 'object' && r !== null && typeof (r as ShoppingListEntry).uid === 'string')
    .map((r) => ({ ...r, qty: Math.max(1, Math.round(r.qty || 1)) }))
}

export function linePrice(product: Product, variantLabel: string): number {
  return variantOf(product, variantLabel).price
}

export const isKnownPromo = (code: string) => code.trim().toUpperCase() in PROMOS
export const promoNote = (code: string) => PROMOS[code.trim().toUpperCase()]?.label ?? ''

export function bagTotals(cart: BagLine[], promoCode: string, areaId: DeliveryAreaId) {
  const subtotal = cart.reduce((sum, line) => {
    const p = productById(line.id)
    return p ? sum + linePrice(p, line.variant) * line.qty : sum
  }, 0)
  const key = promoCode.trim().toUpperCase()
  const discount = subtotal > 0 ? (PROMOS[key]?.compute(subtotal) ?? 0) : 0
  const area = areaById(areaId)
  const qualifiesFree = area.supported && area.freeThreshold > 0 && subtotal >= area.freeThreshold
  const shipping = subtotal === 0 || !area.supported || qualifiesFree ? 0 : area.fee
  const remainingForFree =
    area.supported && area.freeThreshold > 0 ? Math.max(0, area.freeThreshold - subtotal) : 0
  return {
    subtotal,
    discount,
    shipping,
    qualifiesFree,
    remainingForFree,
    threshold: area.freeThreshold,
    total: Math.max(0, subtotal - discount + shipping),
  }
}

export function createDemoOrderId(): string {
  const d = new Date().toISOString().slice(2, 10).replace(/-/g, '')
  const n = Math.floor(1000 + Math.random() * 9000)
  return `DD-DEMO-${d}-${n}`
}

let listUidSeq = 100
export function nextListUid(): string {
  listUidSeq += 1
  return `li-${Date.now()}-${listUidSeq}`
}

type ShopContextValue = {
  cart: BagLine[]
  cartCount: number
  savedLater: SavedLine[]
  wishlist: SavedLine[]
  shoppingList: ShoppingListEntry[]
  areaId: DeliveryAreaId
  slotId: string
  globalSubPref: SubPreference
  unavailableIds: string[]
  promoCode: string
  recentSearches: string[]
  recentlyViewed: string[]
  recentlyAdded: string[]
  announceDismissed: boolean
  lastOrder: DemoOrder | null
  dialog: Dialog
  toast: { id: number; text: string } | null
  qtyOf: (productId: string, variant?: string) => number
  add: (product: Product, variant?: string, qty?: number, openDrawer?: boolean) => void
  addMany: (items: Array<{ product: Product; variant?: string; qty?: number }>) => void
  setQty: (id: string, variant: string, qty: number) => void
  changeLineVariant: (id: string, oldVariant: string, newVariant: string) => void
  setLineSub: (id: string, variant: string, subPref: SubPreference, customSubId?: string) => void
  removeLine: (id: string, variant: string) => void
  clearCart: () => void
  moveLineToSavedLater: (id: string, variant: string) => void
  restoreSavedLater: (id: string, variant: string) => void
  removeSavedLater: (id: string, variant: string) => void
  isWishlisted: (id: string) => boolean
  toggleWishlist: (product: Product, variant?: string) => void
  clearWishlist: () => void
  setAreaId: (id: DeliveryAreaId) => void
  setSlotId: (id: string) => void
  setGlobalSubPref: (pref: SubPreference) => void
  toggleUnavailableDemo: (id: string) => void
  applyPromo: (raw: string) => { ok: boolean; message: string }
  clearPromo: () => void
  addListItem: (name: string, productId?: string, variant?: string) => void
  toggleListItem: (uid: string) => void
  setListQty: (uid: string, qty: number) => void
  setListVariant: (uid: string, variant: string) => void
  removeListItem: (uid: string) => void
  clearCompletedList: () => void
  replaceShoppingList: (entries: ShoppingListEntry[]) => void
  addUncheckedListToBag: () => void
  recordSearch: (term: string) => void
  recordViewed: (id: string) => void
  dismissAnnouncement: () => void
  placeDemoOrder: (order: DemoOrder) => void
  open: (d: Dialog) => void
  close: () => void
  notify: (text: string) => void
}

const ShopContext = createContext<ShopContextValue | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<BagLine[]>(readBag)
  const [savedLater, setSavedLater] = useState<SavedLine[]>(() => readSaved(KEYS.savedLater))
  const [wishlist, setWishlist] = useState<SavedLine[]>(() => readSaved(KEYS.wishlist))
  const [shoppingList, setShoppingList] = useState<ShoppingListEntry[]>(readList)
  const [areaId, setAreaIdState] = useState<DeliveryAreaId>(() => {
    const stored = localStorage.getItem(KEYS.area) as DeliveryAreaId | null
    return stored && areaById(stored).id === stored ? stored : 'dhanmondi'
  })
  const [slotId, setSlotIdState] = useState<string>(() => {
    const stored = localStorage.getItem(KEYS.slot)
    const found = DELIVERY_SLOTS.find((s) => s.id === stored && s.available)
    return found ? found.id : (DELIVERY_SLOTS.find((s) => s.available)?.id ?? 'd0-aft')
  })
  const [globalSubPref, setGlobalSubPrefState] = useState<SubPreference>(() => {
    const stored = localStorage.getItem(KEYS.subPref)
    return stored === 'ask-first' || stored === 'do-not-replace' ? stored : 'best-match'
  })
  const [unavailableIds, setUnavailableIds] = useState<string[]>(() =>
    safeJson<string[]>(KEYS.unavailableDemo, []),
  )
  const [promoCode, setPromoCode] = useState<string>(() => localStorage.getItem(KEYS.promo) || '')
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    safeJson<string[]>(KEYS.recentSearches, []).slice(0, 6),
  )
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    safeJson<string[]>(KEYS.recentViewed, []).slice(0, 6),
  )
  const [recentlyAdded, setRecentlyAdded] = useState<string[]>(() =>
    safeJson<string[]>(KEYS.recentAdded, ['fresh-bananas', 'pasteurized-milk', 'farm-eggs', 'aromatic-rice']).slice(0, 6),
  )
  const [announceDismissed, setAnnounceDismissed] = useState<boolean>(
    () => localStorage.getItem(KEYS.announceDismissed) === '1',
  )
  const [lastOrder, setLastOrder] = useState<DemoOrder | null>(() => safeJson<DemoOrder | null>(KEYS.lastOrder, null))
  const [dialog, setDialog] = useState<Dialog>(null)
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.bag, JSON.stringify(cart))
    } catch {
      /* ignore quota */
    }
  }, [cart])

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.savedLater, JSON.stringify(savedLater))
    } catch {
      /* ignore quota */
    }
  }, [savedLater])

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.wishlist, JSON.stringify(wishlist))
    } catch {
      /* ignore quota */
    }
  }, [wishlist])

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.list, JSON.stringify(shoppingList))
    } catch {
      /* ignore quota */
    }
  }, [shoppingList])

  useEffect(() => {
    localStorage.setItem(KEYS.area, areaId)
  }, [areaId])

  useEffect(() => {
    localStorage.setItem(KEYS.slot, slotId)
  }, [slotId])

  useEffect(() => {
    localStorage.setItem(KEYS.subPref, globalSubPref)
  }, [globalSubPref])

  useEffect(() => {
    localStorage.setItem(KEYS.unavailableDemo, JSON.stringify(unavailableIds))
  }, [unavailableIds])

  useEffect(() => {
    localStorage.setItem(KEYS.promo, promoCode)
  }, [promoCode])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const notify = useCallback((text: string) => {
    setToast({ id: Date.now(), text })
  }, [])

  const qtyOf = useCallback(
    (productId: string, variant?: string) => {
      if (variant) return cart.find((l) => l.id === productId && l.variant === variant)?.qty ?? 0
      return cart.filter((l) => l.id === productId).reduce((s, l) => s + l.qty, 0)
    },
    [cart],
  )

  const add = useCallback(
    (product: Product, variant?: string, qty = 1, openDrawer = false) => {
      const targetVariant = variantOf(product, variant).label
      const safeQty = Math.max(1, Math.round(qty))
      setCart((prev) => {
        const hit = prev.find((l) => l.id === product.id && l.variant === targetVariant)
        if (hit) {
          return prev.map((l) =>
            l.id === product.id && l.variant === targetVariant ? { ...l, qty: l.qty + safeQty } : l,
          )
        }
        return [...prev, { id: product.id, variant: targetVariant, qty: safeQty }]
      })
      setRecentlyAdded((prev) => {
        const next = [product.id, ...prev.filter((x) => x !== product.id)].slice(0, 6)
        try {
          localStorage.setItem(KEYS.recentAdded, JSON.stringify(next))
        } catch {
          /* ignore */
        }
        return next
      })
      if (openDrawer) setDialog({ kind: 'bag' })
      notify(`Added ${product.name} (${targetVariant}) to basket.`)
    },
    [notify],
  )

  const addMany = useCallback(
    (items: Array<{ product: Product; variant?: string; qty?: number }>) => {
      if (items.length === 0) return
      setCart((prev) => {
        const next = [...prev]
        for (const item of items) {
          const targetVariant = variantOf(item.product, item.variant ?? defaultVariant(item.product).label).label
          const qty = Math.max(1, Math.round(item.qty ?? 1))
          const idx = next.findIndex((l) => l.id === item.product.id && l.variant === targetVariant)
          if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + qty }
          else next.push({ id: item.product.id, variant: targetVariant, qty })
        }
        return next
      })
      notify(`Added ${items.length} items to basket.`)
    },
    [notify],
  )

  const setQty = useCallback((id: string, variant: string, qty: number) => {
    setCart((prev) => {
      if (qty <= 0) return prev.filter((l) => !(l.id === id && l.variant === variant))
      return prev.map((l) => (l.id === id && l.variant === variant ? { ...l, qty } : l))
    })
  }, [])

  const changeLineVariant = useCallback((id: string, oldVariant: string, newVariant: string) => {
    if (oldVariant === newVariant) return
    setCart((prev) => {
      const target = prev.find((l) => l.id === id && l.variant === oldVariant)
      if (!target) return prev
      const rest = prev.filter((l) => !(l.id === id && l.variant === oldVariant))
      const merge = rest.find((l) => l.id === id && l.variant === newVariant)
      if (merge) {
        return rest.map((l) => (l.id === id && l.variant === newVariant ? { ...l, qty: l.qty + target.qty } : l))
      }
      return [...rest, { ...target, variant: newVariant }]
    })
  }, [])

  const setLineSub = useCallback((id: string, variant: string, subPref: SubPreference, customSubId?: string) => {
    setCart((prev) =>
      prev.map((l) => (l.id === id && l.variant === variant ? { ...l, subPref, customSubId } : l)),
    )
  }, [])

  const removeLine = useCallback((id: string, variant: string) => {
    setCart((prev) => prev.filter((l) => !(l.id === id && l.variant === variant)))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
    setPromoCode('')
  }, [])

  const moveLineToSavedLater = useCallback(
    (id: string, variant: string) => {
      setCart((prev) => prev.filter((l) => !(l.id === id && l.variant === variant)))
      setSavedLater((prev) =>
        prev.some((s) => s.id === id && s.variant === variant) ? prev : [...prev, { id, variant }],
      )
      notify('Moved item to Saved for Later.')
    },
    [notify],
  )

  const restoreSavedLater = useCallback(
    (id: string, variant: string) => {
      const p = productById(id)
      if (!p) return
      setSavedLater((prev) => prev.filter((s) => !(s.id === id && s.variant === variant)))
      add(p, variant, 1)
    },
    [add],
  )

  const removeSavedLater = useCallback((id: string, variant: string) => {
    setSavedLater((prev) => prev.filter((s) => !(s.id === id && s.variant === variant)))
  }, [])

  const isWishlisted = useCallback((id: string) => wishlist.some((w) => w.id === id), [wishlist])

  const toggleWishlist = useCallback(
    (product: Product, variant?: string) => {
      const v = variantOf(product, variant).label
      setWishlist((prev) => {
        const exists = prev.some((w) => w.id === product.id)
        if (exists) {
          notify(`Removed ${product.name} from wishlist.`)
          return prev.filter((w) => w.id !== product.id)
        }
        notify(`Saved ${product.name} to wishlist.`)
        return [...prev, { id: product.id, variant: v }]
      })
    },
    [notify],
  )

  const clearWishlist = useCallback(() => setWishlist([]), [])

  const setAreaId = useCallback(
    (id: DeliveryAreaId) => {
      setAreaIdState(id)
      const area = areaById(id)
      notify(
        area.supported
          ? `Demo delivery zone updated: ${area.name}, ${area.city}.`
          : 'Sample zone is outside simulated coverage.',
      )
    },
    [notify],
  )

  const setSlotId = useCallback(
    (id: string) => {
      const slot = DELIVERY_SLOTS.find((s) => s.id === id)
      if (!slot || !slot.available) return
      setSlotIdState(id)
      notify(`Sample slot selected: ${slot.window} (${slot.hours}).`)
    },
    [notify],
  )

  const setGlobalSubPref = useCallback(
    (pref: SubPreference) => {
      setGlobalSubPrefState(pref)
      notify(`Default substitution set: ${SUB_PREF_LABELS[pref]}.`)
    },
    [notify],
  )

  const toggleUnavailableDemo = useCallback((id: string) => {
    setUnavailableIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }, [])

  const applyPromo = useCallback(
    (raw: string) => {
      const code = raw.trim().toUpperCase()
      if (!code) return { ok: false, message: 'Enter a promo code such as DAILY10 or FRESH5.' }
      if (!(code in PROMOS)) return { ok: false, message: `"${code}" is not a recognised sample promo.` }
      setPromoCode(code)
      notify(`Applied ${code}: ${PROMOS[code].label}`)
      return { ok: true, message: PROMOS[code].label }
    },
    [notify],
  )

  const clearPromo = useCallback(() => setPromoCode(''), [])

  const addListItem = useCallback(
    (name: string, productId?: string, variant?: string) => {
      const clean = name.trim()
      if (!clean) return
      const p = productId ? productById(productId) : undefined
      const vLabel = p ? variantOf(p, variant).label : variant ?? '1 pack'
      setShoppingList((prev) => [
        ...prev,
        { uid: nextListUid(), name: p ? p.name : clean, productId: p?.id, variant: vLabel, qty: 1, done: false },
      ])
      notify(`Added "${clean}" to shopping list.`)
    },
    [notify],
  )

  const toggleListItem = useCallback((uid: string) => {
    setShoppingList((prev) => prev.map((it) => (it.uid === uid ? { ...it, done: !it.done } : it)))
  }, [])

  const setListQty = useCallback((uid: string, qty: number) => {
    setShoppingList((prev) => prev.map((it) => (it.uid === uid ? { ...it, qty: Math.max(1, qty) } : it)))
  }, [])

  const setListVariant = useCallback((uid: string, variant: string) => {
    setShoppingList((prev) => prev.map((it) => (it.uid === uid ? { ...it, variant } : it)))
  }, [])

  const removeListItem = useCallback((uid: string) => {
    setShoppingList((prev) => prev.filter((it) => it.uid !== uid))
  }, [])

  const clearCompletedList = useCallback(() => {
    setShoppingList((prev) => prev.filter((it) => !it.done))
  }, [])

  const replaceShoppingList = useCallback((entries: ShoppingListEntry[]) => {
    setShoppingList(entries)
  }, [])

  const addUncheckedListToBag = useCallback(() => {
    const linked = shoppingList
      .filter((it) => !it.done && it.productId)
      .map((it) => {
        const p = productById(it.productId!)
        return p ? { product: p, variant: it.variant, qty: it.qty } : null
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
    if (linked.length === 0) {
      notify('No unchecked catalog-linked list items to add.')
      return
    }
    addMany(linked)
  }, [shoppingList, addMany, notify])

  const recordSearch = useCallback((term: string) => {
    const clean = term.trim()
    if (!clean) return
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6)
      try {
        localStorage.setItem(KEYS.recentSearches, JSON.stringify(next))
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const recordViewed = useCallback((id: string) => {
    setRecentlyViewed((prev) => {
      if (prev[0] === id) return prev
      const next = [id, ...prev.filter((x) => x !== id)].slice(0, 6)
      try {
        localStorage.setItem(KEYS.recentViewed, JSON.stringify(next))
      } catch {
        /* ignore */
      }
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
      /* ignore */
    }
    setCart([])
    setPromoCode('')
  }, [])

  const open = useCallback((d: Dialog) => setDialog(d), [])
  const close = useCallback(() => setDialog(null), [])

  const cartCount = useMemo(() => cart.reduce((s, l) => s + l.qty, 0), [cart])

  const value = useMemo<ShopContextValue>(
    () => ({
      cart,
      cartCount,
      savedLater,
      wishlist,
      shoppingList,
      areaId,
      slotId,
      globalSubPref,
      unavailableIds,
      promoCode,
      recentSearches,
      recentlyViewed,
      recentlyAdded,
      announceDismissed,
      lastOrder,
      dialog,
      toast,
      qtyOf,
      add,
      addMany,
      setQty,
      changeLineVariant,
      setLineSub,
      removeLine,
      clearCart,
      moveLineToSavedLater,
      restoreSavedLater,
      removeSavedLater,
      isWishlisted,
      toggleWishlist,
      clearWishlist,
      setAreaId,
      setSlotId,
      setGlobalSubPref,
      toggleUnavailableDemo,
      applyPromo,
      clearPromo,
      addListItem,
      toggleListItem,
      setListQty,
      setListVariant,
      removeListItem,
      clearCompletedList,
      replaceShoppingList,
      addUncheckedListToBag,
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
      savedLater,
      wishlist,
      shoppingList,
      areaId,
      slotId,
      globalSubPref,
      unavailableIds,
      promoCode,
      recentSearches,
      recentlyViewed,
      recentlyAdded,
      announceDismissed,
      lastOrder,
      dialog,
      toast,
      qtyOf,
      add,
      addMany,
      setQty,
      changeLineVariant,
      setLineSub,
      removeLine,
      clearCart,
      moveLineToSavedLater,
      restoreSavedLater,
      removeSavedLater,
      isWishlisted,
      toggleWishlist,
      clearWishlist,
      setAreaId,
      setSlotId,
      setGlobalSubPref,
      toggleUnavailableDemo,
      applyPromo,
      clearPromo,
      addListItem,
      toggleListItem,
      setListQty,
      setListVariant,
      removeListItem,
      clearCompletedList,
      replaceShoppingList,
      addUncheckedListToBag,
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
  if (!ctx) throw new Error('useShop must be inside ShopProvider')
  return ctx
}
