import { useState } from 'react'
import { money, productById, products, variantOf } from '../data/catalog.ts'
import { faq } from '../data/content.ts'
import { productPhoto } from '../data/images.ts'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { areaById, DELIVERY_AREAS, DELIVERY_SLOTS, slotDateLabel, type DeliveryAreaId } from '../lib/areas.ts'
import { link, navigate } from '../lib/router.ts'
import {
  bagTotals,
  createDemoOrderId,
  isKnownPromo,
  linePrice,
  promoNote,
  SUB_PREF_LABELS,
  type DemoOrder,
  type SubPreference,
  useShop,
} from '../lib/shop.tsx'

/* ---------------------------------------------------------------- Wishlist */

export function WishlistView() {
  const { wishlist, toggleWishlist, clearWishlist, add } = useShop()
  const resolved = wishlist
    .map((entry) => {
      const p = productById(entry.id)
      return p ? { p, v: variantOf(p, entry.variant) } : null
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x))

  return (
    <main id="main-content" className="border-b border-line bg-pure-white py-12 md:py-16">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow">Saved Groceries</p>
            <h1 className="mt-1 font-display text-[clamp(2rem,4vw,2.9rem)] font-bold text-ink">
              Wishlist ({resolved.length})
            </h1>
          </div>
          {resolved.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="rounded-lg border border-line px-4 py-2 text-[0.78rem] font-semibold text-muted hover:text-ink"
            >
              Clear Wishlist
            </button>
          )}
        </div>

        {resolved.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-line bg-soft-surface p-10 text-center">
            <p className="font-display text-[1.4rem] font-bold text-ink">No saved groceries yet.</p>
            <a href={link('/shop')} className="mt-5 inline-block rounded-xl bg-botanical px-6 py-3 text-[0.82rem] font-bold text-pure-white">
              Browse Daily Essentials
            </a>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {resolved.map(({ p, v }) => (
              <article key={p.id} className="flex flex-col justify-between rounded-xl border border-line bg-soft-surface p-4">
                <div>
                  <a href={link(`/product/${p.slug}`)} className="block aspect-[4/3] overflow-hidden rounded-xl bg-pure-white">
                    <Picture
                      image={productPhoto(p.slug, p.name)}
                      sizes="(max-width: 768px) 92vw, 300px"
                      className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                    />
                  </a>
                  <p className="mt-3 text-[0.72rem] font-bold text-botanical">{v.label}</p>
                  <h2 className="mt-1 font-display text-[1.15rem] font-bold text-ink">{p.name}</h2>
                  <p className="text-[0.76rem] text-muted">{v.unitRate}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                  <span className="font-bold tabular-nums text-ink">{money(v.price)}</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => add(p, v.label, 1)}
                      className="rounded-lg bg-botanical px-3 py-1.5 text-[0.74rem] font-semibold text-pure-white"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(p)}
                      className="rounded-lg border border-line bg-pure-white px-2.5 py-1.5 text-[0.72rem] text-muted"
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

/* ---------------------------------------------------------------- Full Cart & Slot Page */

export function CartView() {
  const {
    cart,
    savedLater,
    areaId,
    slotId,
    globalSubPref,
    promoCode,
    setQty,
    changeLineVariant,
    setLineSub,
    removeLine,
    clearCart,
    moveLineToSavedLater,
    restoreSavedLater,
    setAreaId,
    setSlotId,
    setGlobalSubPref,
    applyPromo,
    clearPromo,
  } = useShop()

  const [promoInput, setPromoInput] = useState(promoCode)
  const area = areaById(areaId)
  const totals = bagTotals(cart, promoCode, areaId)
  const companions = products.filter((p) => !cart.some((c) => c.id === p.id)).slice(0, 4)

  return (
    <main id="main-content" className="border-b border-line bg-pure-white py-10 md:py-14">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow">Basket, Delivery Slot &amp; Substitutions</p>
            <h1 className="mt-1 font-display text-[clamp(2rem,4vw,2.9rem)] font-bold text-ink">
              Shopping Basket ({cart.reduce((s, l) => s + l.qty, 0)})
            </h1>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="rounded-lg border border-line px-4 py-2 text-[0.76rem] font-semibold text-muted hover:text-ink"
            >
              Empty Basket
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-line bg-soft-surface p-10 text-center">
            <p className="font-display text-[1.45rem] font-bold text-ink">Your basket is empty.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a href={link('/shop')} className="rounded-xl bg-botanical px-6 py-3 text-[0.82rem] font-bold text-pure-white">
                Shop Groceries
              </a>
              <a href={link('/weekly-shop')} className="rounded-xl border border-line bg-pure-white px-6 py-3 text-[0.82rem] font-bold text-ink">
                Weekly Shop
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
            <div className="space-y-6">
              {/* Items */}
              <div className="divide-y divide-line rounded-2xl border border-line bg-soft-surface px-5">
                {cart.map((line) => {
                  const p = productById(line.id)
                  if (!p) return null
                  const v = variantOf(p, line.variant)
                  return (
                    <div key={`${line.id}:${line.variant}`} className="flex flex-wrap items-center gap-4 py-4">
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-pure-white">
                        <Picture
                          image={productPhoto(p.slug, p.name)}
                          sizes="120px"
                          className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                        />
                      </div>
                      <div className="min-w-[12rem] flex-1">
                        <a href={link(`/product/${p.slug}`)} className="font-bold text-ink hover:text-botanical">
                          {p.name}
                        </a>
                        <p className="text-[0.76rem] text-muted">{v.unitRate}</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <select
                            aria-label={`Pack size for ${p.name}`}
                            value={line.variant}
                            onChange={(e) => changeLineVariant(line.id, line.variant, e.target.value)}
                            className="rounded-lg border border-line bg-pure-white px-2.5 py-1 text-[0.74rem] font-medium"
                          >
                            {p.variants.map((opt) => (
                              <option key={opt.label} value={opt.label}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <select
                            aria-label={`Substitution for ${p.name}`}
                            value={line.subPref ?? globalSubPref}
                            onChange={(e) => setLineSub(line.id, line.variant, e.target.value as SubPreference)}
                            className="rounded-lg border border-line bg-pure-white px-2.5 py-1 text-[0.74rem] text-muted"
                          >
                            {(Object.keys(SUB_PREF_LABELS) as SubPreference[]).map((k) => (
                              <option key={k} value={k}>
                                {SUB_PREF_LABELS[k]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center rounded-lg border border-line bg-pure-white">
                          <button
                            type="button"
                            aria-label="Decrease"
                            onClick={() => setQty(line.id, line.variant, line.qty - 1)}
                            className="flex h-8 w-8 items-center justify-center"
                          >
                            <Icon.Minus size={12} />
                          </button>
                          <span className="w-7 text-center text-[0.82rem] font-bold tabular-nums">{line.qty}</span>
                          <button
                            type="button"
                            aria-label="Increase"
                            onClick={() => setQty(line.id, line.variant, line.qty + 1)}
                            className="flex h-8 w-8 items-center justify-center"
                          >
                            <Icon.Plus size={12} />
                          </button>
                        </div>
                        <span className="w-20 text-right font-bold tabular-nums text-ink">{money(v.price * line.qty)}</span>
                        <div className="flex flex-col text-[0.72rem] text-muted">
                          <button type="button" onClick={() => moveLineToSavedLater(line.id, line.variant)} className="hover:text-ink">
                            Save later
                          </button>
                          <button type="button" onClick={() => removeLine(line.id, line.variant)} className="hover:text-coral-ink">
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {savedLater.length > 0 && (
                <div className="rounded-2xl border border-line bg-cream/65 p-5">
                  <h2 className="font-display text-[1.15rem] font-bold text-ink">Saved for Later ({savedLater.length})</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {savedLater.map((s) => {
                      const p = productById(s.id)
                      if (!p) return null
                      return (
                        <button
                          key={`${s.id}:${s.variant}`}
                          type="button"
                          onClick={() => restoreSavedLater(s.id, s.variant)}
                          className="rounded-lg border border-line bg-pure-white px-3.5 py-2 text-[0.78rem] font-semibold text-ink hover:border-botanical"
                        >
                          Restore {p.name} ({s.variant})
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Summary + Area + Delivery Window */}
            <aside className="h-fit space-y-5 rounded-2xl border border-line bg-cream p-6">
              <h2 className="font-display text-[1.4rem] font-bold text-ink">Fulfillment &amp; Summary</h2>

              <div>
                <label htmlFor="cart-area" className="eyebrow block">
                  Sample Delivery Area
                </label>
                <select
                  id="cart-area"
                  value={areaId}
                  onChange={(e) => setAreaId(e.target.value as DeliveryAreaId)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3 py-2 text-[0.84rem] text-ink"
                >
                  {DELIVERY_AREAS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name} — {a.supported ? money(a.fee) : 'Unsupported Check'}
                    </option>
                  ))}
                </select>
              </div>

              {!area.supported ? (
                <div role="alert" className="rounded-xl border border-coral/40 bg-coral/15 p-3 text-[0.8rem] text-coral-ink">
                  {area.note}
                </div>
              ) : (
                <div>
                  <label htmlFor="cart-slot" className="eyebrow block">
                    Sample Delivery Slot
                  </label>
                  <select
                    id="cart-slot"
                    value={slotId}
                    onChange={(e) => setSlotId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3 py-2 text-[0.84rem] text-ink"
                  >
                    {DELIVERY_SLOTS.map((s) => (
                      <option key={s.id} value={s.id} disabled={!s.available}>
                        {slotDateLabel(s.dayOffset)} · {s.window} ({s.hours}){s.available ? '' : ' — Full (Demo)'}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label htmlFor="cart-sub" className="eyebrow block">
                  Global Substitution Default
                </label>
                <select
                  id="cart-sub"
                  value={globalSubPref}
                  onChange={(e) => setGlobalSubPref(e.target.value as SubPreference)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3 py-2 text-[0.82rem] text-ink"
                >
                  {(Object.keys(SUB_PREF_LABELS) as SubPreference[]).map((k) => (
                    <option key={k} value={k}>
                      {SUB_PREF_LABELS[k]}
                    </option>
                  ))}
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
                  placeholder="Try DAILY10 or FRESH5"
                  className="min-w-0 flex-1 rounded-xl border border-line bg-pure-white px-3 py-2 text-[0.82rem] uppercase"
                />
                {promoCode ? (
                  <button
                    type="button"
                    onClick={() => {
                      clearPromo()
                      setPromoInput('')
                    }}
                    className="rounded-xl border border-line bg-pure-white px-3 py-2 text-[0.75rem] font-semibold"
                  >
                    Remove
                  </button>
                ) : (
                  <button type="submit" className="rounded-xl bg-ink px-4 py-2 text-[0.76rem] font-bold text-pure-white">
                    Apply
                  </button>
                )}
              </form>
              {promoCode && isKnownPromo(promoCode) && (
                <p className="text-[0.76rem] font-semibold text-botanical">{promoNote(promoCode)}</p>
              )}

              <dl className="space-y-1.5 border-t border-line pt-3 text-[0.86rem] tabular-nums">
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
                  <dt>Sample Courier Fee</dt>
                  <dd className="font-semibold text-ink">{totals.shipping === 0 ? '৳0' : money(totals.shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-line pt-2 text-[1.05rem] font-bold text-ink">
                  <dt>Total Estimate</dt>
                  <dd>{money(totals.total)}</dd>
                </div>
              </dl>

              <a
                href={link('/checkout')}
                className="btn-spring block w-full rounded-xl bg-botanical py-3.5 text-center text-[0.84rem] font-bold text-pure-white hover:bg-forest-deep"
              >
                Continue to Simulated Checkout
              </a>
            </aside>
          </div>
        )}

        <section className="mt-14 border-t border-line pt-10">
          <p className="eyebrow">Often Forgotten</p>
          <h2 className="mt-1 font-display text-[1.6rem] font-bold text-ink">Quick pantry add-ons</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {companions.map((p) => (
              <ProductCard key={p.id} product={p} compact />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

/* ---------------------------------------------------------------- Checkout */

export function CheckoutView() {
  const {
    cart,
    areaId,
    slotId,
    globalSubPref,
    promoCode,
    setAreaId,
    setSlotId,
    setGlobalSubPref,
    placeDemoOrder,
  } = useShop()

  const area = areaById(areaId)
  const totals = bagTotals(cart, promoCode, areaId)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('Dhaka')
  const [postal, setPostal] = useState('1209')
  const [country, setCountry] = useState('Bangladesh')
  const [paymentMethod, setPaymentMethod] = useState<DemoOrder['paymentMethod']>('bKash')
  const [errors, setErrors] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)

  if (cart.length === 0) {
    return (
      <main id="main-content" className="shell py-20 text-center">
        <p className="eyebrow">Simulated Checkout</p>
        <h1 className="mt-2 font-display text-[2rem] font-bold text-ink">Your basket is empty.</h1>
        <a href={link('/shop')} className="mt-5 inline-block rounded-xl bg-botanical px-6 py-3 text-[0.82rem] font-bold text-pure-white">
          Browse Groceries
        </a>
      </main>
    )
  }

  const slotObj = DELIVERY_SLOTS.find((s) => s.id === slotId) ?? DELIVERY_SLOTS[1]

  const submitOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return
    const nextErrors: string[] = []
    if (!area.supported) nextErrors.push('Please select a supported Dhaka demonstration zone.')
    if (!name.trim()) nextErrors.push('Full name is required.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.push('Valid contact email is required.')
    if (phone.trim().length < 7) nextErrors.push('Contact phone number (e.g. +88017...) is required.')
    if (!address.trim()) nextErrors.push('Delivery street address / apartment is required.')

    if (nextErrors.length > 0) {
      setErrors(nextErrors)
      return
    }

    setSubmitting(true)
    setErrors([])
    placeDemoOrder({
      id: createDemoOrderId(),
      createdAt: new Date().toLocaleDateString('en-GB', { dateStyle: 'medium' }),
      customer: {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        postal: postal.trim(),
        country: country.trim(),
      },
      areaName: `${area.name}, ${area.city}`,
      slotLabel: `${slotDateLabel(slotObj.dayOffset)} · ${slotObj.window} (${slotObj.hours})`,
      paymentMethod,
      globalSubPref,
      items: cart.map((l) => {
        const p = productById(l.id)!
        const v = variantOf(p, l.variant)
        return {
          id: p.id,
          name: p.name,
          variant: v.label,
          unitRate: v.unitRate,
          qty: l.qty,
          unitPrice: linePrice(p, v.label),
          subLabel: SUB_PREF_LABELS[l.subPref ?? globalSubPref],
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
    <main id="main-content" className="border-b border-line bg-pure-white py-10 md:py-14">
      <div className="shell max-w-5xl">
        <div className="border-b border-line pb-5">
          <p className="eyebrow">Frontend Preview Only — Zero Live Charges</p>
          <h1 className="mt-1 font-display text-[clamp(2rem,4vw,2.9rem)] font-bold text-ink">
            Simulated Grocery Checkout
          </h1>
          <p className="mt-2 text-[0.88rem] text-muted">
            Visual demonstration only: payment selections below never collect card numbers, bKash/Nagad PINs, OTPs or live bank credentials.
          </p>
        </div>

        <form onSubmit={submitOrder} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-6 rounded-2xl border border-line bg-soft-surface p-6">
            {errors.length > 0 && (
              <div role="alert" className="rounded-xl border border-coral/50 bg-coral/12 p-4 text-[0.84rem] text-coral-ink">
                <p className="font-bold">Please fix these items before placing the demo order:</p>
                <ul className="mt-1.5 list-disc pl-5">
                  {errors.map((err) => (
                    <li key={err}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            <h2 className="font-display text-[1.35rem] font-bold text-ink">1. Contact &amp; Address (Bangladesh Demo)</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="eyebrow block">Full Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3.5 py-2.5 text-[0.88rem]"
                />
              </label>
              <label className="block">
                <span className="eyebrow block">Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3.5 py-2.5 text-[0.88rem]"
                />
              </label>
              <label className="block">
                <span className="eyebrow block">Phone</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+88017XXXXXXXX"
                  className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3.5 py-2.5 text-[0.88rem]"
                />
              </label>
              <label className="block">
                <span className="eyebrow block">Country</span>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3.5 py-2.5 text-[0.88rem]"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="eyebrow block">House / Road / Apartment</span>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3.5 py-2.5 text-[0.88rem]"
                />
              </label>
              <label className="block">
                <span className="eyebrow block">City</span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3.5 py-2.5 text-[0.88rem]"
                />
              </label>
              <label className="block">
                <span className="eyebrow block">Postal Code</span>
                <input
                  type="text"
                  value={postal}
                  onChange={(e) => setPostal(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3.5 py-2.5 text-[0.88rem]"
                />
              </label>
            </div>

            <h2 className="border-t border-line pt-4 font-display text-[1.35rem] font-bold text-ink">
              2. Area, Slot &amp; Substitutions
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="eyebrow block">Delivery Zone</span>
                <select
                  value={areaId}
                  onChange={(e) => setAreaId(e.target.value as DeliveryAreaId)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3 py-2.5 text-[0.86rem]"
                >
                  {DELIVERY_AREAS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name} — {a.supported ? money(a.fee) : 'Unsupported'}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="eyebrow block">Time Window</span>
                <select
                  value={slotId}
                  onChange={(e) => setSlotId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3 py-2.5 text-[0.86rem]"
                >
                  {DELIVERY_SLOTS.map((s) => (
                    <option key={s.id} value={s.id} disabled={!s.available}>
                      {slotDateLabel(s.dayOffset)} · {s.window}
                      {s.available ? '' : ' (Sample Full)'}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="eyebrow block">Substitution Preference</span>
                <select
                  value={globalSubPref}
                  onChange={(e) => setGlobalSubPref(e.target.value as SubPreference)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-pure-white px-3 py-2.5 text-[0.86rem]"
                >
                  {(Object.keys(SUB_PREF_LABELS) as SubPreference[]).map((k) => (
                    <option key={k} value={k}>
                      {SUB_PREF_LABELS[k]}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <h2 className="border-t border-line pt-4 font-display text-[1.35rem] font-bold text-ink">
              3. Demonstration Payment Option
            </h2>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {(['bKash', 'Nagad', 'Card', 'Cash on Delivery'] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  aria-pressed={paymentMethod === method}
                  onClick={() => setPaymentMethod(method)}
                  className={`rounded-xl border px-3 py-2.5 text-[0.8rem] font-semibold ${
                    paymentMethod === method
                      ? 'border-botanical bg-botanical text-pure-white'
                      : 'border-line bg-pure-white text-ink hover:border-botanical'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
            <p className="text-[0.76rem] text-muted">
              Selected visually only: no wallet credentials, card PANs or live payments are collected.
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="btn-spring w-full rounded-xl bg-botanical py-3.5 text-[0.88rem] font-bold text-pure-white hover:bg-forest-deep disabled:opacity-50"
            >
              {submitting ? 'Generating Local Confirmation...' : `Place Demo Order — ${money(totals.total)}`}
            </button>
          </div>

          <aside className="h-fit space-y-4 rounded-2xl border border-line bg-cream p-6">
            <h2 className="font-display text-[1.35rem] font-bold text-ink">Basket ({cart.reduce((s, l) => s + l.qty, 0)})</h2>
            <ul className="divide-y divide-line text-[0.82rem]">
              {cart.map((l) => {
                const p = productById(l.id)
                if (!p) return null
                return (
                  <li key={`${l.id}:${l.variant}`} className="flex justify-between gap-2 py-2.5">
                    <span>
                      <strong>{p.name}</strong> ({l.variant}) × {l.qty}
                    </span>
                    <span className="font-bold tabular-nums">{money(linePrice(p, l.variant) * l.qty)}</span>
                  </li>
                )
              })}
            </ul>
            <dl className="space-y-1.5 border-t border-line pt-3 text-[0.84rem] tabular-nums">
              <div className="flex justify-between text-muted">
                <dt>Subtotal</dt>
                <dd className="font-semibold text-ink">{money(totals.subtotal)}</dd>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-botanical">
                  <dt>Discount</dt>
                  <dd className="font-semibold">-{money(totals.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <dt>Delivery ({area.name})</dt>
                <dd className="font-semibold text-ink">{totals.shipping === 0 ? '৳0' : money(totals.shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2 text-[1.05rem] font-bold text-ink">
                <dt>Total Estimate</dt>
                <dd>{money(totals.total)}</dd>
              </div>
            </dl>
          </aside>
        </form>
      </div>
    </main>
  )
}

/* ---------------------------------------------------------------- Order Confirmation */

export function ConfirmationView() {
  const { lastOrder } = useShop()

  if (!lastOrder) {
    return (
      <main id="main-content" className="shell py-20 text-center">
        <p className="eyebrow">Demo Summary</p>
        <h1 className="mt-2 font-display text-[2rem] font-bold text-ink">No recent demo order found.</h1>
        <a href={link('/shop')} className="mt-5 inline-block rounded-xl bg-botanical px-6 py-3 text-[0.82rem] font-bold text-pure-white">
          Browse Groceries
        </a>
      </main>
    )
  }

  return (
    <main id="main-content" className="border-b border-line bg-pure-white py-12 md:py-18">
      <div className="shell max-w-3xl rounded-2xl border border-line bg-soft-surface p-7 md:p-10">
        <span className="inline-block rounded-full bg-soft-mint px-3 py-1 text-[0.72rem] font-bold text-botanical">
          Local Demo Confirmation Only
        </span>
        <h1 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.75rem)] font-bold text-ink">
          Reference {lastOrder.id}
        </h1>
        <p className="mt-2.5 text-[0.94rem] leading-relaxed text-muted">
          Recorded locally on {lastOrder.createdAt} for <strong className="text-ink">{lastOrder.customer.name}</strong> ({lastOrder.areaName}). No actual order, payment, charge or courier dispatch was created.
        </p>

        <div className="mt-6 grid gap-3 rounded-xl border border-line bg-pure-white p-4 text-[0.82rem] sm:grid-cols-2">
          <div>
            <span className="eyebrow block">Sample Delivery Window</span>
            <p className="mt-1 font-semibold text-ink">{lastOrder.slotLabel}</p>
          </div>
          <div>
            <span className="eyebrow block">Demo Payment Selection</span>
            <p className="mt-1 font-semibold text-ink">{lastOrder.paymentMethod}</p>
          </div>
          <div className="sm:col-span-2">
            <span className="eyebrow block">Substitution Default</span>
            <p className="mt-1 text-ink">{SUB_PREF_LABELS[lastOrder.globalSubPref]}</p>
          </div>
        </div>

        <ul className="mt-6 divide-y divide-line border-y border-line text-[0.86rem]">
          {lastOrder.items.map((item) => (
            <li key={`${item.id}:${item.variant}`} className="flex justify-between gap-4 py-3">
              <span>
                <strong>{item.name}</strong> ({item.variant}) × {item.qty}
              </span>
              <span className="font-bold tabular-nums">{money(item.unitPrice * item.qty)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex justify-between text-[1.1rem] font-bold text-ink">
          <span>Simulated Total</span>
          <span className="tabular-nums">{money(lastOrder.total)}</span>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={link('/shop')} className="rounded-xl bg-botanical px-6 py-3 text-[0.82rem] font-bold text-pure-white">
            Continue Shopping
          </a>
          <a href={link('/weekly-shop')} className="rounded-xl border border-line bg-pure-white px-6 py-3 text-[0.82rem] font-bold text-ink">
            Explore Weekly Baskets
          </a>
        </div>
      </div>
    </main>
  )
}

export function AboutView() {
  return (
    <main id="main-content" className="border-b border-line bg-pure-white py-12 md:py-16">
      <div className="shell max-w-4xl space-y-10">
        <div>
          <p className="eyebrow">Modern Neighbourhood Grocery Concept</p>
          <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold text-ink">
            About DAILYDOSE
          </h1>
          <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">
            DAILYDOSE (“Good Things, Every Day.”) is a conceptual grocery platform created by DevEngine to model practical grocery UX: standardized pack &amp; unit pricing across 51 household products, fast card steppers, shoppable scaled recipes, custom shopping lists, Dhaka sample zone/slot previews, and honest global + per-item substitution choices.
          </p>
        </div>

        <div className="divide-y divide-line rounded-2xl border border-line bg-soft-surface px-6">
          {faq.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                <span>{f.q}</span>
                <span className="text-[1.15rem] text-botanical transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </main>
  )
}
