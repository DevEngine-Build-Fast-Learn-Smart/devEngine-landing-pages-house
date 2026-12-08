import { useState } from 'react'
import { defaultVariant, money, productById, products, variantOf } from '../data/catalog.ts'
import { productPhoto } from '../data/images.ts'
import { useLatest } from '../hooks/useLatest.ts'
import { areaById, DELIVERY_AREAS, DELIVERY_SLOTS, slotDateLabel } from '../lib/areas.ts'
import { filterCatalog } from '../lib/filters.ts'
import { link, navigate } from '../lib/router.ts'
import { bagTotals, isKnownPromo, promoNote, useShop } from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'
import { Modal } from './Modal.tsx'
import { Picture } from './Picture.tsx'

export function Dialogs() {
  const { dialog, close, toast } = useShop()
  const latestQuick = useLatest(dialog?.kind === 'quick' ? dialog.productId : null)
  const latestLightbox = useLatest(dialog?.kind === 'lightbox' ? dialog.image : null)

  return (
    <>
      <QuickViewDialog productId={latestQuick} open={dialog?.kind === 'quick'} onClose={close} />
      <BagDrawer open={dialog?.kind === 'bag'} onClose={close} />
      <SearchDialog open={dialog?.kind === 'search'} onClose={close} />
      <AreaDialog open={dialog?.kind === 'area'} onClose={close} />
      <LightboxDialog
        title={dialog?.kind === 'lightbox' ? dialog.title : 'Preview'}
        image={latestLightbox}
        open={dialog?.kind === 'lightbox'}
        onClose={close}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl border border-line bg-deep-ink px-4 py-3 text-[0.82rem] font-semibold text-warm-milk shadow-xl"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-coral text-deep-ink">
            <Icon.Check size={12} />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </>
  )
}

/* ---------------------------------------------------------------- Quick View */

function QuickViewDialog({ productId, open, onClose }: { productId: string | null; open: boolean; onClose: () => void }) {
  const product = productId ? productById(productId) : undefined
  const { add, isWishlisted, toggleWishlist } = useShop()
  const [selected, setSelected] = useState('')
  const [qty, setQty] = useState(1)

  if (!product) return null

  const activeVariant =
    product.variants.find((v) => v.label === selected) ?? defaultVariant(product)
  const wishlisted = isWishlisted(product.id)

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="paw-qv-title"
      className="w-[min(95vw,52rem)] overflow-hidden rounded-3xl border border-line bg-soft-ivory p-0 text-deep-ink"
    >
      <div className="grid md:grid-cols-[0.95fr_1.05fr]">
        <div className="relative bg-light-surface">
          <Picture
            image={productPhoto(product.slug, product.name)}
            sizes="420px"
            className="block aspect-[4/3] h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
          />
          <span className="absolute left-3.5 top-3.5 rounded-full bg-soft-ivory/95 px-3 py-1 text-[0.68rem] font-bold text-deep-ink shadow-xs">
            {product.petType}
          </span>
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="eyebrow">{product.subcategory}</p>
                <h2 id="paw-qv-title" className="mt-1 font-display text-[1.55rem] font-bold text-deep-ink">
                  {product.name}
                </h2>
                <p className="text-[0.86rem] text-muted">{product.subtitle}</p>
              </div>
              <button
                type="button"
                aria-label="Close quick view"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-line hover:border-coral-ink"
              >
                <Icon.Close size={15} />
              </button>
            </div>

            <div className="mt-4 flex items-baseline gap-2.5 border-y border-line py-3 tabular-nums">
              <span className="font-display text-[1.6rem] font-bold text-deep-ink">{money(activeVariant.price)}</span>
              {activeVariant.previousPrice && (
                <span className="text-[0.9rem] text-muted line-through">{money(activeVariant.previousPrice)}</span>
              )}
              <span className="ml-auto text-[0.72rem] font-semibold text-meadow-ink">{product.availability}</span>
            </div>

            <p className="mt-3 text-[0.84rem] leading-relaxed text-muted">{product.shortDescription}</p>

            {/* Variants */}
            <div className="mt-4">
              <p className="text-[0.74rem] font-bold uppercase tracking-[0.06em] text-muted">
                Option / Pack / Size
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {product.variants.map((v) => {
                  const isSel = v.label === activeVariant.label
                  return (
                    <button
                      key={v.label}
                      type="button"
                      aria-pressed={isSel}
                      onClick={() => setSelected(v.label)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.74rem] font-semibold transition-colors ${
                        isSel
                          ? 'border-deep-ink bg-deep-ink text-soft-ivory'
                          : 'border-line bg-light-surface text-deep-ink hover:border-coral-ink'
                      }`}
                    >
                      {v.colorHex && (
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: v.colorHex }}
                          aria-hidden="true"
                        />
                      )}
                      <span>{v.label}</span>
                    </button>
                  )
                })}
              </div>
              {activeVariant.dimensionNote && (
                <p className="mt-1.5 text-[0.73rem] text-muted">Specs: {activeVariant.dimensionNote}</p>
              )}
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="inline-flex h-10 items-center overflow-hidden rounded-xl border border-line bg-light-surface">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-full w-9 items-center justify-center hover:bg-soft-peach"
                >
                  <Icon.Minus size={13} />
                </button>
                <span className="w-8 text-center text-[0.84rem] font-bold tabular-nums">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="flex h-full w-9 items-center justify-center hover:bg-soft-peach"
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
                className="btn-spring flex-1 rounded-xl bg-deep-ink py-2.5 text-[0.82rem] font-bold text-soft-ivory hover:bg-coral-ink"
              >
                Add to Bag · {money(activeVariant.price * qty)}
              </button>

              <button
                type="button"
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                onClick={() => toggleWishlist(product, activeVariant.label)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-light-surface text-deep-ink hover:border-coral-ink"
              >
                <Icon.Heart size={16} filled={wishlisted} className={wishlisted ? 'text-coral-ink' : ''} />
              </button>
            </div>

            <a
              href={link(`/product/${product.slug}`)}
              onClick={onClose}
              className="block w-full rounded-xl border border-line bg-light-surface py-2 text-center text-[0.78rem] font-semibold text-deep-ink hover:border-coral-ink"
            >
              View Full Product Details →
            </a>
          </div>
        </div>
      </div>
    </Modal>
  )
}

/* ---------------------------------------------------------------- Bag Drawer */

function BagDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const {
    cart,
    areaId,
    slotId,
    promoCode,
    setQty,
    changeLineVariant,
    removeLine,
    moveLineToSavedLater,
    applyPromo,
    clearPromo,
    setSlotId,
    open: openDialog,
  } = useShop()

  const [promoInput, setPromoInput] = useState(promoCode)
  const [promoStatus, setPromoStatus] = useState<string | null>(null)
  const area = areaById(areaId)
  const totals = bagTotals(cart, promoCode, areaId)

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="paw-bag-title"
      className="dialog-drawer ml-auto h-dvh w-[min(100vw,28rem)] border-l border-line bg-soft-ivory p-0 text-deep-ink"
    >
      <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div>
          <h2 id="paw-bag-title" className="font-display text-[1.25rem] font-bold">
            Your Shopping Bag
          </h2>
          <p className="text-[0.74rem] text-muted">
            {area.supported ? `Demo zone: ${area.name}, Dhaka` : 'Select a Dhaka sample area'}
          </p>
        </div>
        <button
          type="button"
          aria-label="Close shopping bag"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-line hover:border-coral-ink"
        >
          <Icon.Close size={15} />
        </button>
      </div>

      {/* Delivery area & free-threshold progress */}
      <div className="border-b border-line bg-light-surface/75 px-5 py-3">
        <div className="flex items-center justify-between text-[0.76rem]">
          <button
            type="button"
            onClick={() => openDialog({ kind: 'area' })}
            className="inline-flex items-center gap-1 font-semibold text-coral-ink hover:underline"
          >
            <Icon.Pin size={12} />
            <span>{area.supported ? `${area.name}, ${area.city}` : 'Switch Zone'}</span>
          </button>
          <span className="tabular-nums text-muted">
            {!area.supported
              ? 'Demo coverage check'
              : totals.freeGap === 0
                ? 'Free sample shipping unlocked'
                : `${money(totals.freeGap)} to free sample threshold`}
          </span>
        </div>
        {area.supported && (
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-coral transition-all duration-300"
              style={{ width: `${Math.min(100, Math.round((totals.subtotal / area.freeThreshold) * 100))}%` }}
            />
          </div>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
          <p className="font-display text-[1.3rem] font-bold">Your pet bag is empty.</p>
          <p className="mt-1.5 max-w-xs text-[0.84rem] text-muted">
            Browse dog essentials, cat favorites or use our Pet Finder to start building a basket.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <a
              href={link('/dogs')}
              onClick={onClose}
              className="rounded-xl bg-deep-ink px-4 py-2.5 text-[0.78rem] font-semibold text-soft-ivory"
            >
              Shop Dogs
            </a>
            <a
              href={link('/cats')}
              onClick={onClose}
              className="rounded-xl border border-line bg-light-surface px-4 py-2.5 text-[0.78rem] font-semibold text-deep-ink"
            >
              Shop Cats
            </a>
          </div>
        </div>
      ) : (
        <>
          <div className="border-b border-line bg-soft-peach/35 px-5 py-2.5">
            <label htmlFor="paw-drawer-slot" className="block text-[0.7rem] font-bold uppercase tracking-[0.06em] text-muted">
              Sample Delivery Window
            </label>
            <select
              id="paw-drawer-slot"
              value={slotId}
              onChange={(e) => setSlotId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-line bg-soft-ivory px-2.5 py-1.5 text-[0.76rem] font-medium"
            >
              {DELIVERY_SLOTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {slotDateLabel(s.dayOffset)} · {s.label} ({s.hours})
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 divide-y divide-line overflow-y-auto px-5">
            {cart.map((line) => {
              const p = productById(line.id)
              if (!p) return null
              const v = variantOf(p, line.variant)
              return (
                <div key={`${line.id}:${line.variant}`} className="py-4">
                  <div className="flex gap-3">
                    <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-line bg-light-surface">
                      <Picture
                        image={productPhoto(p.slug, p.name)}
                        sizes="96px"
                        className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={link(`/product/${p.slug}`)}
                          onClick={onClose}
                          className="font-bold text-deep-ink hover:text-coral-ink"
                        >
                          {p.name}
                        </a>
                        <span className="font-bold tabular-nums">{money(v.price * line.qty)}</span>
                      </div>
                      <p className="text-[0.71rem] text-muted">{p.petType}</p>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                        <select
                          aria-label={`Variant for ${p.name}`}
                          value={line.variant}
                          onChange={(e) => changeLineVariant(line.id, line.variant, e.target.value)}
                          className="max-w-[9.5rem] truncate rounded-lg border border-line bg-light-surface px-2 py-1 text-[0.72rem] font-medium"
                        >
                          {p.variants.map((opt) => (
                            <option key={opt.label} value={opt.label}>
                              {opt.label}
                            </option>
                          ))}
                        </select>

                        <div className="inline-flex h-7 items-center overflow-hidden rounded-lg border border-line bg-light-surface">
                          <button
                            type="button"
                            aria-label={`Decrease ${p.name} quantity`}
                            onClick={() => setQty(line.id, line.variant, line.qty - 1)}
                            className="flex h-full w-7 items-center justify-center hover:bg-soft-peach"
                          >
                            <Icon.Minus size={11} />
                          </button>
                          <span className="w-6 text-center text-[0.74rem] font-bold tabular-nums">{line.qty}</span>
                          <button
                            type="button"
                            aria-label={`Increase ${p.name} quantity`}
                            onClick={() => setQty(line.id, line.variant, line.qty + 1)}
                            className="flex h-full w-7 items-center justify-center hover:bg-soft-peach"
                          >
                            <Icon.Plus size={11} />
                          </button>
                        </div>
                      </div>

                      <div className="mt-2 flex gap-3 text-[0.7rem] text-muted">
                        <button
                          type="button"
                          onClick={() => moveLineToSavedLater(line.id, line.variant)}
                          className="hover:text-deep-ink"
                        >
                          Save for later
                        </button>
                        <button
                          type="button"
                          onClick={() => removeLine(line.id, line.variant)}
                          className="hover:text-coral-ink"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="border-t border-line bg-light-surface px-5 py-4 space-y-3">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const res = applyPromo(promoInput)
                setPromoStatus(res.message)
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Demo code: PAW10 or HAPPY5"
                className="min-w-0 flex-1 rounded-xl border border-line bg-soft-ivory px-3 py-1.5 text-[0.78rem]"
              />
              <button
                type="submit"
                className="rounded-xl border border-line bg-soft-ivory px-3.5 py-1.5 text-[0.76rem] font-bold hover:border-coral-ink"
              >
                Apply
              </button>
              {promoCode && (
                <button
                  type="button"
                  onClick={() => {
                    clearPromo()
                    setPromoInput('')
                    setPromoStatus(null)
                  }}
                  className="text-[0.72rem] text-muted hover:text-coral-ink"
                >
                  Clear
                </button>
              )}
            </form>
            {(promoStatus || promoCode) && (
              <p className={`text-[0.72rem] font-medium ${isKnownPromo(promoCode || promoInput) ? 'text-meadow-ink' : 'text-coral-ink'}`}>
                {promoStatus ?? promoNote(promoCode, totals.subtotal)}
              </p>
            )}

            <div className="space-y-1 text-[0.8rem] tabular-nums">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span>{money(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between font-medium text-meadow-ink">
                  <span>Demo discount ({promoCode})</span>
                  <span>−{money(totals.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <span>Sample courier</span>
                <span>{totals.shipping === 0 ? 'Free' : money(totals.shipping)}</span>
              </div>
              <div className="flex justify-between border-t border-line pt-2 text-[0.95rem] font-bold text-deep-ink">
                <span>Estimated Demo Total</span>
                <span>{money(totals.total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={link('/cart')}
                onClick={onClose}
                className="rounded-xl border border-line bg-soft-ivory py-2.5 text-center text-[0.78rem] font-semibold text-deep-ink hover:border-coral-ink"
              >
                Full Cart
              </a>
              <a
                href={link('/checkout')}
                onClick={onClose}
                className="btn-spring rounded-xl bg-deep-ink py-2.5 text-center text-[0.78rem] font-bold text-soft-ivory hover:bg-coral-ink"
              >
                Demo Checkout
              </a>
            </div>
          </div>
        </>
      )}
      </div>
    </Modal>
  )
}

/* ---------------------------------------------------------------- Search Dialog */

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { recentSearches, recordSearch, add } = useShop()
  const [query, setQuery] = useState('')
  const results = filterCatalog(products, { search: query })

  const handleSubmit = (e: React.FormEvent) => {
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
      labelledBy="paw-search-title"
      className="w-[min(95vw,44rem)] rounded-3xl border border-line bg-soft-ivory p-0 text-deep-ink"
    >
      <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-line px-5 py-4">
        <Icon.Search size={18} className="text-coral-ink" />
        <label htmlFor="paw-search-input" id="paw-search-title" className="sr-only">
          Search PAW &amp; CO. catalog
        </label>
        <input
          id="paw-search-input"
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search dog food, cat wand, harness, bed..."
          className="min-w-0 flex-1 bg-transparent text-[0.96rem] text-deep-ink outline-none placeholder:text-muted"
        />
        <button
          type="button"
          aria-label="Close search"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-line"
        >
          <Icon.Close size={14} />
        </button>
      </form>

      <div className="max-h-[65dvh] overflow-y-auto p-5">
        {!query.trim() ? (
          <div className="space-y-4">
            <div>
              <p className="eyebrow">Recent Demo Searches</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-line bg-light-surface px-3.5 py-1.5 text-[0.78rem] font-medium hover:border-coral-ink"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-2 border-t border-line pt-4">
              <a
                href={link('/dogs')}
                onClick={onClose}
                className="rounded-xl bg-soft-peach px-4 py-2 text-[0.78rem] font-bold text-deep-ink"
              >
                Browse All Dog Items
              </a>
              <a
                href={link('/cats')}
                onClick={onClose}
                className="rounded-xl bg-lavender/75 px-4 py-2 text-[0.78rem] font-bold text-deep-ink"
              >
                Browse All Cat Items
              </a>
            </div>
          </div>
        ) : results.length === 0 ? (
          <p className="text-[0.88rem] text-muted">No products matched &ldquo;{query}&rdquo;. Try kibble, collar, wand, or bed.</p>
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
                    className="flex min-w-0 items-center gap-3 hover:text-coral-ink"
                  >
                    <span className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-line bg-light-surface">
                      <Picture
                        image={productPhoto(p.slug, p.name)}
                        sizes="64px"
                        className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-bold text-deep-ink">{p.name}</p>
                      <p className="text-[0.73rem] text-muted">
                        {p.petType} · {dv.label}
                      </p>
                    </div>
                  </a>
                  <div className="flex shrink-0 items-center gap-2.5">
                    <span className="text-[0.86rem] font-bold tabular-nums">{money(dv.price)}</span>
                    <button
                      type="button"
                      onClick={() => add(p, dv.label, 1)}
                      className="rounded-xl bg-deep-ink px-3 py-1.5 text-[0.72rem] font-semibold text-soft-ivory hover:bg-coral-ink"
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
    </Modal>
  )
}

/* ---------------------------------------------------------------- Delivery Area Picker */

function AreaDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { areaId, setAreaId } = useShop()
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="paw-area-title"
      className="w-[min(94vw,32rem)] rounded-3xl border border-line bg-soft-ivory p-6 text-deep-ink"
    >
      <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="eyebrow">Dhaka Sample Zones (Manual Choice)</p>
          <h2 id="paw-area-title" className="mt-1 font-display text-[1.45rem] font-bold">
            Select delivery demonstration zone
          </h2>
        </div>
        <button
          type="button"
          aria-label="Close area picker"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-line"
        >
          <Icon.Close size={14} />
        </button>
      </div>

      <p className="mt-3 text-[0.8rem] text-muted">
        Fictional storefront delivery preview across Dhaka neighborhoods. Pick an area manually (no location tracking used):
      </p>

      <div className="mt-4 space-y-2">
        {DELIVERY_AREAS.map((a) => {
          const active = a.id === areaId
          return (
            <button
              key={a.id}
              type="button"
              onClick={() => {
                setAreaId(a.id)
                onClose()
              }}
              className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-colors ${
                active ? 'border-coral-ink bg-soft-peach/50' : 'border-line bg-light-surface/75 hover:border-coral-ink/60'
              }`}
            >
              <div>
                <p className="font-bold text-deep-ink">
                  {a.name} · <span className="text-muted font-medium">{a.city}</span>
                </p>
                <p className="text-[0.73rem] text-muted">{a.windowSummary}</p>
              </div>
              <span className="shrink-0 text-[0.76rem] font-bold text-deep-ink tabular-nums">
                {a.supported ? `${money(a.fee)} / Free ≥ ${money(a.freeThreshold)}` : 'Blocked Demo'}
              </span>
            </button>
          )
        })}
      </div>
    </Modal>
  )
}

/* ---------------------------------------------------------------- Lightbox */

function LightboxDialog({
  title,
  image,
  open,
  onClose,
}: {
  title: string
  image: { src: string; alt: string; caption?: string } | null
  open: boolean
  onClose: () => void
}) {
  if (!image) return null
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="paw-lb-title"
      className="w-[min(95vw,56rem)] rounded-3xl border border-line bg-soft-ivory p-4 text-deep-ink sm:p-5"
    >
      <div className="flex items-center justify-between gap-4 pb-3">
        <h2 id="paw-lb-title" className="font-display text-[1.25rem] font-bold">
          {title}
        </h2>
        <button
          type="button"
          aria-label="Close image preview"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-line"
        >
          <Icon.Close size={14} />
        </button>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-light-surface">
        <img src={image.src} alt={image.alt} className="max-h-[72dvh] w-full object-contain" />
      </div>
      {image.caption && <p className="mt-2.5 text-[0.78rem] text-muted">{image.caption}</p>}
    </Modal>
  )
}
