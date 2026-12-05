import { useState, type FormEvent } from 'react'
import { cssVars } from '../lib/style.ts'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** "Letters from elsewhere" — validates honestly and never pretends to subscribe anyone. */
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'invalid' | 'demo'>('idle')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setStatus(EMAIL.test(email.trim()) ? 'demo' : 'invalid')
  }

  return (
    <section id="letters" aria-labelledby="letters-title" className="section border-t border-sand">
      <div className="wrap grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <p className="eyebrow text-gold-ink" data-reveal>
            Travel notes
          </p>
          <h2 id="letters-title" className="display d-lg mt-5" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Letters from <span className="italic-accent">elsewhere.</span>
          </h2>
          <p className="lede mt-4 max-w-md text-muted" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            Discover remarkable places, travel inspiration, and carefully curated experiences.
          </p>
        </div>
        <form noValidate onSubmit={submit} className="md:col-span-6" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
          <label htmlFor="letters-email" className="field-label">
            Email address
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="letters-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              className="field flex-1"
              placeholder="you@example.com"
              value={email}
              aria-invalid={status === 'invalid' ? true : undefined}
              aria-describedby="letters-msg"
              onChange={(e) => {
                setEmail(e.target.value)
                if (status !== 'idle') setStatus('idle')
              }}
            />
            <button type="submit" className="btn btn-ocean shrink-0">
              Subscribe
            </button>
          </div>
          <p id="letters-msg" role="status" aria-live="polite" className={`mt-3 min-h-12 text-[0.875rem] ${status === 'invalid' ? 'text-terra-ink' : 'text-muted'}`}>
            {status === 'invalid' && 'Please enter a complete email address, like name@example.com.'}
            {status === 'demo' && 'Thank you. This is a design demonstration, so your address has not been stored or subscribed to anything.'}
            {status === 'idle' && 'Occasional letters, no more than monthly. You could unsubscribe at any time.'}
          </p>
        </form>
      </div>
    </section>
  )
}
