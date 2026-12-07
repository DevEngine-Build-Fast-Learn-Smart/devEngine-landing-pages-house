import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { DeviceArt } from '../components/DeviceArt.tsx'
import { Icon } from '../components/Icon.tsx'
import { SectionHead } from '../components/SectionHead.tsx'
import { categorySlug, money, productById } from '../data/catalog.ts'
import { link, navigate } from '../lib/router.ts'
import { bagTotals, isKnownCode, readDemoOrder, saveDemoOrder, useShop, type Line } from '../lib/shop.tsx'
import { Empty } from './Lists.tsx'

export function LineItem({ line, compact = false }: { line: Line; compact?: boolean }) {
  const { setQuantity } = useShop()
  const product = productById(line.id)
  if (!product) return null
  return (
    <article className={`line ${compact ? 'line-compact' : ''}`}>
      <a className={`line-art tone-${categorySlug(product.category)}`} href={link(`product/${product.slug}`)} tabIndex={-1} aria-hidden="true">
        <DeviceArt product={product} color={line.color} />
      </a>
      <div className="line-body">
        <h3>
          <a href={link(`product/${product.slug}`)}>{product.name}</a>
        </h3>
        <p className="muted">{line.color} finish</p>
        <div className="line-row">
          <div className="stepper stepper-sm" role="group" aria-label={`Quantity of ${product.name}`}>
            <button type="button" onClick={() => setQuantity(line, line.quantity - 1)} aria-label={line.quantity === 1 ? `Remove ${product.name}` : 'Decrease quantity'}>
              <Icon name={line.quantity === 1 ? 'trash' : 'minus'} className="icon icon-sm" />
            </button>
            <output>{line.quantity}</output>
            <button type="button" onClick={() => setQuantity(line, line.quantity + 1)} aria-label="Increase quantity" disabled={line.quantity >= 9}>
              <Icon name="plus" className="icon icon-sm" />
            </button>
          </div>
          <p className="line-price">{money(product.price * line.quantity)}</p>
        </div>
        {!compact && (
          <button type="button" className="text-link" onClick={() => setQuantity(line, 0)}>
            Remove<span className="sr-only"> {product.name}</span>
          </button>
        )}
      </div>
    </article>
  )
}

function Summary({ showCode = false, children }: { showCode?: boolean; children?: ReactNode }) {
  const { bag, code, setCode } = useShop()
  const [draft, setDraft] = useState(code)
  const [message, setMessage] = useState('')
  const { subtotal, discount, delivery, total } = bagTotals(bag, code)
  return (
    <aside className="summary" aria-labelledby="summary-title">
      <h2 id="summary-title">Order summary</h2>
      <dl>
        <div>
          <dt>Subtotal</dt>
          <dd>{money(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className="is-saving">
            <dt>Demo code {code.toUpperCase()}</dt>
            <dd>−{money(discount)}</dd>
          </div>
        )}
        <div>
          <dt>Illustrative delivery</dt>
          <dd>{money(delivery)}</dd>
        </div>
        <div className="summary-total">
          <dt>Sample total</dt>
          <dd>{money(total)}</dd>
        </div>
      </dl>
      {showCode && (
        <form
          className="code-form"
          onSubmit={(event) => {
            event.preventDefault()
            if (!draft.trim()) return
            if (isKnownCode(draft)) {
              setCode(draft.trim().toUpperCase())
              setMessage(`${draft.trim().toUpperCase()} applied (simulation).`)
            } else {
              setMessage('That sample code isn’t recognised. Try VOLTE10 or WELCOME5.')
            }
          }}
        >
          <label htmlFor="demo-code">Demo code</label>
          <div className="code-row">
            <input id="demo-code" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="VOLTE10 or WELCOME5" autoComplete="off" />
            <button type="submit" className="btn btn-outline btn-sm">
              Apply
            </button>
          </div>
          <p className="form-note" role="status">
            {message}
          </p>
        </form>
      )}
      {children}
    </aside>
  )
}

export function Cart() {
  const { bag } = useShop()
  return (
    <section className="page shell" aria-labelledby="cart-title">
      <SectionHead as="h1" id="cart-title" kicker="Your bag" title="Review your bag" intro="A local, interactive demonstration. Nothing is reserved or charged." />
      {bag.length ? (
        <div className="cart-grid">
          <div className="lines">
            <h2 className="sr-only">Items in your bag</h2>
            {bag.map((line) => (
              <LineItem key={`${line.id}-${line.color}`} line={line} />
            ))}
          </div>
          <Summary showCode>
            <a className="btn btn-blue btn-block" href={link('checkout')}>
              Continue to demo checkout <Icon name="arrow" className="icon icon-sm" />
            </a>
          </Summary>
        </div>
      ) : (
        <Empty title="Your bag is empty." text="Add something from the collection to see the bag and demo checkout in action." />
      )}
    </section>
  )
}

type Field = { name: string; label: string; type?: string; autoComplete: string; required?: boolean; check?: (v: string) => string | null }

const FIELDS: Array<{ legend: string; fields: Field[] }> = [
  {
    legend: 'Contact',
    fields: [
      { name: 'name', label: 'Full name', autoComplete: 'name', required: true },
      { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true, check: (v) => (/^\S+@\S+\.\S+$/.test(v) ? null : 'Enter an email address like name@example.com.') },
      { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: true, check: (v) => (v.replace(/\D/g, '').length >= 7 ? null : 'Enter a phone number with at least 7 digits.') },
    ],
  },
  {
    legend: 'Sample delivery address',
    fields: [
      { name: 'address', label: 'Street address', autoComplete: 'street-address', required: true },
      { name: 'city', label: 'City', autoComplete: 'address-level2', required: true },
      { name: 'postal', label: 'Postal code (optional)', autoComplete: 'postal-code', check: (v) => (!v || /^[\w -]{3,10}$/.test(v) ? null : 'Use 3–10 letters or numbers.') },
    ],
  },
]

export function Checkout() {
  const { bag, code, clearBag, setCode } = useShop()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const summaryRef = useRef<HTMLDivElement>(null)
  const { total } = bagTotals(bag, code)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next: Record<string, string> = {}
    for (const group of FIELDS) {
      for (const f of group.fields) {
        const value = String(data.get(f.name) ?? '').trim()
        if (f.required && !value) next[f.name] = `Enter your ${f.label.toLowerCase()}.`
        else if (f.check) {
          const problem = f.check(value)
          if (problem) next[f.name] = problem
        }
      }
    }
    setErrors(next)
    if (Object.keys(next).length) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    saveDemoOrder(bag.reduce((sum, line) => sum + line.quantity, 0), total)
    clearBag()
    setCode('')
    navigate('order-confirmation')
  }

  if (!bag.length) {
    return (
      <section className="page shell" aria-labelledby="checkout-title">
        <SectionHead as="h1" id="checkout-title" kicker="Demonstration checkout" title="Review your sample order" />
        <Empty title="Your demo bag is empty." text="Add a product first to try the checkout flow." cta="Browse products" />
      </section>
    )
  }

  const errorList = Object.entries(errors)
  return (
    <section className="page shell" aria-labelledby="checkout-title">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href={link('cart')}>Bag</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Demo checkout</span>
      </nav>
      <SectionHead as="h1" id="checkout-title" kicker="Demonstration checkout" title="Review your sample order" intro="Do not enter real payment details. No order, payment or shipment will be created." />
      <form className="checkout-grid" onSubmit={submit} noValidate>
        <div className="checkout-main">
          {errorList.length > 0 && (
            <div className="error-summary" role="alert" tabIndex={-1} ref={summaryRef}>
              <h2>Please check {errorList.length === 1 ? 'one field' : `${errorList.length} fields`}</h2>
              <ul>
                {errorList.map(([name, message]) => (
                  <li key={name}>
                    <a href={`#field-${name}`} onClick={(e) => { e.preventDefault(); document.getElementById(`field-${name}`)?.focus() }}>
                      {message}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {FIELDS.map((group) => (
            <fieldset key={group.legend} className="form-group">
              <legend>{group.legend}</legend>
              <div className="form-grid">
                {group.fields.map((f) => (
                  <div key={f.name} className={`form-field ${f.name === 'address' ? 'span-2' : ''}`}>
                    <label htmlFor={`field-${f.name}`}>{f.label}</label>
                    <input
                      id={`field-${f.name}`}
                      name={f.name}
                      type={f.type ?? 'text'}
                      autoComplete={f.autoComplete}
                      aria-required={f.required || undefined}
                      aria-invalid={Boolean(errors[f.name]) || undefined}
                      aria-describedby={errors[f.name] ? `err-${f.name}` : undefined}
                    />
                    {errors[f.name] && (
                      <p id={`err-${f.name}`} className="field-error">
                        {errors[f.name]}
                      </p>
                    )}
                  </div>
                ))}
                <div className="form-field">
                  <label htmlFor="field-country">Country</label>
                  <select id="field-country" name="country" defaultValue="Bangladesh" autoComplete="country-name">
                    <option>Bangladesh</option>
                    <option>Other (sample)</option>
                  </select>
                </div>
              </div>
            </fieldset>
          ))}
          <fieldset className="form-group">
            <legend>Sample payment method</legend>
            <label className="radio-card">
              <input type="radio" name="payment" defaultChecked />
              <span>
                <strong>Demonstration card</strong>
                <span className="muted">No card fields are shown or collected.</span>
              </span>
            </label>
            <label className="radio-card">
              <input type="radio" name="payment" />
              <span>
                <strong>Demonstration cash on delivery</strong>
                <span className="muted">Nothing will be delivered.</span>
              </span>
            </label>
          </fieldset>
        </div>
        <Summary>
          <div className="summary-lines">
            {bag.map((line) => (
              <LineItem key={`${line.id}-${line.color}`} line={line} compact />
            ))}
          </div>
          <button className="btn btn-blue btn-block" type="submit">
            Place demo order · {money(total)}
          </button>
          <p className="form-note">Placing the demo order clears your bag and shows a preview confirmation.</p>
        </Summary>
      </form>
    </section>
  )
}

export function Confirmation() {
  const order = readDemoOrder()
  return (
    <section className="page shell confirmation" aria-labelledby="confirm-title">
      <span className="confirm-mark" aria-hidden="true">
        <Icon name="check" className="icon icon-lg" />
      </span>
      <p className="kicker">Demonstration complete</p>
      <h1 id="confirm-title" className="display-lg">
        Your preview order is ready.
      </h1>
      {order ? (
        <dl className="confirm-facts">
          <div>
            <dt>Reference</dt>
            <dd>{order.ref}</dd>
          </div>
          <div>
            <dt>Items</dt>
            <dd>{order.items}</dd>
          </div>
          <div>
            <dt>Sample total</dt>
            <dd>{money(order.total)}</dd>
          </div>
        </dl>
      ) : (
        <p className="muted">No demo order has been placed in this session yet.</p>
      )}
      <p className="confirm-note">No order, payment, stock reservation, delivery or shipment has been created. VOLTÉ is an interactive DevEngine design concept.</p>
      <a className="btn btn-blue" href={link('shop')}>
        Return to the collection
      </a>
    </section>
  )
}
