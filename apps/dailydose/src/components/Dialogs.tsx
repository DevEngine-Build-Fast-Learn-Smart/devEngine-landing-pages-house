import { useState } from 'react'
import {
  defaultVariant,
  money,
  productById,
  variantOf,
} from '../data/catalog.ts'
import { images, productPhoto, type ImageKey } from '../data/images.ts'
import { useLatest } from '../hooks/useLatest.ts'
import { areaById, DELIVERY_AREAS, DELIVERY_SLOTS, slotDateLabel } from '../lib/areas.ts'
import { searchCatalog } from '../lib/filters.ts'
import { link, navigate } from '../lib/router.ts'
import {
  bagTotals,
  isKnownPromo,
  promoNote,
  SUB_PREF_LABELS,
  type SubPreference,
  useShop,
} from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'
import { Modal } from './Modal.tsx'
import { Picture } from './Picture.tsx'

export function Dialogs() {
  const { dialog, close, toast } = useShop()
  const latestQuick = useLatest(dialog?.kind === 'quick' ? dialog.productId : null)
  const latestLightbox = useLatest(dialog?.kind === 'lightbox' ? dialog.image : null)

  return (
    <>
      <QuickViewDialog open={dialog?.kind === 'quick'} productId={latestQuick} onClose={close} />
      <SearchDialog open={dialog?.kind === 'search'} onClose={close} />
      <AreaDialog open={dialog?.kind === 'area'} onClose={close} />
      <BagDrawer open={dialog?.kind === 'bag'} onClose={close} />

      <Modal
        open={dialog?.kind === 'lightbox'}
        onClose={close}
        labelledBy="dd-lb-cap"
        className="w-[min(94vw,56rem)] rounded-2xl bg-ink p-0 text-pure-white"
      >
        {latestLightbox && (
          <div className="relative p-4 md:p-6">
            <button
              type="button"
              onClick={close}
              aria-label="Close expanded photo"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-pure-white text-ink"
            >
              <Icon.Close size={18} />
            </button>
            <div className="overflow-hidden rounded-xl">
              <Picture
                image={images[latestLightbox.key as ImageKey] ?? images.heroMarket}
                sizes="(max-width: 768px) 94vw, 880px"
                className="block w-full"
              />
            </div>
            <p id="dd-lb-cap" className="mt-3 text-[0.86rem] text-pure-white/85">
              {latestLightbox.caption ?? latestLightbox.alt}
            </p>
          </div>
        )}
      </Modal>

      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="panel-fade fixed bottom-5 right-5 z-50 flex max-w-xs items-center gap-2 rounded-xl bg-forest-deep px-4 py-3 text-[0.82rem] font-medium text-pure-white shadow-xl"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bright-lime text-ink">
            <Icon.Check size={12} />
          </span>
          <span>{toast.text}</span>
        </div>
      )}
    </>
  )
}

function QuickViewDialog({
  open,
  productId,
  onClose,
}: {
  open: boolean
  productId: string | null
  onClose: () => void
}) {
  const { add, isWishlisted, toggleWishlist } = useShop()
  const product = productId ? productById(productId) : undefined
  const [prevId, setPrevId] = useState(productId)
  const [variantLabel, setVariantLabel] = useState(() => (product ? defaultVariant(product).label : ''))
  const [qty, setQty] = useState(1)

  if (prevId !== productId && product) {
    setPrevId(productId)
    setVariantLabel(defaultVariant(product).label)
    setQty(1)
  }

  if (!product) {
    return (
      <Modal open={open} onClose={onClose} labelledBy="dd-qv-title">
        <div id="dd-qv-title" className="p-6" />
      </Modal>
    )
  }

  const activeVariant = variantOf(product, variantLabel)
  const wishlisted = isWishlisted(product.id)

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="dd-qv-title"
      className="w-[min(95vw,50rem)] rounded-2xl border border-line bg-pure-white p-0 text-ink"
    >
      <div className="grid md:grid-cols-[0.95fr_1.05fr]">
        <div className="relative flex items-center justify-center overflow-hidden bg-soft-surface">
          <Picture
            image={productPhoto(product.slug, `${product.name} ${activeVariant.label}`)}
            sizes="360px"
            className="block aspect-[4/3] h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
          />
          <span className="absolute bottom-3 left-3 rounded-full border border-white/60 bg-pure-white/92 px-3 py-1 text-[0.7rem] font-bold text-botanical shadow-xs backdrop-blur-md">
            {activeVariant.label}
          </span>
        </div>
        <div className="flex flex-col justify-between p-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="eyebrow">{product.subcategory}</p>
                <h2 id="dd-qv-title" className="mt-1 font-display text-[1.55rem] font-bold text-ink">
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close quick view"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line hover:border-botanical"
              >
                <Icon.Close size={16} />
              </button>
            </div>
            <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{product.description}</p>

            <div className="mt-4">
              <p className="text-[0.74rem] font-bold uppercase tracking-[0.08em] text-muted">Pack Size / Weight</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setVariantLabel(v.label)}
                    className={`rounded-lg border px-3 py-1.5 text-[0.78rem] font-semibold ${
                      v.label === activeVariant.label
                        ? 'border-botanical bg-botanical text-pure-white'
                        : 'border-line bg-soft-surface text-ink hover:border-botanical'
                    }`}
                  >
                    {v.label} · {money(v.price)}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[0.76rem] font-medium text-muted">Unit rate: {activeVariant.unitRate}</p>
            </div>

            <div className="mt-4 rounded-lg bg-soft-surface p-3 text-[0.78rem] text-muted">
              <strong className="text-ink">Storage:</strong> {product.storage}
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-line pt-4">
            <div className="flex items-center gap-2.5">
              <div className="inline-flex h-11 items-center rounded-lg border border-line bg-soft-surface">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((n) => Math.max(1, n - 1))}
                  className="flex h-full w-9 items-center justify-center"
                >
                  <Icon.Minus size={13} />
                </button>
                <span className="w-8 text-center text-[0.86rem] font-bold tabular-nums">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((n) => n + 1)}
                  className="flex h-full w-9 items-center justify-center"
                >
                  <Icon.Plus size={13} />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  add(product, activeVariant.label, qty)
                  onClose()
                }}
                className="btn-spring h-11 flex-1 rounded-lg bg-botanical px-4 text-[0.82rem] font-bold text-pure-white hover:bg-forest-deep"
              >
                Add to Basket — {money(activeVariant.price * qty)}
              </button>
              <button
                type="button"
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                onClick={() => toggleWishlist(product, activeVariant.label)}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-soft-surface"
              >
                <Icon.Heart size={17} filled={wishlisted} className={wishlisted ? 'text-coral-ink' : ''} />
              </button>
            </div>
            <a
              href={link(`/product/${product.slug}`)}
              onClick={onClose}
              className="block text-center text-[0.78rem] font-semibold text-botanical hover:underline"
            >
              View Ingredients, Allergens &amp; Details →
            </a>
          </div>
        </div>
      </div>
    </Modal>
  )
}

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { add, recentSearches, recordSearch } = useShop()
  const [query, setQuery] = useState('')
  const results = query.trim() ? searchCatalog(query) : []

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    recordSearch(query.trim())
    onClose()
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="dd-search-title"
      className="mt-6 w-[min(94vw,46rem)] rounded-2xl border border-line bg-pure-white p-0 text-ink"
    >
      <div className="p-5 md:p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 id="dd-search-title" className="eyebrow">
            Search Groceries &amp; Essentials
          </h2>
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line hover:border-botanical"
          >
            <Icon.Close size={16} />
          </button>
        </div>

        <form onSubmit={submitSearch} className="mt-3 flex gap-2">
          <input
            type="text"
            inputMode="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search rice, milk, eggs, banana, chicken, cooking oil..."
            className="min-w-0 flex-1 rounded-xl border border-line bg-soft-surface px-4 py-2.5 text-[0.92rem] text-ink focus:border-botanical focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-xl border border-line px-3 text-[0.76rem] font-medium text-muted hover:text-ink"
            >
              Clear
            </button>
          )}
          <button
            type="submit"
            className="rounded-xl bg-botanical px-5 py-2.5 text-[0.82rem] font-semibold text-pure-white hover:bg-forest-deep"
          >
            Search
          </button>
        </form>

        {!query.trim() ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-muted">Popular Pantry Searches</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {['Rice', 'Milk', 'Eggs', 'Banana', 'Chicken', 'Cooking oil', 'Bread', 'Tomato'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-line bg-soft-surface px-3 py-1 text-[0.78rem] font-medium text-ink hover:border-botanical"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
            {recentSearches.length > 0 && (
              <div>
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-muted">Recent Searches</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {recentSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="rounded-full border border-line bg-soft-mint px-3 py-1 text-[0.78rem] font-medium text-botanical"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 max-h-[55vh] overflow-y-auto pr-1">
            {results.length === 0 ? (
              <p className="text-[0.88rem] text-muted">No grocery items matched &ldquo;{query}&rdquo;.</p>
            ) : (
              <ul className="divide-y divide-line">
                {results.slice(0, 7).map((p) => {
                  const dv = defaultVariant(p)
                  return (
                    <li key={p.id} className="flex items-center justify-between gap-3 py-2.5">
                      <a
                        href={link(`/product/${p.slug}`)}
                        onClick={() => {
                          recordSearch(query.trim())
                          onClose()
                        }}
                        className="flex min-w-0 items-center gap-3 hover:text-botanical"
                      >
                        <span className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-line bg-soft-surface">
                          <Picture
                            image={productPhoto(p.slug, p.name)}
                            sizes="64px"
                            className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                          />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-ink">{p.name}</p>
                          <p className="text-[0.74rem] text-muted">
                            {dv.label} · {dv.unitRate}
                          </p>
                        </div>
                      </a>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="text-[0.88rem] font-bold tabular-nums text-ink">{money(dv.price)}</span>
                        <button
                          type="button"
                          onClick={() => add(p, dv.label, 1)}
                          className="rounded-lg bg-botanical px-3 py-1.5 text-[0.72rem] font-semibold text-pure-white hover:bg-forest-deep"
                        >
                          + Add
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        )}
      </div>
    </Modal>
  )
}

function AreaDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { areaId, setAreaId, slotId, setSlotId } = useShop()
  const activeArea = areaById(areaId)

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="dd-area-title"
      className="w-[min(94vw,40rem)] rounded-2xl border border-line bg-pure-white p-0 text-ink"
    >
      <div className="p-6 space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="eyebrow">Conceptual Delivery Zone &amp; Slot</p>
            <h2 id="dd-area-title" className="mt-1 font-display text-[1.5rem] font-bold text-ink">
              Choose your sample area
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close delivery area picker"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line"
          >
            <Icon.Close size={16} />
          </button>
        </div>

        <p className="rounded-lg bg-soft-surface p-3 text-[0.78rem] text-muted">
          Demonstration zone selector only—selecting an area updates sample courier fees and preview windows without confirming live coverage or requesting browser geolocation.
        </p>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {DELIVERY_AREAS.map((area) => {
            const active = area.id === areaId
            return (
              <button
                key={area.id}
                type="button"
                aria-pressed={active}
                onClick={() => setAreaId(area.id)}
                className={`rounded-xl border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-botanical bg-soft-mint/70'
                    : 'border-line bg-pure-white hover:border-botanical/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-ink">{area.name}</span>
                  <span className="text-[0.72rem] font-bold tabular-nums text-botanical">
                    {area.supported ? money(area.fee) : 'Unsupported'}
                  </span>
                </div>
                <p className="mt-1 text-[0.73rem] text-muted">{area.windowSummary}</p>
              </button>
            )
          })}
        </div>

        {!activeArea.supported ? (
          <div role="status" className="rounded-xl border border-coral/40 bg-coral/10 p-4 text-[0.84rem] text-coral-ink">
            {activeArea.note}
          </div>
        ) : (
          <div>
            <p className="eyebrow">Sample Time Window</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {DELIVERY_SLOTS.slice(0, 6).map((slot) => {
                const picked = slot.id === slotId
                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => setSlotId(slot.id)}
                    className={`rounded-lg border px-3 py-2 text-left text-[0.76rem] ${
                      !slot.available
                        ? 'cursor-not-allowed border-line bg-muted-surface/70 text-muted line-through'
                        : picked
                          ? 'border-botanical bg-botanical text-pure-white'
                          : 'border-line bg-soft-surface text-ink hover:border-botanical'
                    }`}
                  >
                    <span className="block font-semibold">
                      {slotDateLabel(slot.dayOffset)} · {slot.window}
                    </span>
                    <span className="opacity-85">
                      {slot.available ? slot.hours : `${slot.hours} (Sample full)`}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="flex justify-end border-t border-line pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-botanical px-6 py-2.5 text-[0.82rem] font-semibold text-pure-white hover:bg-forest-deep"
          >
            Done Shopping in {activeArea.name}
          </button>
        </div>
      </div>
    </Modal>
  )
}

function BagDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const {
    cart,
    savedLater,
    areaId,
    slotId,
    globalSubPref,
    unavailableIds,
    promoCode,
    setQty,
    changeLineVariant,
    setLineSub,
    removeLine,
    moveLineToSavedLater,
    restoreSavedLater,
    setGlobalSubPref,
    toggleUnavailableDemo,
    applyPromo,
    clearPromo,
    open: openDialog,
  } = useShop()

  const [promoInput, setPromoInput] = useState(promoCode)
  const area = areaById(areaId)
  const slot = DELIVERY_SLOTS.find((s) => s.id === slotId) ?? DELIVERY_SLOTS[1]
  const totals = bagTotals(cart, promoCode, areaId)
  const progressPct = totals.threshold > 0 ? Math.min(100, Math.round((totals.subtotal / totals.threshold) * 100)) : 0

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="dd-bag-title"
      className="dialog-drawer ml-auto mr-0 my-0 h-dvh max-h-dvh w-[min(100vw,29rem)] rounded-none border-l border-line bg-pure-white p-0 text-ink"
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <h2 id="dd-bag-title" className="font-display text-[1.35rem] font-bold">
              Grocery Basket ({cart.reduce((s, l) => s + l.qty, 0)})
            </h2>
            <button
              type="button"
              onClick={() => openDialog({ kind: 'area' })}
              className="mt-0.5 inline-flex items-center gap-1 text-[0.74rem] font-medium text-botanical hover:underline"
            >
              <Icon.Pin size={12} />
              <span>
                {area.supported ? `${area.name} · ${slot.window}` : 'Outside sample zone'}
              </span>
            </button>
          </div>
          <button
            type="button"
            aria-label="Close basket drawer"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line hover:border-botanical"
          >
            <Icon.Close size={16} />
          </button>
        </div>

        {/* Sample threshold bar */}
        {cart.length > 0 && area.supported && area.freeThreshold > 0 && (
          <div className="border-b border-line bg-soft-mint/45 px-5 py-2.5 text-[0.76rem]">
            <div className="flex justify-between font-medium text-ink">
              <span>
                {totals.qualifiesFree
                  ? 'Sample threshold reached: ৳0 demo courier fee'
                  : `Add ${money(totals.remainingForFree)} more for complimentary demo delivery`}
              </span>
              <span className="tabular-nums text-botanical">{progressPct}%</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-pure-white">
              <div
                className="h-full rounded-full bg-leaf transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-soft-mint text-botanical">
              <Icon.Basket size={26} />
            </span>
            <p className="mt-4 font-display text-[1.35rem] font-bold text-ink">Your basket is empty</p>
            <p className="mt-1.5 text-[0.86rem] text-muted">
              Add daily essentials or load a starter weekly basket in one click.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <a
                href={link('/shop')}
                onClick={onClose}
                className="rounded-lg bg-botanical px-5 py-2.5 text-[0.8rem] font-semibold text-pure-white"
              >
                Browse Groceries
              </a>
              <a
                href={link('/weekly-shop')}
                onClick={onClose}
                className="rounded-lg border border-line bg-soft-surface px-5 py-2.5 text-[0.8rem] font-semibold text-ink"
              >
                Weekly Shop
              </a>
            </div>
          </div>
        ) : (
          <>
            {/* Global Substitution Shortcut */}
            <div className="border-b border-line bg-soft-surface px-5 py-2.5">
              <label htmlFor="bag-global-sub" className="block text-[0.7rem] font-bold uppercase tracking-[0.06em] text-muted">
                Default Substitution Rule (All Items)
              </label>
              <select
                id="bag-global-sub"
                value={globalSubPref}
                onChange={(e) => setGlobalSubPref(e.target.value as SubPreference)}
                className="mt-1 w-full rounded-lg border border-line bg-pure-white px-2.5 py-1.5 text-[0.76rem] font-medium text-ink"
              >
                {(Object.keys(SUB_PREF_LABELS) as SubPreference[]).map((k) => (
                  <option key={k} value={k}>
                    {SUB_PREF_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {cart.map((line) => {
                const product = productById(line.id)
                if (!product) return null
                const v = variantOf(product, line.variant)
                const subSimUnavailable = unavailableIds.includes(product.id)
                const candidateSub = product.substitutes[0] ? productById(product.substitutes[0]) : undefined
                return (
                  <div key={`${line.id}:${line.variant}`} className="py-4">
                    <div className="flex gap-3">
                      <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-line bg-soft-surface">
                        <Picture
                          image={productPhoto(product.slug, product.name)}
                          sizes="96px"
                          className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <a
                            href={link(`/product/${product.slug}`)}
                            onClick={onClose}
                            className="font-semibold text-ink hover:text-botanical"
                          >
                            {product.name}
                          </a>
                          <span className="font-bold tabular-nums text-ink">{money(v.price * line.qty)}</span>
                        </div>
                        <p className="text-[0.72rem] text-muted">{v.unitRate}</p>

                        {/* Pack switcher & qty */}
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                          <select
                            aria-label={`Pack size for ${product.name}`}
                            value={line.variant}
                            onChange={(e) => changeLineVariant(line.id, line.variant, e.target.value)}
                            className="rounded-md border border-line bg-soft-surface px-2 py-1 text-[0.72rem] font-medium text-ink"
                          >
                            {product.variants.map((opt) => (
                              <option key={opt.label} value={opt.label}>
                                {opt.label}
                              </option>
                            ))}
                          </select>

                          <div className="inline-flex items-center rounded-md border border-line bg-soft-surface">
                            <button
                              type="button"
                              aria-label={`Decrease ${product.name}`}
                              onClick={() => setQty(line.id, line.variant, line.qty - 1)}
                              className="flex h-7 w-7 items-center justify-center hover:text-botanical"
                            >
                              <Icon.Minus size={12} />
                            </button>
                            <span className="w-6 text-center text-[0.78rem] font-bold tabular-nums">{line.qty}</span>
                            <button
                              type="button"
                              aria-label={`Increase ${product.name}`}
                              onClick={() => setQty(line.id, line.variant, line.qty + 1)}
                              className="flex h-7 w-7 items-center justify-center hover:text-botanical"
                            >
                              <Icon.Plus size={12} />
                            </button>
                          </div>
                        </div>

                        {/* Substitution & Demo Stock Toggle */}
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[0.71rem]">
                          <select
                            aria-label={`Substitution rule for ${product.name}`}
                            value={line.subPref ?? globalSubPref}
                            onChange={(e) => setLineSub(line.id, line.variant, e.target.value as SubPreference)}
                            className="max-w-[11rem] rounded-md border border-line bg-pure-white px-2 py-1 text-muted"
                          >
                            {(Object.keys(SUB_PREF_LABELS) as SubPreference[]).map((k) => (
                              <option key={k} value={k}>
                                {k === 'best-match' ? 'Best match' : k === 'ask-first' ? 'Ask first (demo)' : 'Do not replace'}
                              </option>
                            ))}
                          </select>

                          <div className="flex gap-2.5 text-muted">
                            <button
                              type="button"
                              onClick={() => moveLineToSavedLater(line.id, line.variant)}
                              className="hover:text-ink underline underline-offset-2"
                            >
                              Save later
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleUnavailableDemo(product.id)}
                              className="hover:text-botanical underline underline-offset-2"
                            >
                              {subSimUnavailable ? 'Restore item' : 'Test sub'}
                            </button>
                            <button
                              type="button"
                              onClick={() => removeLine(line.id, line.variant)}
                              className="hover:text-coral-ink underline underline-offset-2"
                            >
                              Remove
                            </button>
                          </div>
                        </div>

                        {subSimUnavailable && candidateSub && (
                          <div className="mt-2 rounded-lg border border-citrus bg-citrus/25 p-2.5 text-[0.74rem]">
                            <p className="font-semibold text-ink">
                              Demo scenario: {product.name} marked unavailable.
                            </p>
                            <div className="mt-1 flex items-center justify-between gap-2">
                              <span>
                                Suggested: <strong>{candidateSub.name}</strong> ({money(defaultVariant(candidateSub).price)})
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  removeLine(line.id, line.variant)
                                  toggleUnavailableDemo(product.id)
                                  setQty(candidateSub.id, defaultVariant(candidateSub).label, line.qty)
                                }}
                                className="rounded-md bg-botanical px-2 py-1 text-[0.68rem] font-semibold text-pure-white"
                              >
                                Swap
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}

              {savedLater.length > 0 && (
                <div className="py-3 text-[0.78rem]">
                  <p className="font-bold text-muted">Saved for Later ({savedLater.length})</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {savedLater.map((s) => {
                      const p = productById(s.id)
                      if (!p) return null
                      return (
                        <button
                          key={`${s.id}:${s.variant}`}
                          type="button"
                          onClick={() => restoreSavedLater(s.id, s.variant)}
                          className="rounded-full border border-line bg-soft-surface px-3 py-1 text-ink hover:border-botanical"
                        >
                          + Restore {p.name}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Footer totals */}
            <div className="border-t border-line bg-soft-surface p-5 space-y-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  applyPromo(promoInput)
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  aria-label="Promo code"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (DAILY10)"
                  className="min-w-0 flex-1 rounded-lg border border-line bg-pure-white px-3 py-1.5 text-[0.8rem] uppercase text-ink"
                />
                {promoCode ? (
                  <button
                    type="button"
                    onClick={() => {
                      clearPromo()
                      setPromoInput('')
                    }}
                    className="rounded-lg border border-line bg-pure-white px-3 py-1.5 text-[0.74rem] font-semibold"
                  >
                    Clear
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="rounded-lg bg-ink px-3.5 py-1.5 text-[0.74rem] font-semibold text-pure-white"
                  >
                    Apply
                  </button>
                )}
              </form>
              {promoCode && isKnownPromo(promoCode) && (
                <p className="text-[0.74rem] font-semibold text-botanical">{promoNote(promoCode)}</p>
              )}

              <dl className="space-y-1 border-t border-line pt-2.5 text-[0.84rem] tabular-nums">
                <div className="flex justify-between text-muted">
                  <dt>Subtotal</dt>
                  <dd className="font-semibold text-ink">{money(totals.subtotal)}</dd>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-botanical">
                    <dt>Promo Discount</dt>
                    <dd className="font-semibold">-{money(totals.discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-muted">
                  <dt>Sample Delivery ({area.name})</dt>
                  <dd className="font-semibold text-ink">{totals.shipping === 0 ? '৳0' : money(totals.shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-line pt-2 text-[0.98rem] font-bold text-ink">
                  <dt>Estimated Total</dt>
                  <dd>{money(totals.total)}</dd>
                </div>
              </dl>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={link('/cart')}
                  onClick={onClose}
                  className="rounded-xl border border-line bg-pure-white py-2.5 text-center text-[0.8rem] font-bold text-ink hover:border-botanical"
                >
                  View Basket
                </a>
                <a
                  href={link('/checkout')}
                  onClick={onClose}
                  className="btn-spring rounded-xl bg-botanical py-2.5 text-center text-[0.8rem] font-bold text-pure-white hover:bg-forest-deep"
                >
                  Checkout
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}
