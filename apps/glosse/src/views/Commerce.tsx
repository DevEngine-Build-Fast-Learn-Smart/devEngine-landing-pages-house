import { useRef, useState, type FormEvent } from 'react'
import { Icon } from '../components/Icon.tsx'
import { ProductArt } from '../components/ProductArt.tsx'
import { money, productById, shadeOf, sizeOf } from '../data/catalog.ts'
import { link, navigate } from '../lib/router.ts'
import {
  bagTotals,
  createDemoOrderId,
  isKnownPromo,
  SHIPPING_FEES,
  useShop,
  type ShippingZone,
} from '../lib/shop.tsx'

/* ================================================================ WISHLIST */

export function WishlistView() {
  const { saved, toggleSaved, clearSaved, add } = useShop()

  const items = saved
    .map((entry) => ({ entry, product: productById(entry.id) }))
    .filter((item): item is { entry: (typeof saved)[number]; product: NonNullable<typeof item.product> } =>
      Boolean(item.product),
    )

  return (
    <section className="shell page">
      <nav className="crumb" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Wishlist</span>
      </nav>

      <header className="wishlist-head">
        <div>
          <p className="eyebrow">Saved Pieces ({items.length})</p>
          <h1>Your quiet <em>edit.</em></h1>
          <p className="page-lead">
            Saved items keep your chosen shade or size in this browser only so you can move them straight to your bag.
          </p>
        </div>
        {items.length > 0 && (
          <button type="button" className="button button-outline button-sm" onClick={clearSaved}>
            Clear wishlist
          </button>
        )}
      </header>

      {items.length === 0 ? (
        <div className="empty-state">
          <p className="eyebrow">Empty Wishlist</p>
          <h2>Nothing saved yet.</h2>
          <p>Tap the heart on any piece across the collection to save your favourite shade or size here.</p>
          <a className="button button-dark" href={link('shop')}>
            Explore the collection
          </a>
        </div>
      ) : (
        <div className="wishlist-grid">
          {items.map(({ entry, product }) => {
            const activeShade = entry.shade ? shadeOf(product, entry.shade) : undefined
            const price = sizeOf(product, entry.size).price
            return (
              <article key={`${entry.id}-${entry.size}-${entry.shade}`} className="wishlist-card">
                <a href={link(`product/${product.slug}`)} className={`wishlist-stage tone-${product.tone}`}>
                  <ProductArt product={product} shadeHex={activeShade?.hex} size="card" />
                </a>
                <div className="wishlist-copy">
                  <p className="eyebrow">
                    {product.category.replace('-', ' & ')} · {product.type}
                  </p>
                  <h2>
                    <a href={link(`product/${product.slug}`)}>{product.name}</a>
                  </h2>
                  <p className="muted-p">{product.subtitle}</p>
                  <p className="wishlist-variant">
                    {entry.size}
                    {activeShade ? ` · ${activeShade.code} ${activeShade.name}` : ''}
                  </p>
                  <strong className="price-num">{money(price)}</strong>
                  <div className="wishlist-actions">
                    <button
                      type="button"
                      className="button button-dark button-sm grow"
                      onClick={() => add(product, entry.size, entry.shade)}
                    >
                      Move to bag
                    </button>
                    <button
                      type="button"
                      className="button button-outline button-sm"
                      onClick={() => toggleSaved(product, entry.size, entry.shade)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}

/* ================================================================ FULL CART PAGE */

export function CartView() {
  const {
    cart,
    cartCount,
    promoCode,
    shippingZone,
    setQty,
    updateVariant,
    removeLine,
    clearCart,
    applyPromo,
    clearPromo,
    setShippingZone,
  } = useShop()

  const [codeInput, setCodeInput] = useState('')
  const [promoFeedback, setPromoFeedback] = useState('')

  const lines = cart
    .map((line) => ({ line, product: productById(line.id) }))
    .filter((entry): entry is { line: (typeof cart)[number]; product: NonNullable<typeof entry.product> } =>
      Boolean(entry.product),
    )

  const totals = bagTotals(cart, promoCode, shippingZone)

  return (
    <section className="shell page">
      <nav className="crumb" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Shopping Bag</span>
      </nav>

      <header className="wishlist-head">
        <div>
          <p className="eyebrow">Your Ritual Bag ({cartCount})</p>
          <h1>Sample shopping <em>bag.</em></h1>
        </div>
        {lines.length > 0 && (
          <button type="button" className="button button-outline button-sm" onClick={clearCart}>
            Clear bag
          </button>
        )}
      </header>

      {lines.length === 0 ? (
        <div className="empty-state">
          <p className="eyebrow">Empty Bag</p>
          <h2>Your bag is quiet.</h2>
          <p>Add sample skincare, makeup, fragrance or curated bundles to preview totals and simulated checkout.</p>
          <div className="drawer-empty-actions">
            <a className="button button-dark" href={link('shop')}>
              Shop all products
            </a>
            <a className="button button-outline" href={link('rituals')}>
              Build a curated set
            </a>
          </div>
        </div>
      ) : (
        <div className="cart-page-grid">
          <div className="cart-lines-col">
            {lines.map(({ line, product }) => {
              const activeShade = line.shade ? shadeOf(product, line.shade) : undefined
              const unitPrice = sizeOf(product, line.size).price
              return (
                <article key={`${line.id}-${line.size}-${line.shade}`} className="cart-row-card">
                  <a href={link(`product/${product.slug}`)} className={`cart-row-visual tone-${product.tone}`}>
                    <ProductArt product={product} shadeHex={activeShade?.hex} size="thumb" />
                  </a>

                  <div className="cart-row-body">
                    <div className="cart-row-top">
                      <div>
                        <p className="eyebrow">
                          {product.category.replace('-', ' & ')} · {product.type}
                        </p>
                        <h2>
                          <a href={link(`product/${product.slug}`)}>{product.name}</a>
                        </h2>
                        <p className="muted-p">{product.subtitle}</p>
                      </div>
                      <strong className="price-num cart-row-total">{money(unitPrice * line.qty)}</strong>
                    </div>

                    <div className="cart-row-controls">
                      {product.sizes.length > 1 ? (
                        <label className="cart-variant-field">
                          <span>Size</span>
                          <select
                            value={line.size}
                            onChange={(e) => updateVariant(line, { size: e.target.value })}
                          >
                            {product.sizes.map((s) => (
                              <option key={s.label} value={s.label}>
                                {s.label} ({money(s.price)})
                              </option>
                            ))}
                          </select>
                        </label>
                      ) : (
                        <span className="bag-variant-pill">Size: {line.size}</span>
                      )}

                      {product.shades && product.shades.length > 0 && (
                        <label className="cart-variant-field">
                          <span>{product.variantLabel ?? 'Shade'}</span>
                          <select
                            value={line.shade}
                            onChange={(e) => updateVariant(line, { shade: e.target.value })}
                          >
                            {product.shades
                              .filter((s) => s.available)
                              .map((s) => (
                                <option key={s.code} value={s.code}>
                                  {s.code} — {s.name}
                                </option>
                              ))}
                          </select>
                        </label>
                      )}

                      <div className="qty-stepper qty-stepper-sm">
                        <button
                          type="button"
                          onClick={() => setQty(line, line.qty - 1)}
                          aria-label={`Decrease quantity for ${product.name}`}
                        >
                          <Icon name="minus" className="icon icon-xs" />
                        </button>
                        <output>{line.qty}</output>
                        <button
                          type="button"
                          onClick={() => setQty(line, line.qty + 1)}
                          aria-label={`Increase quantity for ${product.name}`}
                        >
                          <Icon name="plus" className="icon icon-xs" />
                        </button>
                      </div>

                      <button type="button" className="bag-remove-btn" onClick={() => removeLine(line)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <aside className="cart-summary-card">
            <p className="eyebrow">Sample Order Summary</p>
            <h2>Totals &amp; Demo Codes</h2>

            <form
              className="promo-row"
              onSubmit={(e) => {
                e.preventDefault()
                const res = applyPromo(codeInput)
                setPromoFeedback(res.message)
                if (res.ok) setCodeInput('')
              }}
            >
              <label htmlFor="cart-promo" className="sr-only">
                Sample promo code
              </label>
              <input
                id="cart-promo"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="Try GLOSSE10 or RITUAL5"
              />
              <button type="submit" className="button button-outline button-sm">
                Apply
              </button>
            </form>

            {promoFeedback && (
              <p className={`promo-feedback ${isKnownPromo(promoCode) ? 'is-ok' : ''}`}>{promoFeedback}</p>
            )}
            {promoCode && (
              <div className="applied-promo">
                <span>Applied: {promoCode}</span>
                <button
                  type="button"
                  onClick={() => {
                    clearPromo()
                    setPromoFeedback('')
                  }}
                >
                  Remove code
                </button>
              </div>
            )}

            <div className="shipping-box">
              <label htmlFor="cart-shipping-zone">Demonstration shipping estimate</label>
              <select
                id="cart-shipping-zone"
                value={shippingZone}
                onChange={(e) => setShippingZone(e.target.value as ShippingZone)}
              >
                <option value="dhaka">Inside Dhaka — {money(SHIPPING_FEES.dhaka.fee)}</option>
                <option value="outside">Outside Dhaka — {money(SHIPPING_FEES.outside.fee)}</option>
              </select>
            </div>

            <dl className="totals-dl">
              <div>
                <dt>Subtotal</dt>
                <dd>{money(totals.subtotal)}</dd>
              </div>
              {totals.discount > 0 && (
                <div className="is-discount">
                  <dt>Sample discount ({promoCode})</dt>
                  <dd>−{money(totals.discount)}</dd>
                </div>
              )}
              <div>
                <dt>Demo shipping estimate</dt>
                <dd>{money(totals.shipping)}</dd>
              </div>
              <div className="is-total">
                <dt>Sample total</dt>
                <dd>{money(totals.total)}</dd>
              </div>
            </dl>

            <a href={link('checkout')} className="button button-dark full-width">
              Continue to demo checkout
            </a>
            <p className="demo-footnote">
              GLOSSE10 and RITUAL5 are demonstration codes, not real commercial promotions.
            </p>
          </aside>
        </div>
      )}
    </section>
  )
}

/* ================================================================ CHECKOUT */

type CheckoutFields = {
  name: string
  email: string
  phone: string
  address: string
  city: string
  postal: string
  country: string
}

export function CheckoutView() {
  const { cart, promoCode, shippingZone, setShippingZone, placeDemoOrder } = useShop()
  const [fields, setFields] = useState<CheckoutFields>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Dhaka',
    postal: '',
    country: 'Bangladesh',
  })
  const [paymentMethod, setPaymentMethod] = useState('demo-card')
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFields, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const errorBoxRef = useRef<HTMLDivElement>(null)

  const lines = cart
    .map((line) => ({ line, product: productById(line.id) }))
    .filter((entry): entry is { line: (typeof cart)[number]; product: NonNullable<typeof entry.product> } =>
      Boolean(entry.product),
    )

  const totals = bagTotals(cart, promoCode, shippingZone)

  const validate = (): Partial<Record<keyof CheckoutFields, string>> => {
    const next: Partial<Record<keyof CheckoutFields, string>> = {}
    if (!fields.name.trim()) next.name = 'Please enter a demonstration name.'
    if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = 'Please enter a valid email format (for example, name@example.com).'
    }
    if (!fields.phone.trim() || fields.phone.trim().length < 6) {
      next.phone = 'Please enter a sample phone number.'
    }
    if (!fields.address.trim()) next.address = 'Please enter a sample street address.'
    if (!fields.city.trim()) next.city = 'Please enter a city.'
    if (!fields.postal.trim()) next.postal = 'Please enter a postal code.'
    if (!fields.country.trim()) next.country = 'Please enter a country.'
    return next
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (submitting || lines.length === 0) return

    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) {
      window.setTimeout(() => errorBoxRef.current?.focus(), 0)
      return
    }

    setSubmitting(true)
    const paymentLabels: Record<string, string> = {
      'demo-card': 'Demonstration card option (no card fields collected)',
      'demo-cod': 'Demonstration cash on delivery',
      'demo-wallet': 'Demonstration mobile wallet preview',
    }

    window.setTimeout(() => {
      placeDemoOrder({
        id: createDemoOrderId(),
        createdAt: new Date().toISOString(),
        customer: { ...fields },
        shippingZone,
        paymentMethod: paymentLabels[paymentMethod] ?? paymentLabels['demo-card'],
        items: lines.map(({ line, product }) => ({
          id: product.id,
          name: product.name,
          size: line.size,
          shade: line.shade,
          qty: line.qty,
          unitPrice: sizeOf(product, line.size).price,
        })),
        promoCode,
        subtotal: totals.subtotal,
        discount: totals.discount,
        shipping: totals.shipping,
        total: totals.total,
      })
      setSubmitting(false)
      navigate('order-confirmation')
    }, 350)
  }

  if (lines.length === 0) {
    return (
      <section className="shell page">
        <div className="empty-state">
          <p className="eyebrow">Demo Checkout</p>
          <h1>Your bag is empty.</h1>
          <p>Add one or more sample products before previewing the demonstration checkout.</p>
          <a href={link('shop')} className="button button-dark">
            Explore the collection
          </a>
        </div>
      </section>
    )
  }

  const errorEntries = Object.entries(errors) as Array<[keyof CheckoutFields, string]>

  return (
    <section className="shell page checkout-page">
      <nav className="crumb" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        <a href={link('cart')}>Bag</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Demo Checkout</span>
      </nav>

      <header className="finder-page-head">
        <p className="eyebrow">Simulated Checkout · Demonstration Only</p>
        <h1>Almost yours, only for <em>preview.</em></h1>
        <p className="page-lead">
          No real payment gateway is connected and no real order or shipment will be created. Do not enter sensitive
          card or personal credentials.
        </p>
      </header>

      <div className="checkout-grid">
        <form onSubmit={handleSubmit} noValidate className="checkout-form">
          {errorEntries.length > 0 && (
            <div ref={errorBoxRef} tabIndex={-1} role="alert" className="checkout-error-summary">
              <strong>Please check {errorEntries.length} highlighted field(s):</strong>
              <ul>
                {errorEntries.map(([field, msg]) => (
                  <li key={field}>
                    <a href={`#co-${field}`}>{msg}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <fieldset className="checkout-fieldset">
            <legend>1. Contact &amp; Shipping Details</legend>

            <div className="field-pair">
              <div className="field-box">
                <label htmlFor="co-name">Full name *</label>
                <input
                  id="co-name"
                  value={fields.name}
                  onChange={(e) => setFields((f) => ({ ...f, name: e.target.value }))}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="Sample customer name"
                />
                {errors.name && <small className="field-err">{errors.name}</small>}
              </div>

              <div className="field-box">
                <label htmlFor="co-email">Email *</label>
                <input
                  id="co-email"
                  type="email"
                  value={fields.email}
                  onChange={(e) => setFields((f) => ({ ...f, email: e.target.value }))}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="demo@example.com"
                />
                {errors.email && <small className="field-err">{errors.email}</small>}
              </div>
            </div>

            <div className="field-pair">
              <div className="field-box">
                <label htmlFor="co-phone">Phone number *</label>
                <input
                  id="co-phone"
                  type="tel"
                  value={fields.phone}
                  onChange={(e) => setFields((f) => ({ ...f, phone: e.target.value }))}
                  aria-invalid={Boolean(errors.phone)}
                  placeholder="+880 1XXX-XXXXXX (sample)"
                />
                {errors.phone && <small className="field-err">{errors.phone}</small>}
              </div>

              <div className="field-box">
                <label htmlFor="co-country">Country *</label>
                <select
                  id="co-country"
                  value={fields.country}
                  onChange={(e) => setFields((f) => ({ ...f, country: e.target.value }))}
                >
                  <option value="Bangladesh">Bangladesh</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="United States">United States</option>
                  <option value="Singapore">Singapore</option>
                </select>
              </div>
            </div>

            <div className="field-box">
              <label htmlFor="co-address">Street address *</label>
              <input
                id="co-address"
                value={fields.address}
                onChange={(e) => setFields((f) => ({ ...f, address: e.target.value }))}
                aria-invalid={Boolean(errors.address)}
                placeholder="House / Road / Area (sample)"
              />
              {errors.address && <small className="field-err">{errors.address}</small>}
            </div>

            <div className="field-pair">
              <div className="field-box">
                <label htmlFor="co-city">City *</label>
                <input
                  id="co-city"
                  value={fields.city}
                  onChange={(e) => setFields((f) => ({ ...f, city: e.target.value }))}
                  aria-invalid={Boolean(errors.city)}
                />
                {errors.city && <small className="field-err">{errors.city}</small>}
              </div>

              <div className="field-box">
                <label htmlFor="co-postal">Postal code *</label>
                <input
                  id="co-postal"
                  inputMode="numeric"
                  value={fields.postal}
                  onChange={(e) => setFields((f) => ({ ...f, postal: e.target.value }))}
                  aria-invalid={Boolean(errors.postal)}
                  placeholder="1212"
                />
                {errors.postal && <small className="field-err">{errors.postal}</small>}
              </div>
            </div>
          </fieldset>

          <fieldset className="checkout-fieldset">
            <legend>2. Sample Delivery Option</legend>
            <div className="radio-stack">
              <label className="radio-card">
                <input
                  type="radio"
                  name="delivery"
                  checked={shippingZone === 'dhaka'}
                  onChange={() => setShippingZone('dhaka')}
                />
                <span>
                  <strong>Inside Dhaka (Demonstration Estimate)</strong>
                  <small>{SHIPPING_FEES.dhaka.note}</small>
                </span>
                <b>{money(SHIPPING_FEES.dhaka.fee)}</b>
              </label>

              <label className="radio-card">
                <input
                  type="radio"
                  name="delivery"
                  checked={shippingZone === 'outside'}
                  onChange={() => setShippingZone('outside')}
                />
                <span>
                  <strong>Outside Dhaka (Demonstration Estimate)</strong>
                  <small>{SHIPPING_FEES.outside.note}</small>
                </span>
                <b>{money(SHIPPING_FEES.outside.fee)}</b>
              </label>
            </div>
          </fieldset>

          <fieldset className="checkout-fieldset">
            <legend>3. Sample Payment Selection (Demonstration Only)</legend>
            <div className="radio-stack">
              <label className="radio-card">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'demo-card'}
                  onChange={() => setPaymentMethod('demo-card')}
                />
                <span>
                  <strong>Demonstration Card Preview</strong>
                  <small>Simulated option — no card number or CVV is collected</small>
                </span>
              </label>
              <label className="radio-card">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'demo-cod'}
                  onChange={() => setPaymentMethod('demo-cod')}
                />
                <span>
                  <strong>Demonstration Cash on Delivery</strong>
                  <small>Simulated preview option — no courier dispatch occurs</small>
                </span>
              </label>
              <label className="radio-card">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'demo-wallet'}
                  onChange={() => setPaymentMethod('demo-wallet')}
                />
                <span>
                  <strong>Demonstration Mobile Wallet</strong>
                  <small>Simulated preview option — no external redirect</small>
                </span>
              </label>
            </div>
          </fieldset>

          <button type="submit" className="button button-dark full-width" disabled={submitting}>
            {submitting ? 'Generating local demo confirmation…' : `Place demo order — ${money(totals.total)}`}
          </button>
        </form>

        <aside className="cart-summary-card">
          <p className="eyebrow">Order Review</p>
          <h2>Sample Items ({lines.reduce((s, l) => s + l.line.qty, 0)})</h2>

          <ul className="checkout-items-list">
            {lines.map(({ line, product }) => (
              <li key={`${line.id}-${line.size}-${line.shade}`}>
                <div>
                  <strong>
                    {product.name} × {line.qty}
                  </strong>
                  <small>
                    {line.size}
                    {line.shade ? ` · ${line.shade}` : ''}
                  </small>
                </div>
                <b className="price-num">{money(sizeOf(product, line.size).price * line.qty)}</b>
              </li>
            ))}
          </ul>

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

          <p className="demo-footnote">
            This form runs entirely in your browser and creates only a local demonstration summary.
          </p>
        </aside>
      </div>
    </section>
  )
}

/* ================================================================ ORDER CONFIRMATION */

export function OrderConfirmationView() {
  const { lastOrder } = useShop()

  if (!lastOrder) {
    return (
      <section className="shell page confirmation-page">
        <div className="empty-state">
          <p className="eyebrow">Demo Order Confirmation</p>
          <h1>No recent demo order found.</h1>
          <p>Explore the collection and complete the demonstration checkout to preview an order summary.</p>
          <a href={link('shop')} className="button button-dark">
            Explore the collection
          </a>
        </div>
      </section>
    )
  }

  return (
    <section className="shell page confirmation-page">
      <div className="confirmation-banner" role="status">
        <p className="eyebrow">Demonstration Complete · No Real Transaction</p>
        <h1>Thank you for exploring GLOSSÉ.</h1>
        <p className="confirmation-lead">
          <strong>Important:</strong> No real payment was processed, no real order was placed, and no shipment has been
          created. Everything below is a local browser demonstration summary.
        </p>
      </div>

      <div className="confirmation-card">
        <div className="confirmation-meta">
          <div>
            <span>Local Demo Reference</span>
            <strong>{lastOrder.id}</strong>
          </div>
          <div>
            <span>Sample Payment Option</span>
            <strong>{lastOrder.paymentMethod}</strong>
          </div>
          <div>
            <span>Sample Destination</span>
            <strong>
              {lastOrder.customer.city}, {lastOrder.customer.country}
            </strong>
          </div>
        </div>

        <div className="confirmation-items">
          <h2>Selected Sample Products</h2>
          <ul>
            {lastOrder.items.map((item) => (
              <li key={`${item.id}-${item.size}-${item.shade}`}>
                <span>
                  <strong>
                    {item.name} × {item.qty}
                  </strong>
                  <small>
                    {item.size}
                    {item.shade ? ` · ${item.shade}` : ''}
                  </small>
                </span>
                <b className="price-num">{money(item.unitPrice * item.qty)}</b>
              </li>
            ))}
          </ul>
        </div>

        <dl className="totals-dl">
          <div>
            <dt>Subtotal</dt>
            <dd>{money(lastOrder.subtotal)}</dd>
          </div>
          {lastOrder.discount > 0 && (
            <div className="is-discount">
              <dt>Sample discount ({lastOrder.promoCode})</dt>
              <dd>−{money(lastOrder.discount)}</dd>
            </div>
          )}
          <div>
            <dt>Demo shipping</dt>
            <dd>{money(lastOrder.shipping)}</dd>
          </div>
          <div className="is-total">
            <dt>Sample total</dt>
            <dd>{money(lastOrder.total)}</dd>
          </div>
        </dl>

        <div className="confirmation-actions">
          <a href={link('shop')} className="button button-dark">
            Continue exploring
          </a>
          <a href={link('')} className="button button-outline">
            Return home
          </a>
        </div>
      </div>
    </section>
  )
}
