import { useState } from 'react'
import {
  activeDimensions,
  defaultFinish,
  finishOf,
  money,
  productById,
  type Product,
} from '../data/catalog.ts'
import { articles, rooms } from '../data/content.ts'
import { images, type ImageKey } from '../data/images.ts'
import { useLatest } from '../hooks/useLatest.ts'
import { searchCatalog } from '../lib/filters.ts'
import { link, navigate } from '../lib/router.ts'
import {
  bagTotals,
  DELIVERY_TIERS,
  isKnownPromo,
  lineUnitPrice,
  promoNote,
  type Line,
  type ShippingTier,
  useShop,
} from '../lib/shop.tsx'
import { FurnitureArt } from './FurnitureArt.tsx'
import { Icon } from './Icon.tsx'
import { Modal } from './Modal.tsx'
import { Picture } from './Picture.tsx'

export function Dialogs() {
  const {
    dialog,
    close,
    cart,
    saved,
    compared,
    promoCode,
    shippingTier,
    recentSearches,
    toast,
    add,
    setQty,
    updateLineVariant,
    removeLine,
    applyPromo,
    clearPromo,
    setShippingTier,
    isSaved,
    toggleSaved,
    recordSearch,
    clearCompare,
  } = useShop()

  const latestQuick = useLatest(dialog?.kind === 'quick' ? dialog.productId : null)
  const latestLightbox = useLatest(
    dialog?.kind === 'lightbox' ? dialog.items[dialog.index] ?? null : null,
  )

  return (
    <>
      <QuickViewDialog
        open={dialog?.kind === 'quick'}
        productId={latestQuick}
        onClose={close}
        isSaved={isSaved}
        toggleSaved={toggleSaved}
        add={add}
      />

      <SearchDialog
        open={dialog?.kind === 'search'}
        onClose={close}
        recentSearches={recentSearches}
        recordSearch={recordSearch}
      />

      <BagDrawer
        open={dialog?.kind === 'bag'}
        onClose={close}
        cart={cart}
        savedCount={saved.length}
        promoCode={promoCode}
        shippingTier={shippingTier}
        setQty={setQty}
        updateLineVariant={updateLineVariant}
        removeLine={removeLine}
        applyPromo={applyPromo}
        clearPromo={clearPromo}
        setShippingTier={setShippingTier}
      />

      <Modal
        open={dialog?.kind === 'lightbox'}
        onClose={close}
        labelledBy="lightbox-caption"
        className="w-[min(94vw,64rem)] rounded-sm bg-ink p-0 text-ivory"
      >
        {latestLightbox && (
          <div className="relative p-4 md:p-6">
            <button
              type="button"
              onClick={close}
              aria-label="Close expanded view"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ivory text-ink"
            >
              <Icon.Close size={18} />
            </button>
            <div className="overflow-hidden rounded-sm">
              <Picture
                image={images[latestLightbox.key as ImageKey] ?? images.heroLiving}
                sizes="(max-width: 768px) 94vw, 960px"
                className="block w-full"
              />
            </div>
            <p id="lightbox-caption" className="mt-3 text-[0.84rem] text-ivory/80">
              {latestLightbox.caption ?? latestLightbox.alt}
            </p>
          </div>
        )}
      </Modal>

      {/* Bottom Floating Compare Bar (up to 3 items) */}
      {compared.length > 0 && (
        <div
          role="region"
          aria-label="Furniture comparison tray"
          className="panel-enter fixed bottom-4 left-1/2 z-30 flex w-[min(94vw,44rem)] -translate-x-1/2 items-center justify-between gap-3 rounded-sm border border-ink/25 bg-ink px-4 py-3 text-ivory shadow-xl"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 rounded-full bg-forest px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em]">
              {compared.length}/3 Compare
            </span>
            <p className="truncate text-[0.82rem] text-ivory/85">
              {compared
                .map((id) => productById(id)?.name)
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={clearCompare}
              className="px-2 py-1 text-[0.74rem] text-ivory/75 underline underline-offset-4 hover:text-ivory"
            >
              Clear
            </button>
            <a
              href={link('/compare')}
              className="bg-ivory px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-sand"
            >
              Compare Pieces
            </a>
          </div>
        </div>
      )}

      {/* Live Toast */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="panel-enter fixed bottom-5 right-5 z-50 max-w-xs rounded-sm border border-line bg-ink px-4 py-3 text-[0.82rem] text-ivory shadow-xl"
        >
          {toast.text}
        </div>
      )}
    </>
  )
}

function QuickViewDialog({
  open,
  productId,
  onClose,
  isSaved,
  toggleSaved,
  add,
}: {
  open: boolean
  productId: string | null
  onClose: () => void
  isSaved: (id: string) => boolean
  toggleSaved: (product: Product, config?: string, finish?: string) => void
  add: (product: Product, config?: string, finish?: string, qty?: number) => void
}) {
  const product = productId ? productById(productId) : undefined
  const [prevId, setPrevId] = useState<string | null>(productId)
  const [finishCode, setFinishCode] = useState(() => (product ? defaultFinish(product) : ''))
  const [configLabel, setConfigLabel] = useState(() => product?.configs[0]?.label ?? 'Standard')

  if (prevId !== productId && product) {
    setPrevId(productId)
    setFinishCode(defaultFinish(product))
    setConfigLabel(product.configs[0]?.label ?? 'Standard')
  }

  if (!product) {
    return (
      <Modal open={open} onClose={onClose} labelledBy="qv-title">
        <div id="qv-title" className="p-6" />
      </Modal>
    )
  }

  const finish = finishOf(product, finishCode)
  const config = product.configs.find((c) => c.label === configLabel) ?? product.configs[0]
  const dims = activeDimensions(product, config?.label)
  const saved = isSaved(product.id)

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="qv-title"
      className="w-[min(95vw,56rem)] rounded-sm border border-line bg-ivory p-0 text-ink"
    >
      <div className="grid md:grid-cols-[1.05fr_1fr]">
        <div className="relative flex aspect-[4/3] items-center justify-center bg-limestone p-6 md:aspect-auto">
          <FurnitureArt
            shape={product.shape}
            primaryHex={finish.hex}
            accentHex={finish.accentHex}
            title={`${product.name} in ${finish.name}`}
          />
          <span className="absolute bottom-3 left-3 rounded-sm border border-line bg-ivory/90 px-2.5 py-1 font-mono text-[0.72rem] text-ink">
            {dims.width} × {dims.depth} × {dims.height} cm
          </span>
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{product.subcategory}</p>
                <h2 id="qv-title" className="mt-1 font-display text-[1.75rem] font-medium leading-tight">
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick view"
                className="flex h-8 w-8 items-center justify-center rounded-sm border border-line text-ink hover:border-ink"
              >
                <Icon.Close size={16} />
              </button>
            </div>

            <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{product.description}</p>
            <p className="mt-3 text-[1.1rem] font-semibold text-ink">{money(config?.price ?? product.price)}</p>

            <div className="mt-4">
              <p className="text-[0.74rem] font-medium uppercase tracking-[0.1em] text-muted">
                Finish: <span className="text-ink">{finish.name}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.finishes.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    aria-label={opt.name}
                    aria-pressed={opt.code === finish.code}
                    onClick={() => setFinishCode(opt.code)}
                    className={`h-7 w-7 rounded-full border ${
                      opt.code === finish.code ? 'ring-2 ring-ink ring-offset-2 ring-offset-ivory' : 'border-ink/25'
                    }`}
                    style={{ backgroundColor: opt.hex }}
                  />
                ))}
              </div>
            </div>

            {product.configs.length > 1 && (
              <div className="mt-4">
                <p className="text-[0.74rem] font-medium uppercase tracking-[0.1em] text-muted">Configuration</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.configs.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      onClick={() => setConfigLabel(c.label)}
                      className={`rounded-sm border px-3 py-1.5 text-[0.78rem] transition-colors ${
                        c.label === (config?.label ?? 'Standard')
                          ? 'border-ink bg-ink text-ivory'
                          : 'border-line bg-surface text-ink hover:border-ink'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-2.5 pt-4 border-t border-line">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  add(product, config?.label ?? 'Standard', finish.code)
                  onClose()
                }}
                className="flex-1 bg-ink px-4 py-3 text-[0.76rem] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest"
              >
                Add to Bag
              </button>
              <button
                type="button"
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                onClick={() => toggleSaved(product, config?.label, finish.code)}
                className="flex w-12 items-center justify-center border border-line bg-surface text-ink hover:border-ink"
              >
                <Icon.Heart size={18} filled={saved} className={saved ? 'text-terracotta' : ''} />
              </button>
            </div>
            <a
              href={link(`/product/${product.slug}`)}
              onClick={onClose}
              className="text-center text-[0.78rem] font-medium uppercase tracking-[0.12em] text-forest underline underline-offset-4"
            >
              Inspect Dimensions &amp; Room Fit Checker
            </a>
          </div>
        </div>
      </div>
    </Modal>
  )
}

function SearchDialog({
  open,
  onClose,
  recentSearches,
  recordSearch,
}: {
  open: boolean
  onClose: () => void
  recentSearches: string[]
  recordSearch: (q: string) => void
}) {
  const [query, setQuery] = useState('')
  const qLower = query.trim().toLowerCase()
  const matchedProducts = qLower ? searchCatalog(query) : []
  const matchedRooms = qLower
    ? rooms.filter((r) => `${r.name} ${r.phrase} ${r.description}`.toLowerCase().includes(qLower))
    : []
  const matchedArticles = qLower
    ? articles.filter((a) => `${a.title} ${a.category} ${a.dek}`.toLowerCase().includes(qLower))
    : []

  const handleSearchPage = (e: React.FormEvent) => {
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
      labelledBy="search-overlay-title"
      className="mt-8 w-[min(94vw,48rem)] rounded-sm border border-line bg-ivory p-0 text-ink"
    >
      <div className="p-5 md:p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 id="search-overlay-title" className="eyebrow">
            Search Architecture &amp; Catalog
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-line hover:border-ink"
          >
            <Icon.Close size={16} />
          </button>
        </div>

        <form onSubmit={handleSearchPage} className="mt-3 flex gap-2">
          <input
            type="text"
            inputMode="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sofas, oak dining, travertine, 220 cm, quiet luxury..."
            className="min-w-0 flex-1 rounded-sm border border-line bg-surface px-4 py-3 text-[0.94rem] text-ink focus:border-forest focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 bg-ink px-5 py-3 text-[0.76rem] font-medium uppercase tracking-[0.12em] text-ivory hover:bg-forest"
          >
            Search
          </button>
        </form>

        {!query.trim() ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.1em] text-muted">Suggested Queries</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {['Bouclé Sofa', 'Oak Dining Table', 'Travertine', 'Pendant Light', 'Modular Shelving'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-line bg-surface px-3 py-1 text-[0.78rem] text-ink hover:border-ink"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
            {recentSearches.length > 0 && (
              <div>
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.1em] text-muted">Recent Searches</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {recentSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="rounded-full border border-line bg-limestone px-3 py-1 text-[0.78rem] text-ink"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 max-h-[55vh] space-y-5 overflow-y-auto pr-1">
            {matchedProducts.length > 0 ? (
              <div>
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.1em] text-muted">
                  Pieces ({matchedProducts.length})
                </p>
                <ul className="mt-2 divide-y divide-line">
                  {matchedProducts.slice(0, 6).map((p) => {
                    const fin = finishOf(p, defaultFinish(p))
                    return (
                      <li key={p.id}>
                        <a
                          href={link(`/product/${p.slug}`)}
                          onClick={() => {
                            recordSearch(query.trim())
                            onClose()
                          }}
                          className="flex items-center justify-between gap-4 py-2.5 hover:text-forest"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className="h-8 w-8 shrink-0 rounded-sm border border-line bg-limestone p-1"
                              aria-hidden="true"
                            >
                              <FurnitureArt shape={p.shape} primaryHex={fin.hex} accentHex={fin.accentHex} />
                            </span>
                            <div>
                              <p className="font-medium text-ink">{p.name}</p>
                              <p className="text-[0.76rem] text-muted">
                                {p.subcategory} • {p.dimensions.width}×{p.dimensions.depth} cm
                              </p>
                            </div>
                          </div>
                          <span className="text-[0.86rem] font-semibold text-ink">{money(p.price)}</span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ) : (
              <p className="text-[0.88rem] text-muted">No pieces matched &ldquo;{query}&rdquo;.</p>
            )}

            {(matchedRooms.length > 0 || matchedArticles.length > 0) && (
              <div className="grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
                {matchedRooms.length > 0 && (
                  <div>
                    <p className="text-[0.72rem] font-medium uppercase tracking-[0.1em] text-muted">Rooms</p>
                    <ul className="mt-2 space-y-1.5 text-[0.84rem]">
                      {matchedRooms.map((r) => (
                        <li key={r.slug}>
                          <a href={link(`/rooms/${r.slug}`)} onClick={onClose} className="text-forest hover:underline">
                            {r.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {matchedArticles.length > 0 && (
                  <div>
                    <p className="text-[0.72rem] font-medium uppercase tracking-[0.1em] text-muted">Journal</p>
                    <ul className="mt-2 space-y-1.5 text-[0.84rem]">
                      {matchedArticles.map((a) => (
                        <li key={a.slug}>
                          <a href={link(`/journal/${a.slug}`)} onClick={onClose} className="text-forest hover:underline">
                            {a.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  )
}

function BagDrawer({
  open,
  onClose,
  cart,
  savedCount,
  promoCode,
  shippingTier,
  setQty,
  updateLineVariant,
  removeLine,
  applyPromo,
  clearPromo,
  setShippingTier,
}: {
  open: boolean
  onClose: () => void
  cart: Line[]
  savedCount: number
  promoCode: string
  shippingTier: ShippingTier
  setQty: (target: Line, qty: number) => void
  updateLineVariant: (target: Line, next: { config?: string; finish?: string }) => void
  removeLine: (target: Line) => void
  applyPromo: (raw: string) => { ok: boolean; message: string }
  clearPromo: () => void
  setShippingTier: (tier: ShippingTier) => void
}) {
  const [promoInput, setPromoInput] = useState(promoCode)
  const totals = bagTotals(cart, promoCode, shippingTier)

  const submitPromo = (e: React.FormEvent) => {
    e.preventDefault()
    applyPromo(promoInput)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="bag-drawer-title"
      className="dialog-drawer ml-auto mr-0 my-0 h-dvh max-h-dvh w-[min(100vw,28rem)] rounded-none border-l border-line bg-ivory p-0 text-ink"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <h2 id="bag-drawer-title" className="font-display text-[1.45rem] font-medium">
              Shopping Bag ({cart.reduce((s, l) => s + l.qty, 0)})
            </h2>
            <p className="text-[0.74rem] text-muted">{savedCount} saved in wishlist</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-line hover:border-ink"
          >
            <Icon.Close size={16} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <p className="font-display text-[1.4rem] text-ink">Your bag is currently empty.</p>
            <p className="mt-2 text-[0.86rem] text-muted">
              Explore pieces by room or build a proportional floor layout first.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                href={link('/shop')}
                onClick={onClose}
                className="bg-ink px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ivory"
              >
                Explore Catalog
              </a>
              <a
                href={link('/room-planner')}
                onClick={onClose}
                className="border border-line px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ink"
              >
                Room Planner
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {cart.map((line) => {
                const product = productById(line.id)
                if (!product) return null
                const finish = finishOf(product, line.finish)
                const unitPrice = lineUnitPrice(product, line.config)
                return (
                  <div key={`${line.id}:${line.finish}:${line.config}`} className="py-4">
                    <div className="flex gap-3.5">
                      <div className="h-20 w-24 shrink-0 rounded-sm border border-line bg-limestone p-1.5">
                        <FurnitureArt shape={product.shape} primaryHex={finish.hex} accentHex={finish.accentHex} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <a
                            href={link(`/product/${product.slug}`)}
                            onClick={onClose}
                            className="font-display text-[1.12rem] font-medium text-ink hover:text-forest"
                          >
                            {product.name}
                          </a>
                          <span className="text-[0.86rem] font-semibold text-ink">{money(unitPrice * line.qty)}</span>
                        </div>

                        <div className="mt-1.5 flex flex-wrap gap-2">
                          <select
                            aria-label={`Finish for ${product.name}`}
                            value={line.finish}
                            onChange={(e) => updateLineVariant(line, { finish: e.target.value })}
                            className="rounded-sm border border-line bg-surface px-2 py-1 text-[0.73rem] text-ink"
                          >
                            {product.finishes.map((f) => (
                              <option key={f.code} value={f.code}>
                                {f.name}
                              </option>
                            ))}
                          </select>
                          {product.configs.length > 1 && (
                            <select
                              aria-label={`Configuration for ${product.name}`}
                              value={line.config}
                              onChange={(e) => updateLineVariant(line, { config: e.target.value })}
                              className="rounded-sm border border-line bg-surface px-2 py-1 text-[0.73rem] text-ink"
                            >
                              {product.configs.map((c) => (
                                <option key={c.label} value={c.label}>
                                  {c.label}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center border border-line bg-surface">
                            <button
                              type="button"
                              aria-label={`Decrease quantity for ${product.name}`}
                              onClick={() => setQty(line, line.qty - 1)}
                              className="flex h-7 w-7 items-center justify-center text-ink hover:bg-limestone"
                            >
                              <Icon.Minus size={12} />
                            </button>
                            <span className="w-7 text-center font-mono text-[0.78rem]">{line.qty}</span>
                            <button
                              type="button"
                              aria-label={`Increase quantity for ${product.name}`}
                              onClick={() => setQty(line, line.qty + 1)}
                              className="flex h-7 w-7 items-center justify-center text-ink hover:bg-limestone"
                            >
                              <Icon.Plus size={12} />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeLine(line)}
                            className="text-[0.74rem] text-muted underline underline-offset-4 hover:text-ink"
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

            <div className="border-t border-line bg-surface p-5 space-y-4">
              <div className="space-y-1.5">
                <span className="block text-[0.72rem] font-medium uppercase tracking-[0.1em] text-muted">
                  Sample Delivery Tier
                </span>
                <select
                  aria-label="Sample delivery tier"
                  value={shippingTier}
                  onChange={(e) => setShippingTier(e.target.value as ShippingTier)}
                  className="w-full rounded-sm border border-line bg-ivory px-3 py-2 text-[0.8rem] text-ink"
                >
                  {(Object.entries(DELIVERY_TIERS) as Array<[ShippingTier, typeof DELIVERY_TIERS.dhaka]>).map(
                    ([key, tier]) => (
                      <option key={key} value={key}>
                        {tier.label} — {money(tier.fee)}
                      </option>
                    ),
                  )}
                </select>
              </div>

              <form onSubmit={submitPromo} className="flex gap-2">
                <input
                  type="text"
                  aria-label="Promo code"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (FORME10)"
                  className="min-w-0 flex-1 rounded-sm border border-line bg-ivory px-3 py-2 text-[0.8rem] uppercase text-ink"
                />
                {promoCode ? (
                  <button
                    type="button"
                    onClick={() => {
                      clearPromo()
                      setPromoInput('')
                    }}
                    className="border border-line px-3 py-2 text-[0.72rem] uppercase tracking-[0.1em]"
                  >
                    Remove
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="border border-ink bg-ink px-3.5 py-2 text-[0.72rem] font-medium uppercase tracking-[0.1em] text-ivory"
                  >
                    Apply
                  </button>
                )}
              </form>
              {promoCode && isKnownPromo(promoCode) && (
                <p className="text-[0.76rem] font-medium text-forest">{promoNote(promoCode)}</p>
              )}

              <dl className="space-y-1.5 border-t border-line pt-3 text-[0.84rem]">
                <div className="flex justify-between text-muted">
                  <dt>Subtotal</dt>
                  <dd className="font-mono text-ink">{money(totals.subtotal)}</dd>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-forest">
                    <dt>Discount</dt>
                    <dd className="font-mono">-{money(totals.discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-muted">
                  <dt>Delivery Estimate</dt>
                  <dd className="font-mono text-ink">{totals.shipping === 0 ? 'Complimentary' : money(totals.shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-line pt-2 text-[0.95rem] font-semibold text-ink">
                  <dt>Simulated Total</dt>
                  <dd className="font-mono">{money(totals.total)}</dd>
                </div>
              </dl>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={link('/cart')}
                  onClick={onClose}
                  className="border border-line bg-ivory py-2.5 text-center text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ink hover:border-ink"
                >
                  View Bag
                </a>
                <a
                  href={link('/checkout')}
                  onClick={onClose}
                  className="bg-ink py-2.5 text-center text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ivory hover:bg-forest"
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
