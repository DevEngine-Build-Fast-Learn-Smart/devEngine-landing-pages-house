/* eslint-disable react-refresh/only-export-components -- store provider, hook and math helpers belong together */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { defaultVariant, productById, variantOf, type AgeGroup, type CategorySlug, type PetSize, type Product } from '../data/catalog.ts'
import { areaById, DELIVERY_SLOTS, type DeliveryAreaId } from './areas.ts'

export type BagLine = {
  id: string
  variant: string
  qty: number
}

export type SavedLine = {
  id: string
  variant: string
}

export type LocalPetProfile = {
  id: string
  name: string
  type: 'Dog' | 'Cat'
  ageGroup: AgeGroup
  size: PetSize
  favoriteCategory: CategorySlug | 'all'
  photoSlug: string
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
  items: Array<{
    id: string
    name: string
    petType: string
    variant: string
    qty: number
    unitPrice: number
  }>
  promoCode: string
  subtotal: number
  discount: number
  shipping: number
  total: number
}

export type LightboxImage = {
  src: string
  alt: string
  caption?: string
}

export type Dialog =
  | { kind: 'quick'; productId: string }
  | { kind: 'bag' }
  | { kind: 'search' }
  | { kind: 'area' }
  | { kind: 'lightbox'; title: string; image: LightboxImage }
  | null

const PROMOS: Record<string, { label: string; compute: (sub: number) => number }> = {
  PAW10: { label: '10% sample basket savings', compute: (sub) => Math.round(sub * 0.1) },
  HAPPY5: {
    label: '৳250 sample bonus on baskets ৳1,200+',
    compute: (sub) => (sub >= 1200 ? 250 : 0),
  },
}

const KEYS = {
  bag: 'pawco:bag',
  savedLater: 'pawco:saved-later',
  wishlist: 'pawco:wishlist',
  pets: 'pawco:pets',
  activePet: 'pawco:active-pet',
  area: 'pawco:area',
  slot: 'pawco:slot',
  promo: 'pawco:promo',
  recentSearches: 'pawco:recent-searches',
  recentViewed: 'pawco:recent-viewed',
  announceDismissed: 'pawco:announce-dismissed',
  lastOrder: 'pawco:last-order',
} as const

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function save(key: string, val: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(val))
  } catch {
    // ignore storage quota errors
  }
}

export const isKnownPromo = (code: string) => Boolean(PROMOS[code.trim().toUpperCase()])

export function promoNote(code: string, subtotal = 0): string {
  const k = code.trim().toUpperCase()
  const entry = PROMOS[k]
  if (!entry) return `Unknown demo code "${k}". Try PAW10 or HAPPY5.`
  if (k === 'HAPPY5' && subtotal > 0 && subtotal < 1200) return 'Add ৳' + (1200 - subtotal) + ' more to unlock HAPPY5 (৳250 sample bonus).'
  return `${k} applied (${entry.label}).`
}

export function linePrice(line: BagLine): number {
  const p = productById(line.id)
  if (!p) return 0
  return variantOf(p, line.variant).price * line.qty
}

export function bagTotals(lines: BagLine[], promoCode: string, areaId: DeliveryAreaId) {
  const subtotal = lines.reduce((sum, l) => sum + linePrice(l), 0)
  const cleanPromo = promoCode.trim().toUpperCase()
  const promoObj = PROMOS[cleanPromo]
  const discount = promoObj && subtotal > 0 ? Math.min(subtotal, promoObj.compute(subtotal)) : 0
  const afterDiscount = Math.max(0, subtotal - discount)
  const area = areaById(areaId)
  const shipping = !area.supported || lines.length === 0 || afterDiscount >= area.freeThreshold ? 0 : area.fee
  const total = afterDiscount + shipping
  const freeGap = area.supported ? Math.max(0, area.freeThreshold - afterDiscount) : 0
  return { subtotal, discount, shipping, total, freeGap }
}

export function createDemoOrderId(): string {
  const now = new Date()
  const yymmdd = `${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate(),
  ).padStart(2, '0')}`
  const suffix = String(Math.floor(1000 + Math.random() * 9000))
  return `PAW-DEMO-${yymmdd}-${suffix}`
}

const DEFAULT_PETS: LocalPetProfile[] = [
  {
    id: 'demo-milo',
    name: 'Milo',
    type: 'Dog',
    ageGroup: 'Adult',
    size: 'Medium',
    favoriteCategory: 'accessories',
    photoSlug: 'ed-dogs-banner',
  },
  {
    id: 'demo-nori',
    name: 'Nori',
    type: 'Cat',
    ageGroup: 'Adult',
    size: 'Small',
    favoriteCategory: 'toys',
    photoSlug: 'ed-cats-banner',
  },
]

type ShopCtx = {
  cart: BagLine[]
  cartCount: number
  savedLater: SavedLine[]
  wishlist: SavedLine[]
  pets: LocalPetProfile[]
  activePet: LocalPetProfile | null
  areaId: DeliveryAreaId
  slotId: string
  promoCode: string
  recentSearches: string[]
  recentViewed: string[]
  announceDismissed: boolean
  lastOrder: DemoOrder | null
  dialog: Dialog
  toast: string | null

  open: (d: Exclude<Dialog, null>) => void
  close: () => void
  notify: (msg: string) => void

  qtyOf: (productId: string, variantLabel?: string) => number
  add: (product: Product, variantLabel?: string, qty?: number) => void
  addMany: (items: Array<{ product: Product; variant?: string; qty: number }>) => void
  setQty: (productId: string, variantLabel: string, qty: number) => void
  changeLineVariant: (productId: string, oldVariant: string, newVariant: string) => void
  removeLine: (productId: string, variantLabel: string) => void
  clearCart: () => void

  moveLineToSavedLater: (productId: string, variantLabel: string) => void
  restoreSavedLater: (productId: string, variantLabel: string) => void
  removeSavedLater: (productId: string, variantLabel: string) => void

  isWishlisted: (productId: string) => boolean
  toggleWishlist: (product: Product, variantLabel?: string) => void
  clearWishlist: () => void

  addPet: (pet: Omit<LocalPetProfile, 'id'>) => void
  updatePet: (pet: LocalPetProfile) => void
  removePet: (id: string) => void
  setActivePet: (id: string | null) => void

  setAreaId: (id: DeliveryAreaId) => void
  setSlotId: (id: string) => void
  applyPromo: (code: string) => { ok: boolean; message: string }
  clearPromo: () => void
  recordSearch: (q: string) => void
  recordViewed: (productId: string) => void
  dismissAnnouncement: () => void
  placeDemoOrder: (order: DemoOrder) => void
}

const Ctx = createContext<ShopCtx | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<BagLine[]>(() => load(KEYS.bag, []))
  const [savedLater, setSavedLater] = useState<SavedLine[]>(() => load(KEYS.savedLater, []))
  const [wishlist, setWishlist] = useState<SavedLine[]>(() => load(KEYS.wishlist, []))
  const [pets, setPets] = useState<LocalPetProfile[]>(() => load(KEYS.pets, DEFAULT_PETS))
  const [activePetId, setActivePetId] = useState<string | null>(() => load(KEYS.activePet, DEFAULT_PETS[0].id))
  const [areaId, setAreaIdState] = useState<DeliveryAreaId>(() => load(KEYS.area, 'dhanmondi'))
  const [slotId, setSlotIdState] = useState<string>(() => load(KEYS.slot, DELIVERY_SLOTS[0].id))
  const [promoCode, setPromoCode] = useState<string>(() => load(KEYS.promo, ''))
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    load(KEYS.recentSearches, ['Cloud Nest Bed', 'Dog Harness', 'Cat Wand', 'Dry Dog Food']),
  )
  const [recentViewed, setRecentViewed] = useState<string[]>(() => load(KEYS.recentViewed, []))
  const [announceDismissed, setAnnounceDismissed] = useState<boolean>(() => load(KEYS.announceDismissed, false))
  const [lastOrder, setLastOrder] = useState<DemoOrder | null>(() => load(KEYS.lastOrder, null))
  const [dialog, setDialog] = useState<Dialog>(null)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => save(KEYS.bag, cart), [cart])
  useEffect(() => save(KEYS.savedLater, savedLater), [savedLater])
  useEffect(() => save(KEYS.wishlist, wishlist), [wishlist])
  useEffect(() => save(KEYS.pets, pets), [pets])
  useEffect(() => save(KEYS.activePet, activePetId), [activePetId])
  useEffect(() => save(KEYS.area, areaId), [areaId])
  useEffect(() => save(KEYS.slot, slotId), [slotId])
  useEffect(() => save(KEYS.promo, promoCode), [promoCode])
  useEffect(() => save(KEYS.recentSearches, recentSearches), [recentSearches])
  useEffect(() => save(KEYS.recentViewed, recentViewed), [recentViewed])
  useEffect(() => save(KEYS.announceDismissed, announceDismissed), [announceDismissed])
  useEffect(() => save(KEYS.lastOrder, lastOrder), [lastOrder])

  const notify = useCallback((msg: string) => setToast(msg), [])

  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(id)
  }, [toast])

  const open = useCallback((d: Exclude<Dialog, null>) => setDialog(d), [])
  const close = useCallback(() => setDialog(null), [])

  const cartCount = useMemo(() => cart.reduce((s, l) => s + l.qty, 0), [cart])
  const activePet = useMemo(() => pets.find((p) => p.id === activePetId) ?? null, [pets, activePetId])

  const qtyOf = useCallback(
    (productId: string, variantLabel?: string) => {
      if (variantLabel) return cart.find((l) => l.id === productId && l.variant === variantLabel)?.qty ?? 0
      return cart.filter((l) => l.id === productId).reduce((s, l) => s + l.qty, 0)
    },
    [cart],
  )

  const add = useCallback(
    (product: Product, variantLabel?: string, qty = 1) => {
      const label = variantLabel || defaultVariant(product).label
      setCart((prev) => {
        const hit = prev.find((l) => l.id === product.id && l.variant === label)
        if (hit) return prev.map((l) => (l === hit ? { ...l, qty: Math.min(24, l.qty + qty) } : l))
        return [...prev, { id: product.id, variant: label, qty: Math.max(1, qty) }]
      })
      notify(`Added ${product.name} (${label}) to bag`)
    },
    [notify],
  )

  const addMany = useCallback(
    (entries: Array<{ product: Product; variant?: string; qty: number }>) => {
      if (entries.length === 0) return
      setCart((prev) => {
        const next = [...prev]
        for (const entry of entries) {
          const label = entry.variant || defaultVariant(entry.product).label
          const idx = next.findIndex((l) => l.id === entry.product.id && l.variant === label)
          if (idx >= 0) next[idx] = { ...next[idx], qty: Math.min(24, next[idx].qty + entry.qty) }
          else next.push({ id: entry.product.id, variant: label, qty: Math.max(1, entry.qty) })
        }
        return next
      })
      notify(`Added ${entries.length} item${entries.length > 1 ? 's' : ''} to bag`)
    },
    [notify],
  )

  const setQty = useCallback((productId: string, variantLabel: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.id === productId && l.variant === variantLabel))
        : prev.map((l) => (l.id === productId && l.variant === variantLabel ? { ...l, qty: Math.min(24, qty) } : l)),
    )
  }, [])

  const changeLineVariant = useCallback((productId: string, oldVariant: string, newVariant: string) => {
    if (oldVariant === newVariant) return
    setCart((prev) => {
      const target = prev.find((l) => l.id === productId && l.variant === oldVariant)
      if (!target) return prev
      const existingNew = prev.find((l) => l.id === productId && l.variant === newVariant)
      if (existingNew) {
        return prev
          .filter((l) => !(l.id === productId && l.variant === oldVariant))
          .map((l) =>
            l.id === productId && l.variant === newVariant
              ? { ...l, qty: Math.min(24, l.qty + target.qty) }
              : l,
          )
      }
      return prev.map((l) => (l.id === productId && l.variant === oldVariant ? { ...l, variant: newVariant } : l))
    })
  }, [])

  const removeLine = useCallback((productId: string, variantLabel: string) => {
    setCart((prev) => prev.filter((l) => !(l.id === productId && l.variant === variantLabel)))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const moveLineToSavedLater = useCallback(
    (productId: string, variantLabel: string) => {
      removeLine(productId, variantLabel)
      setSavedLater((prev) =>
        prev.some((s) => s.id === productId && s.variant === variantLabel)
          ? prev
          : [{ id: productId, variant: variantLabel }, ...prev],
      )
      notify('Saved item for later')
    },
    [removeLine, notify],
  )

  const restoreSavedLater = useCallback(
    (productId: string, variantLabel: string) => {
      const p = productById(productId)
      if (!p) return
      setSavedLater((prev) => prev.filter((s) => !(s.id === productId && s.variant === variantLabel)))
      add(p, variantLabel, 1)
    },
    [add],
  )

  const removeSavedLater = useCallback((productId: string, variantLabel: string) => {
    setSavedLater((prev) => prev.filter((s) => !(s.id === productId && s.variant === variantLabel)))
  }, [])

  const isWishlisted = useCallback((productId: string) => wishlist.some((w) => w.id === productId), [wishlist])

  const toggleWishlist = useCallback(
    (product: Product, variantLabel?: string) => {
      const label = variantLabel || defaultVariant(product).label
      setWishlist((prev) => {
        const exists = prev.some((w) => w.id === product.id)
        if (exists) {
          notify(`Removed ${product.name} from wishlist`)
          return prev.filter((w) => w.id !== product.id)
        }
        notify(`Saved ${product.name} to wishlist`)
        return [{ id: product.id, variant: label }, ...prev]
      })
    },
    [notify],
  )

  const clearWishlist = useCallback(() => setWishlist([]), [])

  const addPet = useCallback(
    (pet: Omit<LocalPetProfile, 'id'>) => {
      const id = `pet-${Date.now()}`
      setPets((prev) => [...prev, { ...pet, id }])
      setActivePetId(id)
      notify(`Added local profile for ${pet.name}`)
    },
    [notify],
  )

  const updatePet = useCallback(
    (pet: LocalPetProfile) => {
      setPets((prev) => prev.map((x) => (x.id === pet.id ? pet : x)))
      notify(`Updated ${pet.name}'s local profile`)
    },
    [notify],
  )

  const removePet = useCallback((id: string) => {
    setPets((prev) => {
      const next = prev.filter((x) => x.id !== id)
      setActivePetId((cur) => (cur === id ? (next[0]?.id ?? null) : cur))
      return next
    })
  }, [])

  const setActivePet = useCallback((id: string | null) => setActivePetId(id), [])

  const setAreaId = useCallback(
    (id: DeliveryAreaId) => {
      setAreaIdState(id)
      const area = areaById(id)
      notify(area.supported ? `Area set to ${area.name}, ${area.city}` : 'Sample area outside delivery zone')
    },
    [notify],
  )

  const setSlotId = useCallback((id: string) => setSlotIdState(id), [])

  const applyPromo = useCallback(
    (code: string) => {
      const clean = code.trim().toUpperCase()
      if (!clean) return { ok: false, message: 'Enter PAW10 or HAPPY5.' }
      if (!PROMOS[clean]) return { ok: false, message: promoNote(clean) }
      const sub = cart.reduce((s, l) => s + linePrice(l), 0)
      setPromoCode(clean)
      return { ok: true, message: promoNote(clean, sub) }
    },
    [cart],
  )

  const clearPromo = useCallback(() => setPromoCode(''), [])

  const recordSearch = useCallback((q: string) => {
    if (!q) return
    setRecentSearches((prev) => [q, ...prev.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 6))
  }, [])

  const recordViewed = useCallback((productId: string) => {
    setRecentViewed((prev) => [productId, ...prev.filter((x) => x !== productId)].slice(0, 8))
  }, [])

  const dismissAnnouncement = useCallback(() => setAnnounceDismissed(true), [])

  const placeDemoOrder = useCallback((order: DemoOrder) => {
    setLastOrder(order)
    setCart([])
    setPromoCode('')
  }, [])

  return (
    <Ctx.Provider
      value={{
        cart,
        cartCount,
        savedLater,
        wishlist,
        pets,
        activePet,
        areaId,
        slotId,
        promoCode,
        recentSearches,
        recentViewed,
        announceDismissed,
        lastOrder,
        dialog,
        toast,
        open,
        close,
        notify,
        qtyOf,
        add,
        addMany,
        setQty,
        changeLineVariant,
        removeLine,
        clearCart,
        moveLineToSavedLater,
        restoreSavedLater,
        removeSavedLater,
        isWishlisted,
        toggleWishlist,
        clearWishlist,
        addPet,
        updatePet,
        removePet,
        setActivePet,
        setAreaId,
        setSlotId,
        applyPromo,
        clearPromo,
        recordSearch,
        recordViewed,
        dismissAnnouncement,
        placeDemoOrder,
      }}
    >
      {children}
    </Ctx.Provider>
  )
}

export function useShop() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useShop must be used inside ShopProvider')
  return v
}
