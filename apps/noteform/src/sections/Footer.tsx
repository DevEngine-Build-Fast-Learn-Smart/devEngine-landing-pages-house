import { useState, type FormEvent } from 'react'
import { Icon, Wordmark } from '../components/Icon.tsx'
import { LicenceNotice } from '../components/LicenceNotice.tsx'
import { categories } from '../data/catalog.ts'
import { faqs } from '../data/content.ts'
import { scrollToId, useShop } from '../lib/shop.tsx'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!EMAIL.test(email.trim())) return setError('Enter an email address like name@example.com.')
    setError('')
    setDone(true)
  }
  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div className="shell newsletter__inner" data-reveal>
        <div>
          <p className="eyebrow"><span className="mono">05</span> Newsletter</p>
          <h2 id="newsletter-title" className="display-2">Let ideas <em>find you.</em></h2>
          <p className="section-lede">Discover new stationery, creative desk inspiration, and thoughtful everyday essentials.</p>
        </div>
        {done ? (
          <div className="newsletter__done" role="status">
            <span className="stamp" aria-hidden="true"><Icon name="check" className="size-6" /></span>
            <p>
              <strong>Noted.</strong> You’re on the list.
              <span className="block text-muted">Demo only — no email was stored or sent.</span>
            </p>
          </div>
        ) : (
          <form className="newsletter__form" onSubmit={submit} noValidate>
            <label htmlFor="nl-email" className="field-label">Email address</label>
            <div className="newsletter__row">
              <input
                id="nl-email"
                type="email"
                autoComplete="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!error}
                aria-describedby={error ? 'nl-error' : 'nl-hint'}
              />
              <button type="submit" className="btn btn--ink">Subscribe</button>
            </div>
            {error ? <p id="nl-error" className="field-error">{error}</p> : <p id="nl-hint" className="field-hint">Demonstration form. Nothing is sent.</p>}
          </form>
        )}
      </div>
    </section>
  )
}

export function Footer() {
  const { shop, open } = useShop()
  return (
    <footer className="footer">
      <Newsletter />
      <div className="footer__main">
        <div className="shell footer__grid">
          <div>
            <Wordmark className="wordmark--light" />
            <p className="footer__note">
              A fictional design-led stationery storefront concept. Products, specifications, prices and availability are
              illustrative, and photography represents each item rather than showing it.
            </p>
          </div>
          <nav aria-label="Footer" className="footer__cols">
            <div>
              <h2 className="footer__h">Shop</h2>
              <ul>
                {categories.map((c) => (
                  <li key={c.id}><button type="button" onClick={() => shop(c.id)}>{c.name}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="footer__h">Your visit</h2>
              <ul>
                <li><button type="button" onClick={() => open({ type: 'search' })}>Search</button></li>
                <li><button type="button" onClick={() => open({ type: 'wishlist' })}>Wishlist</button></li>
                <li><button type="button" onClick={() => open({ type: 'bag' })}>Shopping bag</button></li>
                <li><button type="button" onClick={() => scrollToId('about')}>About NOTEFORM</button></li>
                <li><button type="button" onClick={() => scrollToId('faq')}>FAQ</button></li>
              </ul>
            </div>
          </nav>
          <div id="faq" className="footer__faq">
            <h2 className="footer__h">Questions</h2>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q} className="faq__item">
                  <summary>{f.q}<Icon name="plus" className="faq__icon size-4" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
              <details className="faq__item">
                <summary>How do I contact NOTEFORM?<Icon name="plus" className="faq__icon size-4" /></summary>
                <p>NOTEFORM is a concept, so it has no customer service. For licensing this design, use the DevEngine links in the notice below.</p>
              </details>
            </div>
          </div>
        </div>
        <div className="footer__licence">
          <LicenceNotice />
          <p className="shell footer__legal">© 2026 DevEngine. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
