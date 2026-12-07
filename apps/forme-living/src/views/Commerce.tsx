import { useState } from 'react'
import { defaultFinish, finishOf, money, productById, products } from '../data/catalog.ts'
import { FurnitureArt } from '../components/FurnitureArt.tsx'
import { Icon } from '../components/Icon.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { link, navigate } from '../lib/router.ts'
import {
  bagTotals,
  createDemoOrderId,
  DELIVERY_TIERS,
  isKnownPromo,
  lineUnitPrice,
  promoNote,
  type ShippingTier,
  useShop,
} from '../lib/shop.tsx'

/* ---------------------------------------------------------------- Compare Page */

export function CompareView() {
  const { compared, toggleCompare, replaceCompare, clearCompare, add } = useShop()
  const [diffOnly, setDiffOnly] = useState(false)

  const items = compared.map((id) => productById(id)).filter((p): p is NonNullable<typeof p> => Boolean(p))
  const addable = products.filter((p) => !compared.includes(p.id))

  const rows: Array<{ label: string; values: string[] }> = [
    { label: 'Category', values: items.map((p) => p.subcategory) },
    { label: 'Sample Price', values: items.map((p) => money(p.price)) },
    {
      label: 'Width × Depth × Height',
      values: items.map((p) => `${p.dimensions.width} × ${p.dimensions.depth} × ${p.dimensions.height} cm`),
    },
    {
      label: 'Seat / Clearance',
      values: items.map((p) =>
        p.dimensions.seatHeight
          ? `Seat H ${p.dimensions.seatHeight} cm`
          : p.dimensions.clearance
            ? `Margin ${p.dimensions.clearance} cm`
            : '—',
      ),
    },
    {
      label: 'Packaged Carton',
      values: items.map(
        (p) =>
          `${p.dimensions.packaged.width} × ${p.dimensions.packaged.depth} × ${p.dimensions.packaged.height} cm (${p.dimensions.packaged.boxes} box)`,
      ),
    },
    { label: 'Primary Materials', values: items.map((p) => p.materials.join(', ')) },
    { label: 'Finishes', values: items.map((p) => p.finishes.map((f) => f.name).join(', ')) },
    { label: 'Assembly Note', values: items.map((p) => p.assembly) },
    { label: 'Delivery Estimate', values: items.map((p) => p.deliveryEstimate) },
  ]

  const displayedRows = diffOnly ? rows.filter((r) => new Set(r.values).size > 1) : rows

  return (
    <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow">Side-by-Side Specification</p>
            <h1 className="mt-1.5 font-display text-[clamp(2rem,4vw,3rem)] font-medium text-ink">
              Compare Furniture ({items.length}/3)
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-line bg-surface px-3.5 py-2 text-[0.8rem] text-ink">
              <input
                type="checkbox"
                checked={diffOnly}
                onChange={(e) => setDiffOnly(e.target.checked)}
                className="accent-forest"
              />
              <span>Show differences only</span>
            </label>
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCompare}
                className="border border-line px-4 py-2 text-[0.76rem] uppercase tracking-[0.1em] text-muted hover:text-ink"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-8 rounded-sm border border-line bg-surface p-10 text-center">
            <p className="font-display text-[1.5rem] text-ink">
              Select up to 3 pieces to compare proportions and materials.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => replaceCompare(['arden-modular-sofa', 'mira-curved-loveseat', 'luma-lounge-chair'])}
                className="bg-ink px-5 py-2.5 text-[0.75rem] font-medium uppercase tracking-[0.12em] text-ivory hover:bg-forest"
              >
                Load Sample Seating Comparison
              </button>
              <a
                href={link('/shop')}
                className="border border-line bg-ivory px-5 py-2.5 text-[0.75rem] font-medium uppercase tracking-[0.12em] text-ink"
              >
                Browse Catalog
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {items.length < 3 && addable.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 rounded-sm border border-line bg-surface p-4">
                <label htmlFor="cmp-add" className="text-[0.82rem] font-medium text-ink">
                  Add another piece to compare:
                </label>
                <select
                  id="cmp-add"
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value) toggleCompare(e.target.value)
                    e.target.value = ''
                  }}
                  className="rounded-sm border border-line bg-ivory px-3 py-1.5 text-[0.82rem] text-ink"
                >
                  <option value="">Choose piece...</option>
                  {addable.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.dimensions.width}×{p.dimensions.depth} cm)
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="overflow-x-auto rounded-sm border border-line bg-surface">
              <table className="w-full min-w-[600px] border-collapse text-left text-[0.86rem]">
                <thead>
                  <tr className="border-b border-line bg-ivory">
                    <th className="w-48 p-4 font-semibold text-muted">Specification</th>
                    {items.map((p) => {
                      const finCode = defaultFinish(p)
                      const fin = finishOf(p, finCode)
                      return (
                        <th key={p.id} className="p-4 align-top">
                          <div className="mb-3 h-28 rounded-sm border border-line bg-limestone/70 p-2">
                            <FurnitureArt shape={p.shape} primaryHex={fin.hex} accentHex={fin.accentHex} />
                          </div>
                          <a href={link(`/product/${p.slug}`)} className="font-display text-[1.25rem] font-medium text-ink hover:text-forest">
                            {p.name}
                          </a>
                          <div className="mt-2 flex gap-2">
                            <button
                              type="button"
                              onClick={() => add(p, p.configs[0].label, finCode)}
                              className="bg-ink px-3 py-1 text-[0.68rem] uppercase tracking-[0.1em] text-ivory"
                            >
                              Add to Bag
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleCompare(p.id)}
                              className="border border-line px-2.5 py-1 text-[0.68rem] uppercase text-muted hover:text-ink"
                            >
                              Remove
                            </button>
                          </div>
                        </th>
                      )
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {displayedRows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="bg-ivory/50 p-4 font-medium text-muted">
                        {row.label}
                      </th>
                      {row.values.map((val, idx) => (
                        <td key={`${row.label}-${idx}`} className="p-4 text-ink">
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

/* ---------------------------------------------------------------- Wishlist Page */

export function WishlistView() {
  const { saved, toggleSaved, clearSaved, add } = useShop()
  const resolved = saved
    .map((entry) => {
      const p = productById(entry.id)
      return p ? { p, config: entry.config, finish: finishOf(p, entry.finish) } : null
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x))

  return (
    <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow">Saved Selection</p>
            <h1 className="mt-1.5 font-display text-[clamp(2rem,4vw,3rem)] font-medium text-ink">
              Wishlist ({resolved.length})
            </h1>
          </div>
          {resolved.length > 0 && (
            <button
              type="button"
              onClick={clearSaved}
              className="border border-line px-4 py-2 text-[0.75rem] uppercase tracking-[0.1em] text-muted hover:text-ink"
            >
              Clear Wishlist
            </button>
          )}
        </div>

        {resolved.length === 0 ? (
          <div className="mt-8 rounded-sm border border-line bg-surface p-10 text-center">
            <p className="font-display text-[1.5rem] text-ink">Your wishlist is empty.</p>
            <p className="mt-2 text-[0.88rem] text-muted">Save furniture pieces as you compare finishes and room dimensions.</p>
            <a
              href={link('/shop')}
              className="mt-6 inline-block bg-ink px-6 py-3 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ivory"
            >
              Explore Furniture
            </a>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resolved.map(({ p, config, finish }) => (
              <article key={`${p.id}:${finish.code}`} className="flex flex-col justify-between rounded-sm border border-line bg-surface p-5">
                <div>
                  <a href={link(`/product/${p.slug}`)} className="block aspect-[4/3] rounded-sm bg-limestone/70 p-4">
                    <FurnitureArt shape={p.shape} primaryHex={finish.hex} accentHex={finish.accentHex} />
                  </a>
                  <p className="eyebrow mt-4">{finish.name}</p>
                  <h2 className="mt-1 font-display text-[1.35rem] font-medium text-ink">{p.name}</h2>
                  <p className="mt-1 font-mono text-[0.82rem] text-muted">
                    {p.dimensions.width} × {p.dimensions.depth} × {p.dimensions.height} cm
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
                  <span className="font-mono font-semibold text-ink">{money(lineUnitPrice(p, config))}</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => add(p, config, finish.code)}
                      className="bg-ink px-3.5 py-2 text-[0.72rem] uppercase tracking-[0.1em] text-ivory hover:bg-forest"
                    >
                      Move to Bag
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${p.name}`}
                      onClick={() => toggleSaved(p, config, finish.code)}
                      className="border border-line px-2.5 py-2 text-[0.72rem] text-muted hover:text-ink"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

/* ---------------------------------------------------------------- Cart Page */

export function CartView() {
  const {
    cart,
    promoCode,
    shippingTier,
    setQty,
    removeLine,
    clearCart,
    applyPromo,
    clearPromo,
    setShippingTier,
  } = useShop()
  const [promoInput, setPromoInput] = useState(promoCode)
  const totals = bagTotals(cart, promoCode, shippingTier)

  const companions = products.filter((p) => !cart.some((c) => c.id === p.id)).slice(0, 4)

  return (
    <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow">Order Review</p>
            <h1 className="mt-1.5 font-display text-[clamp(2rem,4vw,3rem)] font-medium text-ink">
              Shopping Bag ({cart.reduce((s, l) => s + l.qty, 0)})
            </h1>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="border border-line px-4 py-2 text-[0.74rem] uppercase tracking-[0.1em] text-muted hover:text-ink"
            >
              Empty Bag
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="mt-8 rounded-sm border border-line bg-surface p-10 text-center">
            <p className="font-display text-[1.5rem] text-ink">Your shopping bag is empty.</p>
            <a
              href={link('/shop')}
              className="mt-5 inline-block bg-ink px-6 py-3 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ivory"
            >
              Explore Furniture Catalog
            </a>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_0.85fr]">
            <div className="divide-y divide-line rounded-sm border border-line bg-surface px-5">
              {cart.map((line) => {
                const p = productById(line.id)
                if (!p) return null
                const fin = finishOf(p, line.finish)
                const unit = lineUnitPrice(p, line.config)
                return (
                  <div key={`${line.id}:${line.finish}:${line.config}`} className="flex flex-wrap items-center gap-5 py-5">
                    <div className="h-24 w-28 shrink-0 rounded-sm border border-line bg-limestone/70 p-2">
                      <FurnitureArt shape={p.shape} primaryHex={fin.hex} accentHex={fin.accentHex} />
                    </div>
                    <div className="min-w-[12rem] flex-1">
                      <a href={link(`/product/${p.slug}`)} className="font-display text-[1.3rem] font-medium text-ink hover:text-forest">
                        {p.name}
                      </a>
                      <p className="mt-1 text-[0.82rem] text-muted">
                        {fin.name} · {line.config}
                      </p>
                      <p className="mt-1 font-mono text-[0.76rem] text-muted">
                        {p.dimensions.width} × {p.dimensions.depth} × {p.dimensions.height} cm
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="inline-flex items-center border border-line bg-ivory">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => setQty(line, line.qty - 1)}
                          className="flex h-8 w-8 items-center justify-center"
                        >
                          <Icon.Minus size={12} />
                        </button>
                        <span className="w-8 text-center font-mono text-[0.84rem]">{line.qty}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => setQty(line, line.qty + 1)}
                          className="flex h-8 w-8 items-center justify-center"
                        >
                          <Icon.Plus size={12} />
                        </button>
                      </div>
                      <span className="w-24 text-right font-mono font-semibold text-ink">{money(unit * line.qty)}</span>
                      <button
                        type="button"
                        onClick={() => removeLine(line)}
                        className="text-[0.76rem] text-muted underline underline-offset-4 hover:text-ink"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            <aside className="h-fit space-y-5 rounded-sm border border-line bg-surface p-6">
              <h2 className="font-display text-[1.5rem] font-medium text-ink">Order Summary (Demo)</h2>

              <div>
                <label htmlFor="cart-tier" className="eyebrow block">
                  Sample Delivery Tier
                </label>
                <select
                  id="cart-tier"
                  value={shippingTier}
                  onChange={(e) => setShippingTier(e.target.value as ShippingTier)}
                  className="mt-2 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-[0.84rem] text-ink"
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
                  placeholder="Try FORME10 or HOME5"
                  className="min-w-0 flex-1 rounded-sm border border-line bg-ivory px-3 py-2 text-[0.84rem] uppercase text-ink"
                />
                {promoCode ? (
                  <button
                    type="button"
                    onClick={() => {
                      clearPromo()
                      setPromoInput('')
                    }}
                    className="border border-line px-3 py-2 text-[0.72rem] uppercase"
                  >
                    Remove
                  </button>
                ) : (
                  <button type="submit" className="bg-ink px-4 py-2 text-[0.74rem] uppercase tracking-[0.1em] text-ivory">
                    Apply
                  </button>
                )}
              </form>
              {promoCode && isKnownPromo(promoCode) && <p className="text-[0.78rem] font-medium text-forest">{promoNote(promoCode)}</p>}

              <dl className="space-y-2 border-t border-line pt-4 text-[0.88rem]">
                <div className="flex justify-between text-muted">
                  <dt>Subtotal</dt>
                  <dd className="font-mono text-ink">{money(totals.subtotal)}</dd>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-forest">
                    <dt>Promo Discount</dt>
                    <dd className="font-mono">-{money(totals.discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-muted">
                  <dt>Sample Delivery</dt>
                  <dd className="font-mono text-ink">{totals.shipping === 0 ? 'Complimentary' : money(totals.shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-line pt-3 text-[1.05rem] font-semibold text-ink">
                  <dt>Total</dt>
                  <dd className="font-mono">{money(totals.total)}</dd>
                </div>
              </dl>

              <a
                href={link('/checkout')}
                className="block w-full bg-ink py-3.5 text-center text-[0.78rem] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-forest"
              >
                Proceed to Simulated Checkout
              </a>
            </aside>
          </div>
        )}

        <section className="mt-16 border-t border-line pt-12">
          <p className="eyebrow">Pair with your selection</p>
          <h2 className="mt-1 font-display text-[1.8rem] font-medium text-ink">Recommended Accessories</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companions.map((p) => (
              <ProductCard key={p.id} product={p} compact />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

/* ---------------------------------------------------------------- Checkout Page */

export function CheckoutView() {
  const { cart, promoCode, shippingTier, setShippingTier, placeDemoOrder } = useShop()
  const totals = bagTotals(cart, promoCode, shippingTier)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('Dhaka')
  const [postal, setPostal] = useState('1212')
  const [country, setCountry] = useState('Bangladesh')
  const [errors, setErrors] = useState<string[]>([])

  if (cart.length === 0) {
    return (
      <main id="main-content" className="shell py-20 text-center">
        <p className="eyebrow">Simulated Checkout</p>
        <h1 className="mt-2 font-display text-[2rem] font-medium text-ink">Your bag is empty.</h1>
        <a href={link('/shop')} className="mt-6 inline-block bg-ink px-6 py-3 text-[0.75rem] uppercase tracking-[0.14em] text-ivory">
          Return to Catalog
        </a>
      </main>
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: string[] = []
    if (!fullName.trim()) nextErrors.push('Recipient full name is required.')
    if (!email.includes('@')) nextErrors.push('A valid demo contact email is required.')
    if (!phone.trim()) nextErrors.push('Contact phone number is required.')
    if (!address.trim()) nextErrors.push('Street address is required.')

    if (nextErrors.length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors([])
    placeDemoOrder({
      id: createDemoOrderId(),
      createdAt: new Date().toLocaleDateString('en-GB', { dateStyle: 'medium' }),
      customer: {
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        postal: postal.trim(),
        country: country.trim(),
      },
      shippingTier,
      paymentMethod: 'Demo confirmation only (no payment processed)',
      items: cart.map((l) => {
        const p = productById(l.id)!
        return {
          id: l.id,
          name: p.name,
          config: l.config,
          finish: finishOf(p, l.finish).name,
          qty: l.qty,
          unitPrice: lineUnitPrice(p, l.config),
        }
      }),
      promoCode,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
    })
    navigate('/order-confirmation')
  }

  return (
    <main id="main-content" className="border-b border-line bg-ivory py-12 md:py-16">
      <div className="shell max-w-5xl">
        <div className="border-b border-line pb-6">
          <p className="eyebrow">Non-Transactional Frontend Preview</p>
          <h1 className="mt-1.5 font-display text-[clamp(2rem,4vw,3rem)] font-medium text-ink">
            Simulated Checkout
          </h1>
          <p className="mt-2 text-[0.88rem] text-muted">
            Demo flow only: no real payment card details are collected, nothing is charged, and no live shipment is created.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6 rounded-sm border border-line bg-surface p-6">
            {errors.length > 0 && (
              <div role="alert" className="rounded-sm border border-red-800/30 bg-red-900/10 p-4 text-[0.84rem] text-red-900">
                <p className="font-semibold">Please complete the following fields:</p>
                <ul className="mt-1.5 list-disc pl-5">
                  {errors.map((err) => (
                    <li key={err}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            <h2 className="font-display text-[1.45rem] font-medium text-ink">Recipient &amp; Delivery Location</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="eyebrow block">Recipient Name</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-line bg-ivory px-3 py-2.5 text-[0.88rem] text-ink"
                />
              </label>
              <label className="block">
                <span className="eyebrow block">Contact Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-line bg-ivory px-3 py-2.5 text-[0.88rem] text-ink"
                />
              </label>
              <label className="block">
                <span className="eyebrow block">Phone</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-line bg-ivory px-3 py-2.5 text-[0.88rem] text-ink"
                />
              </label>
              <label className="block">
                <span className="eyebrow block">Country / Region</span>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-line bg-ivory px-3 py-2.5 text-[0.88rem] text-ink"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block sm:col-span-3">
                <span className="eyebrow block">Street Address &amp; Floor Note</span>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-line bg-ivory px-3 py-2.5 text-[0.88rem] text-ink"
                />
              </label>
              <label className="block">
                <span className="eyebrow block">City</span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-line bg-ivory px-3 py-2.5 text-[0.88rem] text-ink"
                />
              </label>
              <label className="block">
                <span className="eyebrow block">Postal Code</span>
                <input
                  type="text"
                  value={postal}
                  onChange={(e) => setPostal(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-line bg-ivory px-3 py-2.5 text-[0.88rem] text-ink"
                />
              </label>
              <label className="block">
                <span className="eyebrow block">Delivery Option</span>
                <select
                  value={shippingTier}
                  onChange={(e) => setShippingTier(e.target.value as ShippingTier)}
                  className="mt-1.5 w-full rounded-sm border border-line bg-ivory px-3 py-2.5 text-[0.86rem] text-ink"
                >
                  {(Object.entries(DELIVERY_TIERS) as Array<[ShippingTier, typeof DELIVERY_TIERS.dhaka]>).map(
                    ([key, tier]) => (
                      <option key={key} value={key}>
                        {tier.label} — {money(tier.fee)}
                      </option>
                    ),
                  )}
                </select>
              </label>
            </div>

            <div className="rounded-sm border border-forest/25 bg-forest/8 p-4 text-[0.82rem] text-forest">
              Simulated Demo Confirmation: Submitting this form creates a local browser confirmation reference only without processing any payment.
            </div>

            <button
              type="submit"
              className="w-full bg-ink py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-forest"
            >
              Place Simulated Demo Order — {money(totals.total)}
            </button>
          </div>

          <aside className="h-fit space-y-4 rounded-sm border border-line bg-surface p-6">
            <h2 className="font-display text-[1.45rem] font-medium text-ink">Items ({cart.reduce((s, l) => s + l.qty, 0)})</h2>
            <ul className="divide-y divide-line text-[0.84rem]">
              {cart.map((l) => {
                const p = productById(l.id)
                if (!p) return null
                return (
                  <li key={`${l.id}:${l.finish}:${l.config}`} className="flex justify-between gap-3 py-2.5">
                    <span>
                      {p.name} × {l.qty}
                      <span className="block text-[0.74rem] text-muted">
                        {finishOf(p, l.finish).name} · {l.config}
                      </span>
                    </span>
                    <span className="font-mono font-medium">{money(lineUnitPrice(p, l.config) * l.qty)}</span>
                  </li>
                )
              })}
            </ul>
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
                <dt>Delivery</dt>
                <dd className="font-mono text-ink">{totals.shipping === 0 ? 'Complimentary' : money(totals.shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2 text-[1rem] font-semibold text-ink">
                <dt>Simulated Total</dt>
                <dd className="font-mono">{money(totals.total)}</dd>
              </div>
            </dl>
          </aside>
        </form>
      </div>
    </main>
  )
}

/* ---------------------------------------------------------------- Confirmation Page */

export function ConfirmationView() {
  const { lastOrder } = useShop()

  if (!lastOrder) {
    return (
      <main id="main-content" className="shell py-20 text-center">
        <p className="eyebrow">Demo Summary</p>
        <h1 className="mt-2 font-display text-[2rem] font-medium text-ink">No recent demo order found.</h1>
        <a href={link('/shop')} className="mt-6 inline-block bg-ink px-6 py-3 text-[0.75rem] uppercase tracking-[0.14em] text-ivory">
          Explore Catalog
        </a>
      </main>
    )
  }

  return (
    <main id="main-content" className="border-b border-line bg-ivory py-14 md:py-20">
      <div className="shell max-w-3xl rounded-sm border border-line bg-surface p-8 md:p-10">
        <p className="eyebrow">Simulated Order Confirmation</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,4vw,2.9rem)] font-medium text-ink">
          Reference {lastOrder.id}
        </h1>
        <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">
          Recorded locally on {lastOrder.createdAt} for <strong className="text-ink">{lastOrder.customer.name}</strong> ({lastOrder.customer.city}, {lastOrder.customer.country}). This is a non-transactional preview — no charge or live shipment was placed.
        </p>

        <ul className="mt-6 divide-y divide-line border-y border-line text-[0.88rem]">
          {lastOrder.items.map((l) => (
            <li key={`${l.id}:${l.finish}:${l.config}`} className="flex justify-between py-3">
              <span>
                {l.name} ({l.finish} · {l.config}) × {l.qty}
              </span>
              <span className="font-mono font-medium">{money(l.unitPrice * l.qty)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex justify-between text-[1.05rem] font-semibold text-ink">
          <span>Simulated Total</span>
          <span className="font-mono">{money(lastOrder.total)}</span>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={link('/shop')}
            className="bg-ink px-6 py-3 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-forest"
          >
            Continue Browsing
          </a>
          <a
            href={link('/room-planner')}
            className="border border-line bg-ivory px-6 py-3 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink"
          >
            Return to Room Planner
          </a>
        </div>
      </div>
    </main>
  )
}
