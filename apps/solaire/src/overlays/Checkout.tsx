import { useRef, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Modal } from '../components/Modal.tsx'
import { describe, formatBDT, productById } from '../data/catalog.ts'
import { demoReference, lineKey, linePrice, useShop, type CartLine } from '../lib/shop.tsx'

type Fields = { name: string; email: string; phone: string; address: string }
const EMPTY: Fields = { name: '', email: '', phone: '', address: '' }
/** Illustrative flat shipping for the demo total. Not a real rate. */
export const SHIPPING = 150
export const DEMO_MESSAGE = 'Demo checkout only. No actual order or payment has been processed.'

function validate(f: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {}
  if (f.name.trim().length < 2) errors.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) errors.email = 'Enter an email address like name@example.com.'
  const digits = f.phone.replace(/\D/g, '')
  if (!/^\+?[\d\s()-]+$/.test(f.phone.trim()) || digits.length < 8 || digits.length > 15)
    errors.phone = 'Enter a contact number, for example 01712 345678.'
  if (f.address.trim().length < 6) errors.address = 'Enter a delivery address.'
  return errors
}

const meta = (l: CartLine) => {
  const p = productById(l.id)
  return p ? describe(p, l) : ''
}

type Placed = { reference: string; lines: CartLine[]; subtotal: number; total: number; name: string }

function Field({ id, label, error, ...input }: { id: keyof Fields; label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="field">
      <label htmlFor={`co-${id}`} className="field-label">{label}</label>
      <input id={`co-${id}`} name={id} className="input" aria-invalid={!!error} aria-describedby={error ? `co-${id}-error` : undefined} {...input} />
      {error && <p id={`co-${id}-error`} className="field-error">{error}</p>}
    </div>
  )
}

function Summary({ lines }: { lines: CartLine[] }) {
  return (
    <ul className="summary">
      {lines.map((l) => (
        <li key={lineKey(l)}>
          <span>
            {productById(l.id)?.code} <span className="text-muted">× {l.qty}</span>
            <span className="summary__meta">{meta(l)}</span>
          </span>
          <span className="mono">{formatBDT(linePrice(l) * l.qty)}</span>
        </li>
      ))}
    </ul>
  )
}

function CheckoutBody() {
  const { cart, subtotal, count, clear, close } = useShop()
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [placed, setPlaced] = useState<Placed | null>(null)
  const busy = useRef(false)
  const doneRef = useRef<HTMLDivElement>(null)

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
    // Nothing is transmitted: the "order" exists only in this component's state.
    window.setTimeout(() => {
      setPlaced({ reference: demoReference(), lines: cart, subtotal, total: subtotal + SHIPPING, name: fields.name.trim() })
      clear()
      setSubmitting(false)
      window.requestAnimationFrame(() => doneRef.current?.focus())
    }, 800)
  }

  if (placed) {
    return (
      <div className="checkout-done" ref={doneRef} tabIndex={-1} aria-labelledby="checkout-title">
        <span className="checkout-done__icon"><Icon name="check" className="size-7" /></span>
        <h2 id="checkout-title" className="display-3">Thank you, {placed.name.split(' ')[0]}.</h2>
        <p className="notice notice--strong" role="status">{DEMO_MESSAGE}</p>
        <p className="mt-2 text-sm">Demo reference <strong className="mono">{placed.reference}</strong></p>
        <Summary lines={placed.lines} />
        <dl className="totals">
          <div><dt>Subtotal</dt><dd className="mono">{formatBDT(placed.subtotal)}</dd></div>
          <div><dt>Shipping (illustrative)</dt><dd className="mono">{formatBDT(SHIPPING)}</dd></div>
          <div className="totals__grand"><dt>Demo total</dt><dd className="mono">{formatBDT(placed.total)}</dd></div>
        </dl>
        <button type="button" className="btn btn--ink mt-6 w-full" onClick={close}>Back to the collection</button>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-done">
        <h2 id="checkout-title" className="display-3">Your bag is empty</h2>
        <p className="mt-3">Add a frame before checking out.</p>
        <button type="button" className="btn btn--ink mt-6" onClick={close}>Back to the collection</button>
      </div>
    )
  }

  return (
    <form className="checkout" onSubmit={submit} noValidate>
      <div className="checkout__form">
        <h2 id="checkout-title" className="display-3">Checkout</h2>
        <p className="notice">
          Demonstration checkout. Nothing you type leaves this page: no order, payment or delivery is created, and no
          card number, CVV, PIN or OTP is ever requested.
        </p>
        <div className="checkout__grid">
          <Field id="name" label="Full name" autoComplete="name" value={fields.name} onChange={set('name')} error={errors.name} />
          <Field id="email" label="Email" type="email" autoComplete="email" value={fields.email} onChange={set('email')} error={errors.email} />
          <Field id="phone" label="Contact number" type="tel" autoComplete="tel" inputMode="tel" value={fields.phone} onChange={set('phone')} error={errors.phone} />
          <Field id="address" label="Delivery address" autoComplete="street-address" value={fields.address} onChange={set('address')} error={errors.address} />
        </div>
      </div>

      <aside className="checkout__summary" aria-label="Order summary">
        <h3 className="field-label">Order summary · {count} {count === 1 ? 'item' : 'items'}</h3>
        <Summary lines={cart} />
        <dl className="totals">
          <div><dt>Subtotal</dt><dd className="mono">{formatBDT(subtotal)}</dd></div>
          <div><dt>Shipping (illustrative)</dt><dd className="mono">{formatBDT(SHIPPING)}</dd></div>
          <div className="totals__grand"><dt>Demo total</dt><dd className="mono">{formatBDT(subtotal + SHIPPING)}</dd></div>
        </dl>
        <button type="submit" className="btn btn--ink w-full" disabled={submitting} aria-disabled={submitting}>
          {submitting ? 'Placing demo order…' : 'Place Demo Order'}
        </button>
        <button type="button" className="text-link mt-3" onClick={close}>Cancel</button>
      </aside>
    </form>
  )
}

export function Checkout() {
  const { dialog, close } = useShop()
  return (
    <Modal open={dialog?.type === 'checkout'} onClose={close} labelledBy="checkout-title" className="dialog--wide">
      <button type="button" className="dialog__close icon-btn" aria-label="Close checkout" onClick={close}>
        <Icon name="close" />
      </button>
      <CheckoutBody />
    </Modal>
  )
}
