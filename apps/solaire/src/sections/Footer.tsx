import { useState, type FormEvent } from 'react'
import { Icon, Mark, Wordmark } from '../components/Icon.tsx'
import { LicenceNotice } from '../components/LicenceNotice.tsx'
import { styles } from '../data/catalog.ts'
import { faqs } from '../data/content.ts'
import { scrollToId, useShop } from '../lib/shop.tsx'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const SOCIAL = ['Instagram', 'Pinterest', 'TikTok']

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
          <p className="eyebrow eyebrow--light"><span className="num">05</span> The list</p>
          <h2 id="newsletter-title" className="display-2">Stay in <em>the Sun.</em></h2>
          <p className="section-lede">
            New perspectives, signature frames, and carefully selected pieces. Get the latest from SOLAIRE.
          </p>
        </div>
        {done ? (
          <div className="newsletter__done" role="status">
            <span className="stamp" aria-hidden="true"><Mark className="size-7" /></span>
            <p>
              <strong>You’re on the list.</strong>
              <span className="block">Demo form — no email was stored or sent.</span>
            </p>
          </div>
        ) : (
          <form className="newsletter__form" onSubmit={submit} noValidate>
            <label htmlFor="nl-email" className="sr-only">Email address</label>
            <div className="newsletter__row">
              <input
                id="nl-email"
                type="email"
                autoComplete="email"
                className="input"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                aria-invalid={!!error}
                aria-describedby={error ? 'nl-error' : 'nl-hint'}
              />
              <button type="submit" className="btn btn--light">Join the List</button>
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
              Distinctive frames. Effortless perspectives. Eyewear designed to make every look your own.
            </p>
            <p className="footer__note footer__note--small">
              A fictional eyewear storefront concept. Frames, colourways, measurements and prices are illustrative;
              photography shows comparable real frames.
            </p>
          </div>
          <nav aria-label="Footer" className="footer__cols">
            <div>
              <h2 className="footer__h">Shop</h2>
              <ul>
                <li><button type="button" onClick={() => shop('all')}>All frames</button></li>
                {styles.map((s) => (
                  <li key={s.id}><button type="button" onClick={() => shop(s.id)}>{s.name}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="footer__h">SOLAIRE</h2>
              <ul>
                <li><button type="button" onClick={() => scrollToId('story')}>Our Story</button></li>
                <li><button type="button" onClick={() => scrollToId('finder')}>Frame Guide</button></li>
                <li><button type="button" onClick={() => open({ type: 'search' })}>Search</button></li>
                <li><button type="button" onClick={() => open({ type: 'wishlist' })}>Wishlist</button></li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      const item = document.getElementById('contact') as HTMLDetailsElement | null
                      if (item) item.open = true
                      scrollToId('contact')
                    }}
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="footer__h">Follow</h2>
              <ul className="social" aria-label="Social channels (demo, not linked)">
                {SOCIAL.map((s) => (
                  <li key={s}><span>{s}</span> <span className="tag">Demo</span></li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="footer__faq">
            <h2 className="footer__h">Questions</h2>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q} className="faq__item">
                  <summary>{f.q}<Icon name="plus" className="faq__icon size-4" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
              <details id="contact" className="faq__item">
                <summary>How do I contact SOLAIRE?<Icon name="plus" className="faq__icon size-4" /></summary>
                <p>SOLAIRE is a concept, so it has no customer service or contact address. For licensing this design, use the DevEngine links in the notice below.</p>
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
