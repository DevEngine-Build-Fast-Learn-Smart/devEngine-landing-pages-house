import { useRef, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Modal } from '../components/Modal.tsx'
import { describe, formatBDT, productById } from '../data/catalog.ts'
import { demoReference, lineKey, linePrice, useShop, type CartLine } from '../lib/shop.tsx'

const PAYMENTS = ['bKash', 'Nagad', 'Card', 'Cash on Delivery'] as const
type Payment = (typeof PAYMENTS)[number]
type Fields = { name: string; email: string; phone: string; address: string; city: string }
const EMPTY: Fields = { name: '', email: '', phone: '', address: '', city: '' }
const DELIVERY = 80

function validate(f: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {}
  if (f.name.trim().length < 2) errors.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) errors.email = 'Enter an email address like name@example.com.'
  if (!/^(?:\+?880|0)1[3-9]\d{8}$/.test(f.phone.replace(/[\s-]/g, '')))
    errors.phone = 'Enter a Bangladeshi mobile number, for example 01712 345678.'
  if (f.address.trim().length < 6) errors.address = 'Enter a delivery address.'
  if (f.city.trim().length < 2) errors.city = 'Enter your city.'
  return errors
}

function summaryMeta(l: CartLine) {
  const p = productById(l.id)
  if (!p) return ''
  return [describe(p, l), l.text ? `Cover text (preview): “${l.text}”` : ''].filter(Boolean).join(' · ')
}

type Placed = { reference: string; lines: CartLine[]; subtotal: number; total: number; payment: Payment; name: string }

function Field({
  id,
  label,
  error,
  ...input
}: { id: keyof Fields; label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="field">
      <label htmlFor={`co-${id}`} className="field-label">
        {label}
      </label>
      <input
        id={`co-${id}`}
        name={id}
        className="input"
        aria-invalid={!!error}
        aria-describedby={error ? `co-${id}-error` : undefined}
        {...input}
      />
      {error && (
        <p id={`co-${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

function CheckoutBody() {
  const { cart, subtotal, clear, close } = useShop()
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [payment, setPayment] = useState<Payment>('bKash')
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [placed, setPlaced] = useState<Placed | null>(null)
  const busy = useRef(false)
  const summaryRef = useRef<HTMLDivElement>(null)

  const set = (key: keyof Fields) => (e: ChangeEvent<HTMLInputElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }))
    if (errors[key]) setErrors((x) => ({ ...x, [key]: undefined }))
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (busy.current) return
    const found = validate(fields)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`co-${first}`)?.focus()
      return
    }
    busy.current = true
    setSubmitting(true)
    window.setTimeout(() => {
      setPlaced({ reference: demoReference(), lines: cart, subtotal, total: subtotal + DELIVERY, payment, name: fields.name.trim() })
      clear()
      setSubmitting(false)
      window.requestAnimationFrame(() => summaryRef.current?.focus())
    }, 900)
  }

  if (placed) {
    return (
      <div className="checkout-done" ref={summaryRef} tabIndex={-1} aria-labelledby="checkout-title">
        <span className="checkout-done__icon">
          <Icon name="check" className="size-7" />
        </span>
        <h2 id="checkout-title" className="display-3">
          Thank you, {placed.name.split(' ')[0]}.
        </h2>
        <p className="mt-2">
          Demo order reference <strong className="mono">{placed.reference}</strong>
        </p>
        <p className="notice">
          This is a demonstration. No real order was placed, no payment was taken and nothing will be delivered.
        </p>
        <ul className="summary">
          {placed.lines.map((l) => (
            <li key={lineKey(l)}>
              <span>
                {productById(l.id)?.name} <span className="text-muted">× {l.qty}</span>
                <span className="summary__meta">{summaryMeta(l)}</span>
              </span>
              <span className="mono">{formatBDT(linePrice(l) * l.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="totals">
          <div>
            <dt>Payment (demo selection)</dt>
            <dd>{placed.payment}</dd>
          </div>
          <div>
            <dt>Total</dt>
            <dd className="mono">{formatBDT(placed.total)}</dd>
          </div>
        </dl>
        <button type="button" className="btn btn--ink mt-6 w-full" onClick={close}>
          Back to the shop
        </button>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-done">
        <h2 id="checkout-title" className="display-3">
          Your bag is empty
        </h2>
        <p className="mt-3">Add a notebook, planner or pen before checking out.</p>
        <button type="button" className="btn btn--ink mt-6" onClick={close}>
          Back to the shop
        </button>
      </div>
    )
  }

  return (
    <form className="checkout" onSubmit={submit} noValidate>
      <div className="checkout__form">
        <h2 id="checkout-title" className="display-3">
          Checkout
        </h2>
        <p className="notice">
          Demonstration checkout. No order, payment or delivery is created, and no card number, OTP or PIN is ever
          requested.
        </p>
        <div className="checkout__grid">
          <Field id="name" label="Full name" autoComplete="name" value={fields.name} onChange={set('name')} error={errors.name} />
          <Field id="email" label="Email" type="email" autoComplete="email" value={fields.email} onChange={set('email')} error={errors.email} />
          <Field
            id="phone"
            label="Mobile number"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={fields.phone}
            onChange={set('phone')}
            error={errors.phone}
          />
          <Field id="city" label="City" autoComplete="address-level2" value={fields.city} onChange={set('city')} error={errors.city} />
          <div className="sm:col-span-2">
            <Field
              id="address"
              label="Delivery address"
              autoComplete="street-address"
              value={fields.address}
              onChange={set('address')}
              error={errors.address}
            />
          </div>
          <div className="field">
            <label htmlFor="co-country" className="field-label">
              Country
            </label>
            <select id="co-country" className="input" defaultValue="Bangladesh">
              <option>Bangladesh</option>
            </select>
          </div>
        </div>
        <fieldset className="opts mt-6">
          <legend className="field-label">Payment method (demo selection)</legend>
          <div className="pay">
            {PAYMENTS.map((p) => (
              <label key={p} className="opt opt--block">
                <input type="radio" name="payment" value={p} checked={payment === p} onChange={() => setPayment(p)} />
                <span>{p}</span>
              </label>
            ))}
          </div>
          <p className="field-hint">
            {payment === 'Cash on Delivery'
              ? 'You would pay on delivery. In this demo nothing is delivered.'
              : `In a live store you would be redirected to ${payment} to pay securely. Here, nothing is charged.`}
          </p>
        </fieldset>
      </div>

      <aside className="checkout__summary" aria-label="Order summary">
        <h3 className="field-label">Order summary</h3>
        <ul className="summary">
          {cart.map((l) => (
            <li key={lineKey(l)}>
              <span>
                {productById(l.id)?.name} <span className="text-muted">× {l.qty}</span>
                <span className="summary__meta">{summaryMeta(l)}</span>
              </span>
              <span className="mono">{formatBDT(linePrice(l) * l.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="totals">
          <div>
            <dt>Subtotal</dt>
            <dd className="mono">{formatBDT(subtotal)}</dd>
          </div>
          <div>
            <dt>Delivery (demo flat rate)</dt>
            <dd className="mono">{formatBDT(DELIVERY)}</dd>
          </div>
          <div className="totals__grand">
            <dt>Total</dt>
            <dd className="mono">{formatBDT(subtotal + DELIVERY)}</dd>
          </div>
        </dl>
        <button type="submit" className="btn btn--ink w-full" disabled={submitting} aria-disabled={submitting}>
          {submitting ? 'Placing demo order…' : 'Place demo order'}
        </button>
        <button type="button" className="text-link mt-3" onClick={close}>
          Cancel
        </button>
      </aside>
    </form>
  )
}

export function Checkout() {
  const { dialog, close } = useShop()
  const isOpen = dialog?.type === 'checkout'
  return (
    <Modal open={isOpen} onClose={close} labelledBy="checkout-title" className="dialog--wide">
      <button type="button" className="dialog__close icon-btn" aria-label="Close checkout" onClick={close}>
        <Icon name="close" />
      </button>
      <CheckoutBody />
    </Modal>
  )
}
