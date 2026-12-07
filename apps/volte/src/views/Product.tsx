import { useState, type KeyboardEvent } from 'react'
import { DeviceArt, type DeviceView } from '../components/DeviceArt.tsx'
import { Icon } from '../components/Icon.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { categorySlug, finishes, money, products, type Product as ProductType } from '../data/catalog.ts'
import { link } from '../lib/router.ts'
import { DEMO_DELIVERY, useShop } from '../lib/shop.tsx'

const VIEWS: Array<[DeviceView, string]> = [
  ['front', 'Front'],
  ['angle', 'Angle'],
  ['detail', 'Detail'],
]
const TABS = ['Overview', 'Specifications', 'In the box', 'Delivery & returns'] as const

export function Product({ product }: { product: ProductType }) {
  // Remount per product so finish, quantity and tab reset when navigating between products.
  return <ProductInner key={product.id} product={product} />
}

function ProductInner({ product }: { product: ProductType }) {
  const { add, toggleSaved, toggleCompare, saved, compared } = useShop()
  const [color, setColor] = useState(product.colors[0])
  const [qty, setQty] = useState(1)
  const [view, setView] = useState<DeviceView>('front')
  const [tab, setTab] = useState<(typeof TABS)[number]>('Overview')
  const isSaved = saved.includes(product.id)
  const isCompared = compared.includes(product.id)
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  const onTabKey = (event: KeyboardEvent, index: number) => {
    const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!delta) return
    event.preventDefault()
    const next = TABS[(index + delta + TABS.length) % TABS.length]
    setTab(next)
    document.getElementById(`tab-${TABS.indexOf(next)}`)?.focus()
  }

  return (
    <>
      <section className="page shell" aria-labelledby="product-title">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href={link('shop')}>Shop</a>
          <span aria-hidden="true">/</span>
          <a href={link(`category/${categorySlug(product.category)}`)}>{product.category}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>
        <div className="detail-grid">
          <div className="gallery">
            <div className={`gallery-stage tone-${categorySlug(product.category)}`}>
              {product.badge && <span className="badge">{product.badge}</span>}
              <DeviceArt product={product} color={color} view={view} className="gallery-art" />
            </div>
            <div className="gallery-thumbs" role="group" aria-label="Choose a view">
              {VIEWS.map(([id, label]) => (
                <button key={id} type="button" className={`tone-${categorySlug(product.category)}`} aria-pressed={view === id} onClick={() => setView(id)}>
                  <DeviceArt product={product} color={color} view={id} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="detail-copy">
            <p className="kicker">
              {product.family} · {product.subcategory}
            </p>
            <h1 id="product-title" className="display-lg">
              {product.name}
            </h1>
            <p className="detail-lead">{product.short}</p>
            <p className="rating rating-lg">
              <Icon name="star" filled className="icon icon-sm" />
              {product.rating}
              <span className="muted">({product.reviews} illustrative reviews)</span>
            </p>
            <p className="price price-lg">
              {money(product.price)}
              {product.previousPrice && <del>{money(product.previousPrice)}</del>}
            </p>
            <p className="demo-note">Sample price · not a live offer</p>

            <fieldset className="swatches">
              <legend>
                Finish: <strong>{color}</strong>
              </legend>
              <div className="swatch-row">
                {product.colors.map((item) => (
                  <button key={item} type="button" className="swatch" aria-pressed={item === color} onClick={() => setColor(item)}>
                    <span className="swatch-dot" style={{ background: finishes[item] }} aria-hidden="true" />
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="buy-row">
              <div className="stepper" role="group" aria-label="Quantity">
                <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" disabled={qty <= 1}>
                  <Icon name="minus" className="icon icon-sm" />
                </button>
                <output aria-live="polite">{qty}</output>
                <button type="button" onClick={() => setQty(Math.min(9, qty + 1))} aria-label="Increase quantity" disabled={qty >= 9}>
                  <Icon name="plus" className="icon icon-sm" />
                </button>
              </div>
              <button type="button" className="btn btn-blue btn-grow" onClick={() => add(product, color, qty)}>
                <Icon name="bag" className="icon icon-sm" />
                Add to bag · {money(product.price * qty)}
              </button>
            </div>
            <div className="detail-secondary">
              <button type="button" className={`btn btn-outline ${isSaved ? 'is-on' : ''}`} aria-pressed={isSaved} onClick={() => toggleSaved(product.id)}>
                <Icon name="heart" filled={isSaved} className="icon icon-sm" />
                {isSaved ? 'Saved' : 'Save'}
              </button>
              <button type="button" className={`btn btn-outline ${isCompared ? 'is-on' : ''}`} aria-pressed={isCompared} onClick={() => toggleCompare(product.id)}>
                <Icon name="compare" className="icon icon-sm" />
                {isCompared ? 'In comparison' : 'Compare'}
              </button>
            </div>

            <ul className="assurances">
              <li>
                <span className={`status-dot status-${product.availability === 'Ready to explore' ? 'ok' : 'wait'}`} aria-hidden="true" />
                {product.availability} <span className="muted">(sample availability)</span>
              </li>
              <li>
                <Icon name="truck" className="icon icon-sm" /> Illustrative delivery {money(DEMO_DELIVERY)}, shown before checkout
              </li>
              <li>
                <Icon name="shield" className="icon icon-sm" /> No payment, order or shipment is ever created
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="shell tabs" aria-label="Product information">
        <div role="tablist" aria-label="Product information" className="tablist">
          {TABS.map((item, index) => (
            <button
              key={item}
              id={`tab-${index}`}
              type="button"
              role="tab"
              aria-selected={tab === item}
              aria-controls="tab-panel"
              tabIndex={tab === item ? 0 : -1}
              onClick={() => setTab(item)}
              onKeyDown={(event) => onTabKey(event, index)}
            >
              {item}
            </button>
          ))}
        </div>
        <div id="tab-panel" role="tabpanel" aria-labelledby={`tab-${TABS.indexOf(tab)}`} className="tab-panel" tabIndex={0}>
          {tab === 'Overview' && (
            <div className="overview">
              <h2 className="display-sm">Made to be understood.</h2>
              <ul className="highlights">
                {product.highlights.map((h) => (
                  <li key={h}>
                    <Icon name="check" className="icon icon-sm" />
                    {h}
                  </li>
                ))}
              </ul>
              <p className="muted">Connectivity: {product.connectivity}. All specifications are fictional sample content for this concept.</p>
            </div>
          )}
          {tab === 'Specifications' && (
            <dl className="spec-list">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {tab === 'In the box' && (
            <div className="overview">
              <h2 className="display-sm">What’s included</h2>
              <p>A VOLTÉ {product.family} {product.subcategory.toLowerCase()}, a braided USB-C cable, a quick-start card and recyclable concept packaging.</p>
            </div>
          )}
          {tab === 'Delivery & returns' && (
            <div className="overview">
              <h2 className="display-sm">Clear about the demo.</h2>
              <p>This concept does not provide real delivery, returns, warranty cover or customer service. The delivery fee in the bag is illustrative.</p>
            </div>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="section shell" aria-labelledby="related-title">
          <div className="section-head">
            <div className="section-head-main">
              <p className="kicker">More in {product.category}</p>
              <h2 id="related-title" className="display-md">
                You might also consider
              </h2>
            </div>
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
