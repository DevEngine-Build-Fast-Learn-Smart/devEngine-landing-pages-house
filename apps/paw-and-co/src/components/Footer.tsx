import { useState } from 'react'
import { categories } from '../data/catalog.ts'
import { collections } from '../data/content.ts'
import { site } from '../data/site.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'
import { PlayScene } from './PlayScene.tsx'

export function Footer() {
  const { notify } = useShop()
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.includes('@')) return
    setJoined(true)
    setEmail('')
    notify('Newsletter sample email recorded locally.')
  }

  return (
    <footer className="bg-deep-ink pt-16 text-warm-milk">
      <div className="shell">
        <div className="grid gap-10 border-b border-white/12 pb-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          {/* Dark Espresso Boutique Studio Column */}
          <div className="space-y-4">
            <a href={link('/')} className="inline-flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-t-full rounded-b-lg bg-coral"
                aria-hidden="true"
              >
                <span className="h-3 w-3 rounded-full bg-butter" />
              </span>
              <span className="font-display text-[1.42rem] font-extrabold tracking-[-0.04em] text-soft-ivory">
                {site.name}
              </span>
            </a>

            <p className="max-w-sm text-[0.9rem] leading-relaxed text-warm-sand/90">
              {site.tagline} Design-forward food, toys, beds and walking gear for modern homes with dogs and cats.
            </p>
            <p className="max-w-sm text-[0.74rem] leading-relaxed text-warm-sand/65">{site.disclosure}</p>

            <form onSubmit={handleSubmit} className="max-w-sm pt-2">
              <label htmlFor="paw-footer-news" className="block text-[0.78rem] font-bold text-butter">
                Weekend notes &amp; new drops (Demo)
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="paw-footer-news"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[0.84rem] text-soft-ivory placeholder:text-warm-sand/55 focus:border-butter focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-spring shrink-0 rounded-full bg-coral px-5 py-2 text-[0.78rem] font-extrabold text-deep-ink hover:bg-butter"
                >
                  {joined ? 'Recorded' : 'Join'}
                </button>
              </div>
            </form>

            <div className="flex items-center gap-2 pt-1 text-[0.72rem] text-warm-sand/70">
              <span>Preview social badges:</span>
              {['IG', 'YT', 'TT'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => notify('Social channels are omitted in this fictional preview.')}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 font-bold text-soft-ivory hover:border-butter hover:text-butter"
                  aria-label={`Fictional ${s} badge`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Column 1 */}
          <div>
            <p className="eyebrow !text-butter">Shop Aisles</p>
            <ul className="mt-4 space-y-2.5 text-[0.86rem] text-warm-sand/80">
              <li>
                <a href={link('/dogs')} className="font-bold text-soft-ivory hover:text-butter">
                  Shop for Dogs
                </a>
              </li>
              <li>
                <a href={link('/cats')} className="font-bold text-soft-ivory hover:text-butter">
                  Shop for Cats
                </a>
              </li>
              {categories.slice(0, 7).map((c) => (
                <li key={c.slug}>
                  <a href={link(`/category/${c.slug}`)} className="hover:text-butter">
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <p className="eyebrow !text-butter">Collections</p>
            <ul className="mt-4 space-y-2.5 text-[0.86rem] text-warm-sand/80">
              {collections.map((col) => (
                <li key={col.slug}>
                  <a href={link(`/collections/${col.slug}`)} className="hover:text-butter">
                    {col.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <p className="eyebrow !text-butter">Tools &amp; Studio</p>
            <ul className="mt-4 space-y-2.5 text-[0.86rem] text-warm-sand/80">
              <li>
                <a href={link('/pet-finder')} className="hover:text-butter">
                  Pet Finder
                </a>
              </li>
              <li>
                <a href={link('/pet-profile')} className="hover:text-butter">
                  Local Pet Profile
                </a>
              </li>
              <li>
                <a href={link('/size-guide')} className="hover:text-butter">
                  Measurement Size Guide
                </a>
              </li>
              <li>
                <a href={link('/journal')} className="hover:text-butter">
                  Pet Lifestyle Journal
                </a>
              </li>
              <li>
                <a href={link('/about')} className="hover:text-butter">
                  About PAW &amp; CO.
                </a>
              </li>
              <li>
                <a href="#faq-section" className="hover:text-butter">
                  Frequently Asked Details
                </a>
              </li>
              <li>
                <a
                  href={site.legal.contactUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-soft-ivory hover:text-butter"
                >
                  DevEngine Inquiries
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <LicenceNotice />

      <div className="shell mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 py-6 text-[0.75rem] text-warm-sand/70">
        <p>
          © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
        </p>
        <p>Fictional e-commerce demonstration preview (`pawco:*` local state only).</p>
      </div>

      {/* Original looping finale: a cartoon dog and cat chase a ball of yarn (decorative). */}
      <PlayScene />
    </footer>
  )
}
