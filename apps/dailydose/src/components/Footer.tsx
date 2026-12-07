import { useState } from 'react'
import { categories } from '../data/catalog.ts'
import { site } from '../data/site.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'

export function Footer() {
  const { notify } = useShop()
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const submitNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.includes('@')) return
    setJoined(true)
    setEmail('')
    notify('Sample newsletter address recorded for this preview.')
  }

  return (
    <footer className="border-t border-line bg-soft-surface pt-14 pb-10 text-ink">
      <div className="shell">
        <div className="grid gap-10 border-b border-line pb-12 lg:grid-cols-[1.35fr_repeat(3,1fr)]">
          {/* Brand Summary & Demo Newsletter */}
          <div className="space-y-4">
            <a href={link('/')} className="inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-botanical text-bright-lime">
                <Icon.Leaf size={17} />
              </span>
              <span className="font-display text-[1.3rem] font-extrabold tracking-[-0.02em]">{site.name}</span>
            </a>
            <p className="max-w-sm text-[0.88rem] leading-relaxed text-muted">
              {site.tagline} Modern neighbourhood groceries built around transparent pack pricing, quick lists, recipes and thoughtful delivery preferences.
            </p>
            <p className="max-w-sm text-[0.76rem] leading-relaxed text-muted/90">{site.disclosure}</p>

            <form onSubmit={submitNewsletter} className="max-w-sm pt-2">
              <label htmlFor="dd-footer-news" className="block text-[0.78rem] font-bold text-ink">
                A little goodness in your inbox (Demo)
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="dd-footer-news"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-w-0 flex-1 rounded-lg border border-line bg-pure-white px-3.5 py-2 text-[0.85rem] text-ink"
                />
                <button
                  type="submit"
                  className="btn-spring shrink-0 rounded-lg bg-botanical px-4 py-2 text-[0.78rem] font-semibold text-pure-white hover:bg-forest-deep"
                >
                  {joined ? 'Recorded' : 'Subscribe'}
                </button>
              </div>
            </form>
          </div>

          {/* Column 1: Aisles */}
          <div>
            <p className="eyebrow">Aisles</p>
            <ul className="mt-3.5 space-y-2 text-[0.86rem] text-muted">
              {categories.map((c) => (
                <li key={c.slug}>
                  <a href={link(`/category/${c.slug}`)} className="hover:text-botanical">
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Planning & Lists */}
          <div>
            <p className="eyebrow">Shop Faster</p>
            <ul className="mt-3.5 space-y-2 text-[0.86rem] text-muted">
              <li>
                <a href={link('/collections/fresh-picks')} className="hover:text-botanical">
                  Fresh Picks
                </a>
              </li>
              <li>
                <a href={link('/weekly-shop')} className="hover:text-botanical">
                  Weekly Shop
                </a>
              </li>
              <li>
                <a href={link('/shopping-list')} className="hover:text-botanical">
                  Shopping List
                </a>
              </li>
              <li>
                <a href={link('/recipes')} className="hover:text-botanical">
                  Shoppable Recipes
                </a>
              </li>
              <li>
                <a href={link('/wishlist')} className="hover:text-botanical">
                  Saved Items
                </a>
              </li>
              <li>
                <a href={link('/cart')} className="hover:text-botanical">
                  Basket &amp; Slots
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Concept Notes */}
          <div>
            <p className="eyebrow">Information</p>
            <ul className="mt-3.5 space-y-2 text-[0.86rem] text-muted">
              <li>
                <a href={link('/about')} className="hover:text-botanical">
                  About DAILYDOSE
                </a>
              </li>
              <li>
                <a href={link('/#faq-section')} className="hover:text-botanical">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href={link('/search')} className="hover:text-botanical">
                  Search Groceries
                </a>
              </li>
              {site.legal.contactUrl && (
                <li>
                  <a href={site.legal.contactUrl} target="_blank" rel="noreferrer" className="hover:text-botanical">
                    DevEngine Contact Concept
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Mandatory Standard DevEngine Licence Notice */}
        <LicenceNotice />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[0.76rem] text-muted">
          <p>
            © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
          </p>
          <p>Conceptual Grocery Demonstration • No real orders, stock or payments processed</p>
        </div>
      </div>
    </footer>
  )
}
