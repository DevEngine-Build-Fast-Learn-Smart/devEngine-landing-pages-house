import { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductArt } from '../components/ProductArt.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { SectionHead } from '../components/SectionHead.tsx'
import {
  defaultShade,
  money,
  productBySlug,
  products,
  shadeOf,
  sizeOf,
  type Product,
} from '../data/catalog.ts'
import { categoryFaq } from '../data/content.ts'
import { images, type ImageKey } from '../data/images.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

const CAT_IMAGE: Record<Product['category'], ImageKey> = {
  skincare: 'catSkincare',
  makeup: 'catMakeup',
  fragrance: 'catFragrance',
  'body-hair': 'catBodyHair',
  'tools-accessories': 'catTools',
}

export function ProductView({ product }: { product: Product }) {
  const { add, toggleSaved, isSaved, open, recordViewed } = useShop()
  const [size, setSize] = useState(product.sizes[0].label)
  const [shade, setShade] = useState(defaultShade(product))
  const [qty, setQty] = useState(1)
  const [slide, setSlide] = useState(0)
  const [showSticky, setShowSticky] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const purchaseRef = useRef<HTMLDivElement>(null)

  const [prevId, setPrevId] = useState(product.id)
  if (prevId !== product.id) {
    setPrevId(product.id)
    setSize(product.sizes[0].label)
    setShade(defaultShade(product))
    setQty(1)
    setSlide(0)
  }

  useEffect(() => {
    recordViewed(product.id)
  }, [product.id, recordViewed])

  useEffect(() => {
    const el = purchaseRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const obs = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [product.id])

  const saved = isSaved(product.id)
  const activeShade = shade ? shadeOf(product, shade) : undefined
  const activePrice = sizeOf(product, size).price

  const slides = [
    { kind: 'art' as const, label: 'Packaging', caption: `${product.name} — vessel study` },
    { kind: 'closeup' as const, label: 'Close-up', caption: `${product.name} — label & finish detail` },
    { kind: 'photo' as const, key: CAT_IMAGE[product.category], label: 'Editorial', caption: `${product.category.replace('-', ' & ')} collection still life` },
    {
      kind: 'photo' as const,
      key: (product.category === 'makeup' ? 'textureSwatch' : 'textureSerum') as ImageKey,
      label: 'Texture',
      caption: 'Macro cosmetic texture study',
    },
  ]

  const currentSlide = slides[slide] ?? slides[0]
  const relatedProducts = product.related.map((s) => productBySlug(s)).filter(Boolean) as Product[]
  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  const lightboxItems = [
    { key: CAT_IMAGE[product.category], alt: images[CAT_IMAGE[product.category]].alt, caption: `${product.name} — editorial composition` },
    { key: product.category === 'makeup' ? 'textureSwatch' : 'textureSerum', alt: images.textureSerum.alt, caption: `${product.name} — texture study` },
  ]

  return (
    <>
      <section className="shell page product-page">
        <nav className="crumb" aria-label="Breadcrumb">
          <a href={link('')}>Home</a>
          <span aria-hidden="true">/</span>
          <a href={link('shop')}>Shop</a>
          <span aria-hidden="true">/</span>
          <a href={link(`category/${product.category}`)}>{product.category.replace('-', ' & ')}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="product-layout">
          {/* Left: Product Gallery */}
          <div className="product-gallery-col">
            <div
              className={`product-gallery-stage tone-${product.tone}`}
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0].clientX
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return
                const dx = e.changedTouches[0].clientX - touchStartX.current
                touchStartX.current = null
                if (Math.abs(dx) > 40) {
                  setSlide((i) => (dx < 0 ? (i + 1) % slides.length : (i - 1 + slides.length) % slides.length))
                }
              }}
            >
              {currentSlide.kind === 'art' && (
                <ProductArt product={product} shadeHex={activeShade?.hex} size="detail" />
              )}
              {currentSlide.kind === 'closeup' && (
                <ProductArt product={product} shadeHex={activeShade?.hex} size="detail" closeup />
              )}
              {currentSlide.kind === 'photo' && (
                <Picture image={images[currentSlide.key]} sizes="(max-width: 900px) 100vw, 45vw" priority />
              )}

              <div className="gallery-overlay-controls">
                <button
                  type="button"
                  className="gallery-arrow"
                  onClick={() => setSlide((i) => (i - 1 + slides.length) % slides.length)}
                  aria-label="Previous gallery view"
                >
                  ←
                </button>
                <span className="gallery-caption">{currentSlide.caption}</span>
                <div className="gallery-right-btns">
                  <button
                    type="button"
                    className="gallery-arrow"
                    onClick={() => open({ kind: 'lightbox', title: product.name, items: lightboxItems, index: 0 })}
                    aria-label="Open enlarged photo lightbox"
                  >
                    <Icon name="zoom" className="icon icon-xs" />
                  </button>
                  <button
                    type="button"
                    className="gallery-arrow"
                    onClick={() => setSlide((i) => (i + 1) % slides.length)}
                    aria-label="Next gallery view"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>

            <div className="gallery-thumbs" role="tablist" aria-label="Product views">
              {slides.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  role="tab"
                  aria-selected={slide === idx}
                  className={`gallery-thumb ${slide === idx ? 'is-active' : ''} tone-${product.tone}`}
                  onClick={() => setSlide(idx)}
                >
                  {item.kind === 'photo' ? (
                    <Picture image={images[item.key]} sizes="120px" decorative />
                  ) : (
                    <ProductArt
                      product={product}
                      shadeHex={activeShade?.hex}
                      size="thumb"
                      closeup={item.kind === 'closeup'}
                    />
                  )}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info & Purchase */}
          <div className="product-detail-col">
            <p className="eyebrow">
              {product.category.replace('-', ' & ')} · {product.family}
            </p>
            <h1>{product.name}</h1>
            <p className="pdp-subtitle">{product.subtitle}</p>
            <p className="pdp-desc">{product.description}</p>

            <div className="pdp-price-row">
              <strong className="price-num pdp-price">
                <span className="sr-only">Sample price </span>
                {money(activePrice)}
              </strong>
              {product.rating && (
                <span className="pdp-rating" title="Fictional demonstration sample rating">
                  ★ {product.rating.score.toFixed(1)} · {product.rating.count} sample notes
                </span>
              )}
            </div>

            {product.sizes.length > 1 ? (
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
            ) : (
              <p className="single-size-line">
                Size: <strong>{product.sizes[0].label}</strong>
              </p>
            )}

            {product.shades && product.shades.length > 0 && (
              <fieldset className="variant-fieldset">
                <legend>
                  {product.variantLabel ?? 'Shade'}:{' '}
                  <strong>
                    {activeShade
                      ? `${activeShade.code} ${activeShade.name}${activeShade.depth ? ` · ${activeShade.family}` : ''}${activeShade.undertone ? ` · ${activeShade.undertone} undertone` : ''}`
                      : 'Select'}
                  </strong>
                </legend>
                <div className="shade-grid-pdp">
                  {product.shades.map((s) => (
                    <button
                      key={s.code}
                      type="button"
                      disabled={!s.available}
                      aria-pressed={shade === s.code}
                      className={`shade-chip ${shade === s.code ? 'is-active' : ''} ${!s.available ? 'is-unavailable' : ''}`}
                      onClick={() => s.available && setShade(s.code)}
                      title={`${s.code} ${s.name}${s.undertone ? ` (${s.undertone})` : ''}${s.available ? '' : ' — sample unavailable'}`}
                    >
                      <span className="shade-chip-dot" style={{ background: s.hex }} aria-hidden="true" />
                      <span>
                        {s.code} {s.name}
                      </span>
                    </button>
                  ))}
                </div>
                {(product.slug === 'skin-veil' || product.slug === 'soft-sculpt') && (
                  <a href={link('shade-finder')} className="text-link shade-finder-nudge">
                    Not sure? Open the manual Shade Finder <Icon name="arrow" className="icon icon-xs" />
                  </a>
                )}
              </fieldset>
            )}

            <div ref={purchaseRef} className="pdp-purchase-row">
              <div className="qty-stepper" aria-label="Quantity">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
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
                onClick={() => add(product, size, shade, qty)}
              >
                Add to bag — {money(activePrice * qty)}
              </button>

              <button
                type="button"
                className={`button button-outline save-btn-pdp ${saved ? 'is-saved' : ''}`}
                onClick={() => toggleSaved(product, size, shade)}
                aria-pressed={saved}
              >
                <Icon name="heart" filled={saved} className="icon icon-xs" />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            <p className="sample-notice-box">
              Sample price &amp; availability only — GLOSSÉ is a fictional demonstration store. No real purchase or
              shipment is created.
            </p>

            {/* Category-adaptive quick summary */}
            <div className="pdp-overview-block">
              <h2>Overview</h2>
              {product.long.map((para) => (
                <p key={para}>{para}</p>
              ))}
              <ul className="highlight-list">
                {product.highlights.map((item) => (
                  <li key={item}>
                    <Icon name="check" className="icon icon-xs" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Category-adaptive product information sections */}
      <section className="surface-soft section" aria-labelledby="formula-ledger-title">
        <div className="shell">
          <p className="eyebrow" id="formula-ledger-title">
            Product Information · Adapted for {product.type}
          </p>

          <div className="pdp-info-grid">
            {/* Texture / Finish / Coverage or Scent Profile */}
            {product.category === 'fragrance' && product.scent ? (
              <article className="info-card">
                <h3>Scent Profile</h3>
                <p className="info-badge">{product.scent.family}</p>
                <dl className="info-dl">
                  <div>
                    <dt>Top notes</dt>
                    <dd>{product.scent.top}</dd>
                  </div>
                  <div>
                    <dt>Heart notes</dt>
                    <dd>{product.scent.heart}</dd>
                  </div>
                  <div>
                    <dt>Base notes</dt>
                    <dd>{product.scent.base}</dd>
                  </div>
                </dl>
              </article>
            ) : (
              <article className="info-card">
                <h3>{product.category === 'tools-accessories' ? 'Design & Material' : 'Texture & Finish'}</h3>
                <dl className="info-dl">
                  {product.texture && (
                    <div>
                      <dt>Texture</dt>
                      <dd>{product.texture}</dd>
                    </div>
                  )}
                  {product.finish && (
                    <div>
                      <dt>Finish</dt>
                      <dd>{product.finish}</dd>
                    </div>
                  )}
                  {product.coverage && (
                    <div>
                      <dt>Coverage</dt>
                      <dd>{product.coverage}</dd>
                    </div>
                  )}
                  {product.format && (
                    <div>
                      <dt>Format</dt>
                      <dd>{product.format}</dd>
                    </div>
                  )}
                  {product.scent && (
                    <div>
                      <dt>Scent family</dt>
                      <dd>{product.scent.family}</dd>
                    </div>
                  )}
                </dl>
              </article>
            )}

            {/* Illustrative ingredient notes OR contents */}
            {product.ingredients && product.ingredients.length > 0 ? (
              <article className="info-card">
                <h3>Illustrative Ingredient Notes</h3>
                <p className="info-disclaimer">
                  Sample cosmetic descriptions only — not a verified or clinically tested formula.
                </p>
                <ul className="info-notes-list">
                  {product.ingredients.map((ing) => (
                    <li key={ing.name}>
                      <strong>{ing.name}</strong>
                      <span>{ing.note}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ) : (
              <article className="info-card">
                <h3>{product.contents ? 'What’s Included' : 'Specifications'}</h3>
                {product.contents ? (
                  <ul className="info-notes-list">
                    {product.contents.map((item) => (
                      <li key={item}>
                        <strong>{item}</strong>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <dl className="info-dl">
                    {product.specs.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </article>
            )}

            {/* How to use & specs */}
            <article className="info-card">
              <h3>How to Use</h3>
              <ol className="info-howto">
                {(product.howTo ?? ['Use as part of an unhurried daily ritual.']).map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <dl className="info-dl info-dl-compact">
                {product.specs.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </div>
      </section>

      {/* Related products */}
      <section className="shell section">
        <SectionHead eyebrow="Pairs well with" title="Continue the ritual." to="shop" label="Browse catalogue" />
        <div className="product-grid">
          {fallbackRelated.slice(0, 4).map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Category FAQ */}
      <section className="surface-cream section">
        <div className="shell faq-layout">
          <div className="faq-intro">
            <p className="eyebrow">{product.category.replace('-', ' & ')} FAQ</p>
            <h2 className="display-md">Quick answers.</h2>
          </div>
          <div className="faq-list">
            {categoryFaq[product.category].map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Sticky Purchase Bar */}
      {showSticky && (
        <div className="sticky-purchase-bar" role="region" aria-label={`Quick purchase for ${product.name}`}>
          <div className="shell sticky-purchase-inner">
            <div className="sticky-purchase-info">
              <strong>{product.name}</strong>
              <span>
                {size}
                {activeShade ? ` · ${activeShade.code} ${activeShade.name}` : ''} · {money(activePrice * qty)}
              </span>
            </div>
            <button
              type="button"
              className="button button-dark button-sm"
              onClick={() => add(product, size, shade, qty)}
            >
              Add to bag
            </button>
          </div>
        </div>
      )}
    </>
  )
}
