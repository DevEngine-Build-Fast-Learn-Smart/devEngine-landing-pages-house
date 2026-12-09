import { useState, type FormEvent } from 'react'
import { Wordmark } from '../components/Header.tsx'
import { Icon } from '../components/Icon.tsx'
import { LicenceNotice } from '../components/LicenceNotice.tsx'
import { faqs, navLinks } from '../data/content.ts'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!EMAIL.test(email.trim())) {
      setError('Enter an email address like name@example.com.')
      return
    }
    setError('')
    setDone(true)
  }

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div className="shell newsletter__inner" data-reveal>
        <div>
          <p className="eyebrow eyebrow--light">Newsletter</p>
          <h2 id="newsletter-title" className="display-2">
            Stay a little longer.
          </h2>
          <p className="newsletter__lede">Brewing notes, new coffees and the occasional slow-morning recipe. No spam.</p>
        </div>
        {done ? (
          <p className="newsletter__done" role="status">
            <Icon name="check" className="size-5 shrink-0" />
            <span>
              Thanks, you are on the list. <span className="opacity-80">(Demo only: no email was stored or sent.)</span>
            </span>
          </p>
        ) : (
          <form className="newsletter__form" onSubmit={submit} noValidate>
            <label htmlFor="newsletter-email" className="field-label field-label--light">
              Email address
            </label>
            <div className="newsletter__row">
              <input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                className="input input--dark"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!error}
                aria-describedby={error ? 'newsletter-error' : 'newsletter-hint'}
              />
              <button type="submit" className="btn btn--gold">
                Subscribe
              </button>
            </div>
            {error ? (
              <p id="newsletter-error" className="field-error field-error--light">
                {error}
              </p>
            ) : (
              <p id="newsletter-hint" className="newsletter__hint">
                Demonstration form. Nothing is sent.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <Newsletter />
      <div className="shell footer__grid">
        <div>
          <Wordmark className="text-cream" />
          <p className="footer__note">
            A fictional specialty coffee storefront concept. Products, tasting notes, prices and availability are
            illustrative. Photography from Unsplash shows coffee in general, not ROAST &amp; RITUAL packaging.
          </p>
          <nav aria-label="Footer" className="mt-8">
            <ul className="footer__links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div>
          <h2 className="eyebrow eyebrow--light" id="faq-title">
            Questions
          </h2>
          <div className="faq" role="list" aria-labelledby="faq-title">
            {faqs.map((f) => (
              <details key={f.q} className="faq__item" role="listitem">
                <summary>
                  {f.q}
                  <Icon name="plus" className="faq__icon size-4" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <div className="footer__licence">
        <LicenceNotice />
        <p className="shell footer__legal">© 2026 DevEngine. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
