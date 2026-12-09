import { useState } from 'react'
import { COLLECTIONS, STRIDE_FAQS } from '../data/catalog.ts'
import { site } from '../data/site.ts'
import { useStore } from '../hooks/useStore.tsx'
import { LicenceNotice } from '../components/LicenceNotice.tsx'
import { Icon } from '../components/ui/Icon.tsx'

export function NewsletterFooter() {
  const { jumpToSection, openOverlay, notify } = useStore()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error')
      return
    }
    setStatus('done')
    setEmail('')
    notify('Newsletter sample email recorded locally (demo only).')
  }

  return (
    <footer className="bg-stride-black text-pure-white">
      {/* Compact Newsletter Closing Strip */}
      <div id="newsletter" className="border-b border-white/10 bg-pale-cream py-12 text-stride-black">
        <div className="shell grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="spec-label text-orange-ink">Demo Updates</p>
            <h2 className="mt-1 font-display text-[clamp(1.7rem,3.4vw,2.45rem)] font-extrabold tracking-[-0.03em]">
              STAY IN STEP.
            </h2>
            <p className="mt-1.5 max-w-lg text-[0.9rem] text-warm-gray">
              Get a first look at new collections, fresh drops, and sneaker inspiration. (Simulated preview form—no real
              mailing list created.)
            </p>
          </div>

          <div>
            <form onSubmit={onSubmit} className="flex flex-col gap-2.5 sm:flex-row" noValidate>
              <label htmlFor="stride-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="stride-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status === 'error') setStatus('idle')
                }}
                placeholder="you@example.com"
                className="min-w-0 flex-1 rounded-full border border-muted-sand bg-pure-white px-4 py-3 text-[0.86rem] text-stride-black placeholder:text-warm-gray"
              />
              <button
                type="submit"
                className="stride-btn shrink-0 rounded-full bg-stride-black px-6 py-3 text-[0.82rem] font-bold text-pure-white hover:bg-orange-ink"
              >
                {status === 'done' ? 'Recorded (Demo)' : 'Subscribe'}
              </button>
            </form>
            {status === 'error' && (
              <p role="alert" className="mt-2 text-[0.76rem] font-semibold text-orange-ink">
                Enter a valid email format (e.g. name@example.com).
              </p>
            )}
            {status === 'done' && (
              <p role="status" className="mt-2 text-[0.76rem] font-semibold text-stride-black">
                Sample entry recorded locally — no real email subscription was created.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Compact Footer */}
      <div className="shell py-12">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1.15fr]">
          {/* Brand Summary */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-2">
              <svg width="24" height="20" viewBox="0 0 26 22" fill="none" aria-hidden="true">
                <path d="M1 19L9 3h5L6 19H1Z" fill="#FFFFFF" />
                <path d="M11 19L19 3h5L16 19h-5Z" fill="#FF5A24" />
              </svg>
              <span className="font-display text-[1.28rem] font-extrabold tracking-[-0.04em]">{site.name}</span>
            </div>
            <p className="text-[0.86rem] leading-relaxed text-muted-sand">
              {site.tagline} Curated everyday footwear presented in a compact single-page online store demo.
            </p>
            <p className="text-[0.74rem] leading-relaxed text-muted-sand/65">{site.disclosure}</p>
            <div className="flex items-center gap-2 pt-1 text-[0.72rem] text-muted-sand/75">
              <span>Social badges (demo):</span>
              {['IG', 'YT', 'X'].map((badge) => (
                <button
                  key={badge}
                  type="button"
                  onClick={() => notify('Social destinations omitted in fictional demo.')}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 font-mono text-[0.68rem] font-semibold hover:border-electric-orange"
                  aria-label={`Fictional ${badge} badge`}
                >
                  {badge}
                </button>
              ))}
            </div>
          </div>

          {/* Shop Collections */}
          <div>
            <p className="spec-label text-electric-orange">Collections</p>
            <ul className="mt-3.5 space-y-2 text-[0.84rem] text-muted-sand">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('featured-grid', 'all', false)}
                  className="font-semibold text-pure-white hover:text-electric-orange"
                >
                  Shop All Sneakers
                </button>
              </li>
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <button
                    type="button"
                    onClick={() => jumpToSection('featured-grid', col.slug, false)}
                    className="hover:text-electric-orange"
                  >
                    {col.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Overlays & Inquiries */}
          <div>
            <p className="spec-label text-electric-orange">Quick Tools</p>
            <ul className="mt-3.5 space-y-2 text-[0.84rem] text-muted-sand">
              <li>
                <button type="button" onClick={() => openOverlay({ kind: 'search' })} className="hover:text-electric-orange">
                  Search Sneakers
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openOverlay({ kind: 'wishlist' })} className="hover:text-electric-orange">
                  Wishlist Drawer
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openOverlay({ kind: 'bag' })} className="hover:text-electric-orange">
                  Shopping Bag
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openOverlay({ kind: 'size-guide' })}
                  className="hover:text-electric-orange"
                >
                  UK Size Guide
                </button>
              </li>
              <li>
                <a
                  href={site.legal.contactUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-pure-white hover:text-electric-orange"
                >
                  Contact DevEngine
                </a>
              </li>
            </ul>
          </div>

          {/* Compact Footer FAQ Accordion */}
          <div>
            <p className="spec-label text-electric-orange">Quick FAQ</p>
            <div className="mt-3 space-y-2">
              {STRIDE_FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-white/12 bg-deep-charcoal px-3.5 py-2.5 text-[0.78rem]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 font-semibold text-pure-white">
                    <span>{item.q}</span>
                    <Icon.ChevronDown size={14} className="shrink-0 text-muted-sand group-open:rotate-180" />
                  </summary>
                  <p className="mt-2 leading-relaxed text-muted-sand/85">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>

      <LicenceNotice />

      <div className="shell mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-[0.75rem] text-muted-sand/75">
        <p>
          © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
        </p>
        <p className="font-mono">STRIDE ONE-PAGE STOREFRONT · `stride:*` LOCAL STATE ONLY</p>
      </div>
    </footer>
  )
}
