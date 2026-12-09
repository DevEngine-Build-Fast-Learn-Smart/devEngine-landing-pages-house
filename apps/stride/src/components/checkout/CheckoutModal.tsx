import { useState } from 'react'
import { money, sneakerById } from '../../data/catalog.ts'
import { bagTotals, useStore } from '../../hooks/useStore.tsx'
import type { DemoOrder, PaymentChoice } from '../../types/store.ts'
import { Icon } from '../ui/Icon.tsx'
import { Modal } from '../ui/Modal.tsx'

const CITIES = ['Dhaka', 'Chattogram', 'Sylhet', 'Rajshahi', 'Khulna', 'Barishal', 'Rangpur']
const PAYMENTS: Array<{ id: PaymentChoice; note: string }> = [
  { id: 'bKash', note: 'Sample mobile wallet option — no PIN or OTP collected' },
  { id: 'Nagad', note: 'Sample mobile wallet option — simulation only' },
  { id: 'Card', note: 'Illustrative preference — zero card numbers collected' },
  { id: 'Cash on Delivery', note: 'Pay-on-arrival demo choice across Bangladesh cities' },
]

function buildDemoOrder(opts: {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  payment: PaymentChoice
  bag: ReturnType<typeof useStore>['bag']
  totals: ReturnType<typeof bagTotals>
}): DemoOrder {
  const items = opts.bag
    .map((line) => {
      const s = sneakerById(line.productId)
      if (!s) return null
      return {
        name: s.name,
        sku: s.sku,
        colorName: line.colorName,
        size: line.size,
        qty: line.qty,
        unitPrice: s.price,
      }
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x))

  const hash = Array.from(opts.email + opts.phone).reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 17)
  const suffix = String((Math.abs(hash + opts.totals.subtotal) % 9000) + 1000)

  return {
    reference: `STR-DEMO-261209-${suffix}`,
    fullName: opts.fullName.trim(),
    email: opts.email.trim(),
    phone: opts.phone.trim(),
    address: opts.address.trim(),
    city: opts.city,
    payment: opts.payment,
    items,
    subtotal: opts.totals.subtotal,
    discount: opts.totals.discount,
    promoCode: opts.totals.promoCode,
    total: opts.totals.total,
    placedAt: 'Local Demo Receipt',
  }
}

export function CheckoutModal() {
  const { overlay, closeOverlay, openOverlay, bag, promoCode, clearBag, clearPromo, setLastOrder, lastOrder } =
    useStore()
  const open = overlay?.kind === 'checkout'

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('Dhaka')
  const [payment, setPayment] = useState<PaymentChoice>('bKash')
  const [error, setError] = useState<string | null>(null)
  const [confirmed, setConfirmed] = useState<DemoOrder | null>(null)

  const totals = bagTotals(bag, promoCode)

  const handleClose = () => {
    setConfirmed(null)
    setError(null)
    closeOverlay()
  }

  const submitOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !phone.trim() || !address.trim()) {
      setError('Please enter your sample name, valid email, phone, and delivery address.')
      return
    }
    setError(null)
    const demo = buildDemoOrder({
      fullName,
      email,
      phone,
      address,
      city,
      payment,
      bag,
      totals,
    })
    setLastOrder(demo)
    setConfirmed(demo)
    clearBag()
    clearPromo()
  }

  const receipt = confirmed ?? (bag.length === 0 ? lastOrder : null)

  return (
    <Modal
      open={open}
      onClose={handleClose}
      labelledBy="stride-checkout-title"
      className="m-auto w-[min(96vw,44rem)] overflow-hidden rounded-3xl border border-light-gray bg-pure-white p-0 text-stride-black"
    >
      <div className="max-h-[90dvh] overflow-y-auto p-6">
        <div className="flex items-start justify-between gap-4 border-b border-light-gray pb-4">
          <div>
            <p className="spec-label text-orange-ink">Non-Transactional Frontend Preview</p>
            <h2 id="stride-checkout-title" className="mt-1 font-display text-[1.45rem] font-extrabold">
              {receipt ? 'Demo Order Recorded' : 'Simulated Checkout'}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close checkout"
            onClick={handleClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-light-gray hover:border-stride-black"
          >
            <Icon.Close size={15} />
          </button>
        </div>

        {receipt ? (
          <div className="mt-5 space-y-5">
            <div className="rounded-2xl border border-stride-black/15 bg-off-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[0.86rem] font-bold text-orange-ink">Reference {receipt.reference}</p>
                <span className="rounded-full bg-stride-black px-3 py-0.5 font-mono text-[0.68rem] text-pure-white">
                  Simulated Only
                </span>
              </div>
              <p className="mt-2 text-[0.84rem] text-warm-gray">
                Recorded locally for <strong>{receipt.fullName}</strong> ({receipt.city}, Bangladesh) via{' '}
                <strong>{receipt.payment}</strong> demo option. No real order, payment, or courier dispatch occurred.
              </p>
            </div>

            <div className="divide-y divide-light-gray rounded-2xl border border-light-gray bg-pure-white px-4">
              {receipt.items.map((row) => (
                <div key={`${row.sku}-${row.size}-${row.colorName}`} className="flex justify-between py-3 text-[0.84rem]">
                  <div>
                    <p className="font-display font-bold">{row.name}</p>
                    <p className="font-mono text-[0.72rem] text-warm-gray">
                      {row.size} · {row.colorName} × {row.qty}
                    </p>
                  </div>
                  <span className="font-mono font-semibold">{money(row.unitPrice * row.qty)}</span>
                </div>
              ))}
              <div className="flex justify-between py-3 font-mono text-[0.95rem] font-bold">
                <span>Demo Order Total</span>
                <span>{money(receipt.total)}</span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleClose}
                className="stride-btn rounded-full bg-stride-black px-6 py-2.5 text-[0.82rem] font-semibold text-pure-white hover:bg-orange-ink"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submitOrder} className="mt-5 space-y-4" noValidate>
            <p className="rounded-xl bg-pale-cream px-3.5 py-2.5 text-[0.76rem] text-stride-black">
              This is a browser demonstration only. No card numbers, CVVs, PINs, or payment OTPs are ever collected.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="chk-name" className="block text-[0.76rem] font-semibold">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nadia Rahman"
                  className="mt-1 w-full rounded-xl border border-light-gray bg-off-white px-3.5 py-2 text-[0.85rem]"
                />
              </div>
              <div>
                <label htmlFor="chk-email" className="block text-[0.76rem] font-semibold">
                  Email *
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nadia@example.com"
                  className="mt-1 w-full rounded-xl border border-light-gray bg-off-white px-3.5 py-2 text-[0.85rem]"
                />
              </div>
              <div>
                <label htmlFor="chk-phone" className="block text-[0.76rem] font-semibold">
                  Phone *
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 1700-000000"
                  className="mt-1 w-full rounded-xl border border-light-gray bg-off-white px-3.5 py-2 text-[0.85rem]"
                />
              </div>
              <div>
                <label htmlFor="chk-city" className="block text-[0.76rem] font-semibold">
                  City (Bangladesh Sample)
                </label>
                <select
                  id="chk-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-light-gray bg-off-white px-3.5 py-2 text-[0.85rem]"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="chk-address" className="block text-[0.76rem] font-semibold">
                Delivery Address *
              </label>
              <input
                id="chk-address"
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House 14, Road 6, Dhanmondi, Dhaka"
                className="mt-1 w-full rounded-xl border border-light-gray bg-off-white px-3.5 py-2 text-[0.85rem]"
              />
            </div>

            <div>
              <p className="text-[0.76rem] font-semibold">Sample Payment Method</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {PAYMENTS.map((p) => {
                  const active = payment === p.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPayment(p.id)}
                      className={`rounded-xl border p-3 text-left transition-colors ${
                        active ? 'border-stride-black bg-off-white ring-1 ring-stride-black' : 'border-light-gray'
                      }`}
                    >
                      <p className="font-display text-[0.88rem] font-bold">{p.id}</p>
                      <p className="mt-0.5 text-[0.7rem] text-warm-gray">{p.note}</p>
                    </button>
                  )
                })}
              </div>
            </div>

            {error && (
              <p role="alert" className="text-[0.78rem] font-semibold text-orange-ink">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-light-gray pt-4">
              <button
                type="button"
                onClick={() => openOverlay({ kind: 'bag' })}
                className="text-[0.8rem] font-semibold text-warm-gray hover:text-stride-black"
              >
                ← Back to Bag
              </button>
              <button
                type="submit"
                className="stride-btn rounded-full bg-stride-black px-6 py-3 text-[0.82rem] font-bold text-pure-white hover:bg-orange-ink"
              >
                Complete Simulated Order · {money(totals.total)}
              </button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  )
}
