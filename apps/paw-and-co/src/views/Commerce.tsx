import { useState } from 'react'
import { money, productById, variantOf } from '../data/catalog.ts'
import { editorialImage, productPhoto } from '../data/images.ts'
import { areaById, DELIVERY_AREAS, DELIVERY_SLOTS, slotDateLabel, type DeliveryAreaId } from '../lib/areas.ts'
import { link, navigate } from '../lib/router.ts'
import {
  bagTotals,
  createDemoOrderId,
  isKnownPromo,
  linePrice,
  promoNote,
  type DemoOrder,
  useShop,
} from '../lib/shop.tsx'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'

/* ---------------------------------------------------------------- Wishlist */

export function WishlistView() {
  const { wishlist, toggleWishlist, clearWishlist, add } = useShop()
  const resolved = wishlist
    .map((w) => {
      const p = productById(w.id)
      return p ? { p, v: variantOf(p, w.variant) } : null
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x))

  return (
    <main id="main-content" className="border-b border-line bg-warm-milk py-10 md:py-14">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow">Saved Favorites</p>
            <h1 className="mt-1 font-display text-[clamp(2rem,4vw,2.9rem)] font-bold text-deep-ink">
              Wishlist ({resolved.length})
            </h1>
          </div>
          {resolved.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="rounded-xl border border-line bg-soft-ivory px-4 py-2 text-[0.78rem] font-semibold text-muted hover:text-deep-ink"
            >
              Clear Wishlist
            </button>
          )}
        </div>

        {resolved.length === 0 ? (
          <div className="mt-8 grid items-center gap-6 overflow-hidden rounded-3xl border border-line bg-soft-ivory p-8 md:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="font-display text-[1.5rem] font-bold text-deep-ink">Your pet wishlist is waiting.</p>
              <p className="mt-2 max-w-md text-[0.9rem] text-muted">
                Tap the heart icon on any dog or cat food bag, collar, toy or cozy bed to collect favorites here across sessions.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a href={link('/dogs')} className="rounded-xl bg-deep-ink px-5 py-2.5 text-[0.8rem] font-bold text-soft-ivory">
                  Browse Dog Favorites
                </a>
                <a href={link('/cats')} className="rounded-xl border border-line bg-warm-milk px-5 py-2.5 text-[0.8rem] font-bold text-deep-ink">
                  Browse Cat Favorites
                </a>
              </div>
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line">
              <Picture
                image={editorialImage('ed-home-space', 'Relaxed dog resting comfortably indoors')}
                sizes="420px"
                className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              />
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {resolved.map(({ p, v }) => (
              <article key={p.id} className="flex flex-col justify-between rounded-2xl border border-line bg-soft-ivory p-4">
                <div>
                  <a href={link(`/product/${p.slug}`)} className="block aspect-[4/3] overflow-hidden rounded-xl bg-light-surface">
                    <Picture
                      image={productPhoto(p.slug, p.name)}
                      sizes="300px"
                      className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                    />
                  </a>
                  <p className="mt-3 text-[0.71rem] font-bold text-coral-ink">
                    {p.petType} · {v.label}
                  </p>
                  <h2 className="mt-1 font-display text-[1.15rem] font-bold text-deep-ink">{p.name}</h2>
                  <p className="text-[0.76rem] text-muted">{p.subtitle}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                  <span className="font-bold tabular-nums">{money(v.price)}</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => add(p, v.label, 1)}
                      className="rounded-xl bg-deep-ink px-3 py-1.5 text-[0.74rem] font-semibold text-soft-ivory hover:bg-coral-ink"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(p)}
                      className="rounded-xl border border-line px-2.5 py-1.5 text-[0.72rem] text-muted hover:text-deep-ink"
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

/* ---------------------------------------------------------------- Full Cart Page */

export function CartView() {
  const {
    cart,
    savedLater,
    areaId,
    slotId,
    promoCode,
    setQty,
    changeLineVariant,
    removeLine,
    clearCart,
    moveLineToSavedLater,
    restoreSavedLater,
    removeSavedLater,
    setAreaId,
    setSlotId,
    applyPromo,
    clearPromo,
  } = useShop()

  const [promoInput, setPromoInput] = useState(promoCode)
  const [promoStatus, setPromoStatus] = useState<string | null>(null)
  const totals = bagTotals(cart, promoCode, areaId)
  const area = areaById(areaId)

  return (
    <main id="main-content" className="border-b border-line bg-warm-milk py-10 md:py-14">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow">Basket, Dhaka Zone &amp; Promo Preview</p>
            <h1 className="mt-1 font-display text-[clamp(2rem,4vw,2.9rem)] font-bold text-deep-ink">
              Shopping Bag ({cart.reduce((s, l) => s + l.qty, 0)})
            </h1>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="rounded-xl border border-line bg-soft-ivory px-4 py-2 text-[0.76rem] font-semibold text-muted hover:text-deep-ink"
            >
              Empty Bag
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-line bg-soft-ivory p-10 text-center">
            <p className="font-display text-[1.45rem] font-bold text-deep-ink">Your pet shopping bag is empty.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a href={link('/shop')} className="rounded-xl bg-deep-ink px-6 py-3 text-[0.82rem] font-bold text-soft-ivory">
                Explore All Products
              </a>
              <a href={link('/pet-finder')} className="rounded-xl border border-line bg-warm-milk px-6 py-3 text-[0.82rem] font-bold text-deep-ink">
                Try Pet Finder
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
            <div className="space-y-6">
              <div className="divide-y divide-line rounded-3xl border border-line bg-soft-ivory px-5">
                {cart.map((line) => {
                  const p = productById(line.id)
                  if (!p) return null
                  const v = variantOf(p, line.variant)
                  return (
                    <div key={`${line.id}:${line.variant}`} className="flex flex-wrap items-center gap-4 py-4">
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-2xl border border-line bg-light-surface">
                        <Picture
                          image={productPhoto(p.slug, p.name)}
                          sizes="120px"
                          className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                        />
                      </div>

                      <div className="min-w-[12rem] flex-1">
                        <a href={link(`/product/${p.slug}`)} className="font-bold text-deep-ink hover:text-coral-ink">
                          {p.name}
                        </a>
                        <p className="text-[0.75rem] text-muted">
                          {p.petType} · {money(v.price)} each
                        </p>
                        <div className="mt-2">
                          <select
                            aria-label={`Option for ${p.name}`}
                            value={line.variant}
                            onChange={(e) => changeLineVariant(line.id, line.variant, e.target.value)}
                            className="rounded-xl border border-line bg-warm-milk px-2.5 py-1 text-[0.74rem] font-medium"
                          >
                            {p.variants.map((opt) => (
                              <option key={opt.label} value={opt.label}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="inline-flex h-8 items-center overflow-hidden rounded-xl border border-line bg-warm-milk">
                          <button
                            type="button"
                            aria-label={`Decrease ${p.name} quantity`}
                            onClick={() => setQty(line.id, line.variant, line.qty - 1)}
                            className="flex h-full w-8 items-center justify-center hover:bg-soft-peach"
                          >
                            <Icon.Minus size={12} />
                          </button>
                          <span className="w-7 text-center text-[0.8rem] font-bold tabular-nums">{line.qty}</span>
                          <button
                            type="button"
                            aria-label={`Increase ${p.name} quantity`}
                            onClick={() => setQty(line.id, line.variant, line.qty + 1)}
                            className="flex h-full w-8 items-center justify-center hover:bg-soft-peach"
                          >
                            <Icon.Plus size={12} />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="font-bold tabular-nums">{money(linePrice(line))}</p>
                          <div className="mt-1 flex gap-2 text-[0.7rem] text-muted">
                            <button
                              type="button"
                              onClick={() => moveLineToSavedLater(line.id, line.variant)}
                              className="hover:text-deep-ink"
                            >
                              Save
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

              {savedLater.length > 0 && (
                <div className="rounded-3xl border border-line bg-soft-ivory p-5">
                  <p className="eyebrow">Saved for Later ({savedLater.length})</p>
                  <div className="mt-3 divide-y divide-line">
                    {savedLater.map((s) => {
                      const p = productById(s.id)
                      if (!p) return null
                      return (
                        <div key={`${s.id}:${s.variant}`} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                          <span className="text-[0.84rem] font-semibold">
                            {p.name} · <span className="font-normal text-muted">{s.variant}</span>
                          </span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => restoreSavedLater(s.id, s.variant)}
                              className="rounded-xl bg-deep-ink px-3 py-1 text-[0.74rem] font-semibold text-soft-ivory"
                            >
                              Move to Bag
                            </button>
                            <button
                              type="button"
                              onClick={() => removeSavedLater(s.id, s.variant)}
                              className="text-[0.74rem] text-muted hover:text-coral-ink"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary Column */}
            <aside className="space-y-4 rounded-3xl border border-line bg-soft-ivory p-6 self-start">
              <h2 className="font-display text-[1.4rem] font-bold">Order Summary (Demo)</h2>

              <div>
                <label htmlFor="paw-cart-area" className="block text-[0.75rem] font-bold">
                  Sample Delivery Area
                </label>
                <select
                  id="paw-cart-area"
                  value={areaId}
                  onChange={(e) => setAreaId(e.target.value as DeliveryAreaId)}
                  className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.8rem]"
                >
                  {DELIVERY_AREAS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}, {a.city}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-[0.72rem] text-muted">{area.note}</p>
              </div>

              <div>
                <label htmlFor="paw-cart-slot" className="block text-[0.75rem] font-bold">
                  Sample Window
                </label>
                <select
                  id="paw-cart-slot"
                  value={slotId}
                  onChange={(e) => setSlotId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.8rem]"
                >
                  {DELIVERY_SLOTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {slotDateLabel(s.dayOffset)} · {s.label} ({s.hours})
                    </option>
                  ))}
                </select>
              </div>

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
                  placeholder="Promo: PAW10 or HAPPY5"
                  className="min-w-0 flex-1 rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.8rem]"
                />
                <button type="submit" className="rounded-xl border border-line px-3.5 py-2 text-[0.76rem] font-bold hover:border-coral-ink">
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
                    className="text-[0.72rem] text-muted"
                  >
                    Clear
                  </button>
                )}
              </form>
              {(promoStatus || promoCode) && (
                <p className={`text-[0.74rem] font-medium ${isKnownPromo(promoCode || promoInput) ? 'text-meadow-ink' : 'text-coral-ink'}`}>
                  {promoStatus ?? promoNote(promoCode, totals.subtotal)}
                </p>
              )}

              <div className="space-y-1.5 border-t border-line pt-4 text-[0.85rem] tabular-nums">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span>{money(totals.subtotal)}</span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between font-semibold text-meadow-ink">
                    <span>Demo Promo ({promoCode})</span>
                    <span>−{money(totals.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted">
                  <span>Sample Courier</span>
                  <span>{totals.shipping === 0 ? 'Free' : money(totals.shipping)}</span>
                </div>
                <div className="flex justify-between border-t border-line pt-2.5 font-display text-[1.18rem] font-bold text-deep-ink">
                  <span>Total</span>
                  <span>{money(totals.total)}</span>
                </div>
              </div>

              <a
                href={link('/checkout')}
                className="btn-spring block w-full rounded-xl bg-deep-ink py-3 text-center text-[0.84rem] font-bold text-soft-ivory hover:bg-coral-ink"
              >
                Proceed to Simulated Checkout
              </a>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}

/* ---------------------------------------------------------------- Simulated Checkout */

export function CheckoutView() {
  const { cart, areaId, slotId, promoCode, setAreaId, setSlotId, placeDemoOrder } = useShop()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('Dhaka')
  const [postal, setPostal] = useState('1209')
  const [country, setCountry] = useState('Bangladesh')
  const [payment, setPayment] = useState<DemoOrder['paymentMethod']>('bKash')
  const [submitting, setSubmitting] = useState(false)
  const [err, setErr] = useState('')

  const area = areaById(areaId)
  const slot = DELIVERY_SLOTS.find((s) => s.id === slotId) ?? DELIVERY_SLOTS[0]
  const totals = bagTotals(cart, promoCode, areaId)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return
    if (cart.length === 0) {
      setErr('Your bag is empty—add sample pet items first.')
      return
    }
    if (!area.supported) {
      setErr('Selected demo zone is unsupported. Switch back to a Dhaka sample neighborhood.')
      return
    }
    if (!name.trim() || !address.trim()) {
      setErr('Please fill in your full name and street address.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErr('Please enter a valid sample email address.')
      return
    }
    if (!/^(?:\+?880|0)?1[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ''))) {
      setErr('Enter a valid sample Bangladesh mobile format (e.g. 01711-000000).')
      return
    }

    setErr('')
    setSubmitting(true)
    const order: DemoOrder = {
      id: createDemoOrderId(),
      createdAt: new Date().toLocaleString('en-US'),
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
      slotLabel: `${slotDateLabel(slot.dayOffset)} · ${slot.label} (${slot.hours})`,
      paymentMethod: payment,
      items: cart.map((line) => {
        const p = productById(line.id)!
        const v = variantOf(p, line.variant)
        return {
          id: p.id,
          name: p.name,
          petType: p.petType,
          variant: v.label,
          qty: line.qty,
          unitPrice: v.price,
        }
      }),
      promoCode,
      ...totals,
    }
    placeDemoOrder(order)
    navigate('/order-confirmation')
  }

  return (
    <main id="main-content" className="border-b border-line bg-warm-milk py-10 md:py-14">
      <div className="shell max-w-5xl">
        <div className="border-b border-line pb-5">
          <p className="eyebrow">Frontend Demonstration Checkout Only</p>
          <h1 className="mt-1 font-display text-[clamp(2rem,4vw,2.8rem)] font-bold text-deep-ink">Simulated Checkout</h1>
          <p className="mt-1.5 text-[0.86rem] text-muted">
            Zero card numbers, CVVs, PINs, OTPs or live courier charges are collected or processed.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6 rounded-3xl border border-line bg-soft-ivory p-6">
            <h2 className="font-display text-[1.25rem] font-bold">Contact &amp; Address (Demo Fields)</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="chk-name" className="block text-[0.76rem] font-bold">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3.5 py-2 text-[0.86rem]"
                />
              </div>

              <div>
                <label htmlFor="chk-email" className="block text-[0.76rem] font-bold">
                  Email *
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3.5 py-2 text-[0.86rem]"
                />
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-[0.76rem] font-bold">
                  Sample Phone (Bangladesh) *
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  placeholder="01711-000000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3.5 py-2 text-[0.86rem]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="chk-addr" className="block text-[0.76rem] font-bold">
                  Street Address *
                </label>
                <input
                  id="chk-addr"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3.5 py-2 text-[0.86rem]"
                />
              </div>

              <div>
                <label htmlFor="chk-area" className="block text-[0.76rem] font-bold">
                  Sample Zone
                </label>
                <select
                  id="chk-area"
                  value={areaId}
                  onChange={(e) => setAreaId(e.target.value as DeliveryAreaId)}
                  className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.84rem]"
                >
                  {DELIVERY_AREAS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}, {a.city}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="chk-slot" className="block text-[0.76rem] font-bold">
                  Sample Time Slot
                </label>
                <select
                  id="chk-slot"
                  value={slotId}
                  onChange={(e) => setSlotId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.84rem]"
                >
                  {DELIVERY_SLOTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {slotDateLabel(s.dayOffset)} · {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="chk-city" className="block text-[0.76rem] font-bold">
                  City
                </label>
                <input
                  id="chk-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3.5 py-2 text-[0.84rem]"
                />
              </div>

              <div>
                <label htmlFor="chk-postal" className="block text-[0.76rem] font-bold">
                  Postal Code &amp; Country
                </label>
                <div className="mt-1 grid grid-cols-2 gap-2">
                  <input
                    id="chk-postal"
                    value={postal}
                    onChange={(e) => setPostal(e.target.value)}
                    className="rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.84rem]"
                  />
                  <input
                    aria-label="Country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.84rem]"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-line pt-5">
              <p className="eyebrow">Visual Payment Demonstration Method</p>
              <p className="mt-1 text-[0.74rem] text-muted">
                Choose a display option only—no live gateway or credentials requested.
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {(['bKash', 'Nagad', 'Card', 'Cash on Delivery'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPayment(m)}
                    className={`rounded-xl border px-3 py-2.5 text-[0.78rem] font-bold transition-colors ${
                      payment === m
                        ? 'border-deep-ink bg-deep-ink text-soft-ivory'
                        : 'border-line bg-warm-milk text-deep-ink hover:border-coral-ink'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {err && (
              <p role="alert" className="rounded-xl border border-coral bg-soft-peach px-4 py-2.5 text-[0.8rem] font-semibold text-coral-ink">
                {err}
              </p>
            )}
          </div>

          <aside className="space-y-4 rounded-3xl border border-line bg-soft-ivory p-6 self-start">
            <h2 className="font-display text-[1.25rem] font-bold">Bag Review ({cart.length})</h2>
            <ul className="divide-y divide-line text-[0.8rem]">
              {cart.map((line) => {
                const p = productById(line.id)
                if (!p) return null
                const v = variantOf(p, line.variant)
                return (
                  <li key={`${line.id}:${line.variant}`} className="flex justify-between gap-2 py-2">
                    <span>
                      <strong>{p.name}</strong> ({v.label}) × {line.qty}
                    </span>
                    <span className="font-bold tabular-nums">{money(v.price * line.qty)}</span>
                  </li>
                )
              })}
            </ul>

            <div className="space-y-1.5 border-t border-line pt-4 text-[0.82rem] tabular-nums">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span>{money(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-meadow-ink">
                  <span>Discount</span>
                  <span>−{money(totals.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <span>Sample Courier</span>
                <span>{totals.shipping === 0 ? 'Free' : money(totals.shipping)}</span>
              </div>
              <div className="flex justify-between border-t border-line pt-2 font-display text-[1.15rem] font-bold">
                <span>Simulated Total</span>
                <span>{money(totals.total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-spring w-full rounded-xl bg-deep-ink py-3.5 text-[0.84rem] font-bold text-soft-ivory hover:bg-coral-ink disabled:opacity-50"
            >
              {submitting ? 'Generating Local Confirmation...' : 'Submit Demo Order'}
            </button>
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
        <h1 className="font-display text-[2rem] font-bold">No demo order generated yet</h1>
        <a href={link('/shop')} className="mt-5 inline-block rounded-xl bg-deep-ink px-6 py-3 text-[0.82rem] font-bold text-soft-ivory">
          Explore Products
        </a>
      </main>
    )
  }

  return (
    <main id="main-content" className="border-b border-line bg-warm-milk py-12 md:py-16">
      <div className="shell max-w-3xl">
        <div className="rounded-3xl border border-line bg-soft-ivory p-7 md:p-9">
          <span className="inline-block rounded-full bg-butter px-3.5 py-1 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-deep-ink">
            Simulated Preview Receipt
          </span>
          <h1 className="mt-3 font-display text-[clamp(1.75rem,3.6vw,2.4rem)] font-bold text-deep-ink">
            Reference {lastOrder.id}
          </h1>
          <p className="mt-2 text-[0.9rem] text-muted">
            Notice: No real payment, invoice or courier order was created. Stored locally for frontend preview inspection only.
          </p>

          <dl className="mt-6 grid gap-4 border-y border-line py-5 text-[0.84rem] sm:grid-cols-2">
            <div>
              <dt className="font-bold text-muted">Customer (Demo)</dt>
              <dd>{lastOrder.customer.name} · {lastOrder.customer.phone}</dd>
            </div>
            <div>
              <dt className="font-bold text-muted">Area &amp; Slot</dt>
              <dd>{lastOrder.areaName} — {lastOrder.slotLabel}</dd>
            </div>
            <div>
              <dt className="font-bold text-muted">Display Payment</dt>
              <dd>{lastOrder.paymentMethod}</dd>
            </div>
            <div>
              <dt className="font-bold text-muted">Total Amount (Simulated)</dt>
              <dd className="font-bold tabular-nums">{money(lastOrder.total)}</dd>
            </div>
          </dl>

          <ul className="mt-5 divide-y divide-line text-[0.84rem]">
            {lastOrder.items.map((i) => (
              <li key={`${i.id}:${i.variant}`} className="flex justify-between py-2.5">
                <span>
                  <strong>{i.name}</strong> ({i.variant}) × {i.qty}
                </span>
                <span className="font-bold tabular-nums">{money(i.unitPrice * i.qty)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href={link('/shop')} className="rounded-xl bg-deep-ink px-5 py-2.5 text-[0.8rem] font-bold text-soft-ivory">
              Continue Browsing
            </a>
            <a href={link('/')} className="rounded-xl border border-line px-5 py-2.5 text-[0.8rem] font-semibold">
              Back Home
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
