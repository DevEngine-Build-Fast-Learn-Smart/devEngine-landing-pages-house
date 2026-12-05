import { useId, useState, type FormEvent } from 'react'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Section 17 — newsletter. Validates the address, then states plainly that delivery
 * is not connected in this demonstration. It never claims a subscription happened.
 */
export function NewsletterSection() {
  const id = useId()
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'invalid' | 'demo'>('idle')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setState(EMAIL.test(email.trim()) ? 'demo' : 'invalid')
  }

  return (
    <section aria-labelledby="letters-title" className="section bg-ivory">
      <div className="wrap grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <p className="caps text-oxblood" data-reveal>
            Private notes
          </p>
          <h2 id="letters-title" className="display-xl mt-5" data-reveal>
            Letters from <em>VELORA.</em>
          </h2>
        </div>
        <div className="md:col-span-5 md:col-start-8" data-reveal>
          <p className="text-muted">Occasional notes on new collections, creative stories, and the world of VELORA.</p>
          <form noValidate onSubmit={submit} className="mt-8">
            <label htmlFor={`${id}-email`} className="caps">
              Email address
            </label>
            <div className="mt-2 flex items-end gap-3">
              <input
                id={`${id}-email`}
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (state !== 'idle') setState('idle')
                }}
                aria-invalid={state === 'invalid'}
                aria-describedby={`${id}-msg`}
                placeholder="name@example.com"
                className="field flex-1"
              />
              <button type="submit" className="btn btn-ink shrink-0">
                Subscribe
              </button>
            </div>
            <p id={`${id}-msg`} role="status" aria-live="polite" className={`mt-4 min-h-12 text-sm ${state === 'invalid' ? 'text-oxblood' : 'text-muted'}`}>
              {state === 'invalid' && 'Please enter a valid email address, such as name@example.com.'}
              {state === 'demo' && 'Thank you. This is a storefront preview — newsletter delivery is not connected, so no subscription has been created.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
