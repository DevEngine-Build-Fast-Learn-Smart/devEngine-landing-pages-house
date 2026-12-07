import { useEffect, useState } from 'react'
import {
  categories,
  defaultShade,
  fromPrice,
  money,
  productById,
  products,
  shadeOf,
  sizeOf,
  type Product,
} from '../data/catalog.ts'
import { collections } from '../data/content.ts'
import { images } from '../data/images.ts'
import { useLatest } from '../hooks/useLatest.ts'
import { link, navigate } from '../lib/router.ts'
import {
  bagTotals,
  isKnownPromo,
  SHIPPING_FEES,
  useShop,
  type Line,
  type ShippingZone,
} from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'
import { Modal } from './Modal.tsx'
import { Picture } from './Picture.tsx'
import { ProductArt } from './ProductArt.tsx'

export function Dialogs() {
  const { dialog, close, toast } = useShop()
  const quickId = useLatest(dialog?.kind === 'quick' ? dialog.productId : null)
  const quickProduct = quickId ? productById(quickId) : undefined
  const lightboxData = useLatest(dialog?.kind === 'lightbox' ? dialog : null)

  return (
    <>
      <Modal open={dialog?.kind === 'quick'} onClose={close} labelledBy="quick-title" className="dialog-quick">
        {quickProduct && <QuickView key={quickProduct.id} product={quickProduct} />}
      </Modal>

      <Modal open={dialog?.kind === 'bag'} onClose={close} labelledBy="bag-title" className="dialog-drawer">
        <BagDrawer />
      </Modal>

      <Modal open={dialog?.kind === 'search'} onClose={close} labelledBy="search-title" className="dialog-search">
        <SearchOverlay />
      </Modal>

      <Modal open={dialog?.kind === 'lightbox'} onClose={close} labelledBy="lightbox-title" className="dialog-lightbox">
        {lightboxData && (
          <LightboxContent key={`${lightboxData.title}-${lightboxData.index}`} data={lightboxData} />
        )}
      </Modal>

      <div className="toast-host" aria-live="polite" aria-atomic="true">
        {toast && (
          <div key={toast.id} className="toast-pill">
            <Icon name="check" className="icon icon-xs" />
            <span>{toast.text}</span>
          </div>
        )}
      </div>
    </>
  )
}

/* ---------------------------------------------------------------- Quick View */

function QuickView({ product }: { product: Product }) {
  const { add, close, toggleSaved, isSaved } = useShop()
  const [size, setSize] = useState(product.sizes[0].label)
  const [shade, setShade] = useState(defaultShade(product))
  const [qty, setQty] = useState(1)

  const saved = isSaved(product.id)
  const currentShade = shade ? shadeOf(product, shade) : undefined
  const activePrice = sizeOf(product, size).price

  return (
    <div className="quick-modal">
      <button type="button" className="modal-close" onClick={close} aria-label="Close quick view">
        <Icon name="close" className="icon icon-sm" />
      </button>

      <div className={`quick-stage tone-${product.tone}`}>
        <ProductArt product={product} shadeHex={currentShade?.hex} size="detail" />
        <span className="stage-caption">Illustrative studio packaging</span>
      </div>

      <div className="quick-body">
        <p className="eyebrow">
          Quick view · {product.category.replace('-', ' & ')} · {product.type}
        </p>
        <h2 id="quick-title" className="quick-title">
          {product.name}
        </h2>
        <p className="quick-subtitle">{product.subtitle}</p>
        <p className="quick-desc">{product.description}</p>

        <div className="quick-price-row">
          <strong className="price-num quick-price">{money(activePrice)}</strong>
          {product.rating && (
            <span className="quick-rating">
              ★ {product.rating.score.toFixed(1)} ({product.rating.count} sample notes)
            </span>
          )}
        </div>

        {product.sizes.length > 1 && (
          <fieldset className="variant-fieldset">
            <legend>
              Size: <strong>{size}</strong>
            </legend>
            <div className="size-pills">
              {product.sizes.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  aria-pressed={size === s.label}
                  className={`size-pill ${size === s.label ? 'is-active' : ''}`}
                  onClick={() => setSize(s.label)}
                >
                  <span>{s.label}</span>
                  <small>{money(s.price)}</small>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {product.shades && product.shades.length > 0 && (
          <fieldset className="variant-fieldset">
            <legend>
              {product.variantLabel ?? 'Shade'}:{' '}
              <strong>
                {currentShade
                  ? `${currentShade.code} ${currentShade.name}${currentShade.undertone ? ` · ${currentShade.undertone}` : ''}`
                  : 'Choose'}
              </strong>
            </legend>
            <div className="shade-grid-compact">
              {product.shades.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  disabled={!item.available}
                  aria-pressed={shade === item.code}
                  className={`shade-chip ${shade === item.code ? 'is-active' : ''} ${!item.available ? 'is-unavailable' : ''}`}
                  onClick={() => item.available && setShade(item.code)}
                  title={`${item.code} ${item.name}${item.available ? '' : ' (sample unavailable)'}`}
                >
                  <span className="shade-chip-dot" style={{ background: item.hex }} aria-hidden="true" />
                  <span>{item.code}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <div className="quick-actions">
          <div className="qty-stepper" aria-label="Quantity">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
              <Icon name="minus" className="icon icon-xs" />
            </button>
            <output>{qty}</output>
            <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
              <Icon name="plus" className="icon icon-xs" />
            </button>
          </div>

          <button
            type="button"
            className="button button-dark grow"
            onClick={() => {
              add(product, size, shade, qty)
            }}
          >
            Add to bag — {money(activePrice * qty)}
          </button>

          <button
            type="button"
            className={`icon-square ${saved ? 'is-saved' : ''}`}
            onClick={() => toggleSaved(product, size, shade)}
            aria-pressed={saved}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          >
            <Icon name="heart" filled={saved} className="icon icon-sm" />
          </button>
        </div>

        <a
          className="text-link quick-detail-link"
          href={link(`product/${product.slug}`)}
          onClick={close}
        >
          View full product details <Icon name="arrow" className="icon icon-xs" />
        </a>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- Bag Drawer */

function BagLineRow({ line }: { line: Line }) {
  const { setQty, updateVariant, removeLine, close } = useShop()
  const product = productById(line.id)
  if (!product) return null

  const unitPrice = sizeOf(product, line.size).price
  const activeShade = line.shade ? shadeOf(product, line.shade) : undefined

  return (
    <article className="bag-line">
      <a
        href={link(`product/${product.slug}`)}
        className={`bag-line-visual tone-${product.tone}`}
        onClick={close}
        aria-label={product.name}
      >
        <ProductArt product={product} shadeHex={activeShade?.hex} size="thumb" />
      </a>
      <div className="bag-line-info">
        <div className="bag-line-head">
          <div>
            <h3>
              <a href={link(`product/${product.slug}`)} onClick={close}>
                {product.name}
              </a>
            </h3>
            <p className="bag-line-sub">{product.subtitle}</p>
          </div>
          <strong className="price-num">{money(unitPrice * line.qty)}</strong>
        </div>

        <div className="bag-line-variants">
          {product.sizes.length > 1 ? (
            <label className="bag-inline-select">
              <span className="sr-only">Size</span>
              <select
                value={line.size}
                onChange={(e) => updateVariant(line, { size: e.target.value })}
                aria-label={`Change size for ${product.name}`}
              >
                {product.sizes.map((s) => (
                  <option key={s.label} value={s.label}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <span className="bag-variant-pill">{line.size}</span>
          )}

          {product.shades && product.shades.length > 0 && (
            <label className="bag-inline-select">
              <span className="sr-only">{product.variantLabel ?? 'Shade'}</span>
              <select
                value={line.shade}
                onChange={(e) => updateVariant(line, { shade: e.target.value })}
                aria-label={`Change shade for ${product.name}`}
              >
                {product.shades
                  .filter((s) => s.available)
                  .map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.code} {s.name}
                    </option>
                  ))}
              </select>
            </label>
          )}
        </div>

        <div className="bag-line-controls">
          <div className="qty-stepper qty-stepper-sm">
            <button
              type="button"
              onClick={() => setQty(line, line.qty - 1)}
              aria-label={`Decrease quantity of ${product.name}`}
            >
              <Icon name="minus" className="icon icon-xs" />
            </button>
            <output>{line.qty}</output>
            <button
              type="button"
              onClick={() => setQty(line, line.qty + 1)}
              aria-label={`Increase quantity of ${product.name}`}
            >
              <Icon name="plus" className="icon icon-xs" />
            </button>
          </div>
          <button
            type="button"
            className="bag-remove-btn"
            onClick={() => removeLine(line)}
          >
            Remove
          </button>
        </div>
      </div>
    </article>
  )
}

function BagDrawer() {
  const { cart, cartCount, promoCode, shippingZone, applyPromo, clearPromo, setShippingZone, close } = useShop()
  const [codeInput, setCodeInput] = useState('')
  const [promoMsg, setPromoMsg] = useState('')
  const totals = bagTotals(cart, promoCode, shippingZone)

  return (
    <div className="bag-drawer-inner">
      <header className="drawer-head">
        <div>
          <p className="eyebrow">Your Ritual Bag</p>
          <h2 id="bag-title">
            {cartCount} {cartCount === 1 ? 'sample item' : 'sample items'}
          </h2>
        </div>
        <button type="button" className="modal-close" onClick={close} aria-label="Close bag">
          <Icon name="close" className="icon icon-sm" />
        </button>
      </header>

      {cart.length === 0 ? (
        <div className="drawer-empty">
          <p className="eyebrow">Nothing selected yet</p>
          <h3>Your bag is quiet.</h3>
          <p>Explore the fictional GLOSSÉ collection to test shade selection, sizes, and demonstration checkout.</p>
          <div className="drawer-empty-actions">
            <a className="button button-dark" href={link('shop')} onClick={close}>
              Explore the collection
            </a>
            <a className="button button-outline" href={link('beauty-finder')} onClick={close}>
              Try Beauty Finder
            </a>
          </div>
        </div>
      ) : (
        <>
          <div className="drawer-body">
            {cart.map((line) => (
              <BagLineRow key={`${line.id}-${line.size}-${line.shade}`} line={line} />
            ))}
          </div>

          <div className="drawer-foot">
            <form
              className="promo-row"
              onSubmit={(e) => {
                e.preventDefault()
                const res = applyPromo(codeInput)
                setPromoMsg(res.message)
                if (res.ok) setCodeInput('')
              }}
            >
              <label htmlFor="drawer-promo" className="sr-only">
                Sample promotional code
              </label>
              <input
                id="drawer-promo"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="Demo code: GLOSSE10 or RITUAL5"
              />
              <button type="submit" className="button button-outline button-sm">
                Apply
              </button>
            </form>
            {promoMsg && <p className={`promo-feedback ${isKnownPromo(promoCode) ? 'is-ok' : ''}`}>{promoMsg}</p>}
            {promoCode && (
              <div className="applied-promo">
                <span>Applied: {promoCode}</span>
                <button type="button" onClick={() => { clearPromo(); setPromoMsg('') }}>
                  Remove
                </button>
              </div>
            )}

            <div className="shipping-row">
              <span>Demo shipping estimate</span>
              <select
                value={shippingZone}
                onChange={(e) => setShippingZone(e.target.value as ShippingZone)}
                aria-label="Demonstration shipping estimate zone"
              >
                <option value="dhaka">Inside Dhaka ({money(SHIPPING_FEES.dhaka.fee)})</option>
                <option value="outside">Outside Dhaka ({money(SHIPPING_FEES.outside.fee)})</option>
              </select>
            </div>

            <dl className="totals-dl">
              <div>
                <dt>Subtotal</dt>
                <dd>{money(totals.subtotal)}</dd>
              </div>
              {totals.discount > 0 && (
                <div className="is-discount">
                  <dt>Sample code ({promoCode})</dt>
                  <dd>−{money(totals.discount)}</dd>
                </div>
              )}
              <div>
                <dt>Demo shipping</dt>
                <dd>{money(totals.shipping)}</dd>
              </div>
              <div className="is-total">
                <dt>Sample total</dt>
                <dd>{money(totals.total)}</dd>
              </div>
            </dl>

            <div className="drawer-actions">
              <a className="button button-outline" href={link('cart')} onClick={close}>
                Full bag
              </a>
              <a className="button button-dark grow" href={link('checkout')} onClick={close}>
                Demo checkout
              </a>
            </div>
            <p className="demo-footnote">Demonstration bag only — no real payment or order is created.</p>
          </div>
        </>
      )}
    </div>
  )
}

/* ---------------------------------------------------------------- Search Overlay */

function SearchOverlay() {
  const { recentSearches, recordSearch, close } = useShop()
  const [query, setQuery] = useState('')
  const clean = query.trim().toLowerCase()

  const matchingProducts = clean
    ? products.filter((p) => {
        const shades = p.shades?.map((s) => `${s.code} ${s.name} ${s.family}`).join(' ') ?? ''
        const text = `${p.name} ${p.subtitle} ${p.category} ${p.type} ${p.family} ${p.tags.join(' ')} ${shades}`.toLowerCase()
        return text.includes(clean)
      })
    : products.filter((p) => p.featured || p.bestseller)

  const matchingCollections = clean
    ? collections.filter((c) => `${c.name} ${c.phrase} ${c.lead}`.toLowerCase().includes(clean))
    : collections.slice(0, 3)

  const submit = (term: string) => {
    const trimmed = term.trim()
    if (trimmed) recordSearch(trimmed)
    close()
    navigate(trimmed ? `search/${encodeURIComponent(trimmed)}` : 'search')
  }

  return (
    <div className="search-modal">
      <div className="search-modal-head">
        <p className="eyebrow" id="search-title">
          Search GLOSSÉ
        </p>
        <button type="button" className="modal-close" onClick={close} aria-label="Close search">
          <Icon name="close" className="icon icon-sm" />
        </button>
      </div>

      <form
        className="search-bar-form"
        onSubmit={(e) => {
          e.preventDefault()
          submit(query)
        }}
      >
        <Icon name="search" className="icon icon-sm" />
        <label htmlFor="overlay-search-input" className="sr-only">
          Search products, shades, textures, or collections
        </label>
        <input
          id="overlay-search-input"
          type="text"
          inputMode="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.stopPropagation()
              close()
            }
          }}
          placeholder="Search cleanser, rosewood, CLOUD VEIL, cedar, serum..."
        />
        {query && (
          <button type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Clear search text">
            Clear
          </button>
        )}
        <button type="submit" className="button button-dark button-sm">
          Search
        </button>
      </form>

      {recentSearches.length > 0 && !clean && (
        <div className="search-recent">
          <span>Recent:</span>
          {recentSearches.map((term) => (
            <button key={term} type="button" className="chip-btn" onClick={() => setQuery(term)}>
              {term}
            </button>
          ))}
        </div>
      )}

      <div className="search-columns">
        <div>
          <p className="eyebrow">{clean ? `Matching products (${matchingProducts.length})` : 'Popular in the edit'}</p>
          {matchingProducts.length > 0 ? (
            <div className="search-product-list">
              {matchingProducts.slice(0, 6).map((p) => (
                <a
                  key={p.id}
                  href={link(`product/${p.slug}`)}
                  className="search-product-row"
                  onClick={() => {
                    if (clean) recordSearch(query)
                    close()
                  }}
                >
                  <span className={`mega-swatch tone-${p.tone}`} aria-hidden="true" />
                  <span>
                    <strong>{p.name}</strong>
                    <small>
                      {p.subtitle} · {p.category.replace('-', ' & ')}
                    </small>
                  </span>
                  <b className="price-num">{money(fromPrice(p))}</b>
                </a>
              ))}
            </div>
          ) : (
            <p className="muted-copy">No sample products match “{query}”. Try “serum”, “blush”, or “woody”.</p>
          )}
        </div>

        <div className="search-side">
          <p className="eyebrow">Categories &amp; Collections</p>
          <div className="search-tag-cloud">
            {categories.map((c) => (
              <a key={c.slug} href={link(`category/${c.slug}`)} className="chip-btn" onClick={close}>
                {c.name}
              </a>
            ))}
            {matchingCollections.map((col) => (
              <a key={col.slug} href={link(`collections/${col.slug}`)} className="chip-btn" onClick={close}>
                {col.name}
              </a>
            ))}
          </div>
          <a
            href={link(clean ? `search/${encodeURIComponent(query.trim())}` : 'search')}
            className="text-link search-view-all"
            onClick={() => {
              if (clean) recordSearch(query)
              close()
            }}
          >
            Open full search results <Icon name="arrow" className="icon icon-xs" />
          </a>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- Lightbox */

function LightboxContent({
  data,
}: {
  data: { title: string; items: Array<{ src?: string; key?: string; alt: string; caption?: string }>; index: number }
}) {
  const { close } = useShop()
  const [index, setIndex] = useState(data.index)
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % data.items.length)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + data.items.length) % data.items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [data.items.length])

  const current = data.items[index] ?? data.items[0]
  const imgAsset = current?.key && current.key in images ? images[current.key as keyof typeof images] : undefined

  return (
    <div className="lightbox-box">
      <header className="lightbox-head">
        <div>
          <p className="eyebrow" id="lightbox-title">
            {data.title} · {index + 1} / {data.items.length}
          </p>
        </div>
        <div className="lightbox-controls">
          <button
            type="button"
            className="chip-btn"
            aria-pressed={zoomed}
            onClick={() => setZoomed((z) => !z)}
          >
            <Icon name="zoom" className="icon icon-xs" /> {zoomed ? 'Reset zoom' : 'Zoom'}
          </button>
          <button type="button" className="modal-close" onClick={close} aria-label="Close gallery">
            <Icon name="close" className="icon icon-sm" />
          </button>
        </div>
      </header>

      <div className={`lightbox-stage ${zoomed ? 'is-zoomed' : ''}`}>
        {imgAsset && <Picture image={imgAsset} sizes="90vw" priority />}
      </div>

      <footer className="lightbox-foot">
        <button
          type="button"
          className="chip-btn"
          onClick={() => setIndex((i) => (i - 1 + data.items.length) % data.items.length)}
          disabled={data.items.length <= 1}
        >
          ← Previous
        </button>
        <p>{current?.caption || current?.alt}</p>
        <button
          type="button"
          className="chip-btn"
          onClick={() => setIndex((i) => (i + 1) % data.items.length)}
          disabled={data.items.length <= 1}
        >
          Next →
        </button>
      </footer>
    </div>
  )
}
