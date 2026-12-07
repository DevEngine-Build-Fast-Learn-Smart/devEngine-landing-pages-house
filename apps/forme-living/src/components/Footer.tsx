import { useState } from 'react'
import { categories } from '../data/catalog.ts'
import { rooms } from '../data/content.ts'
import { site } from '../data/site.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'

export function Footer() {
  const { notify } = useShop()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
    notify('Sample editorial dispatch recorded for this preview session.')
  }

  return (
    <footer className="border-t border-line bg-limestone/65 pt-16 pb-12 text-ink">
      <div className="shell">
        <div className="grid gap-10 border-b border-line pb-12 lg:grid-cols-[1.25fr_repeat(4,1fr)]">
          {/* Brand Summary + Editorial Newsletter */}
          <div className="space-y-4">
            <a href={link('/')} className="font-display text-[1.6rem] font-semibold tracking-[0.08em]">
              {site.name}
            </a>
            <p className="max-w-sm text-[0.88rem] leading-relaxed text-muted">
              {site.tagline} Architectural furniture, tactile materials and practical room-fit tools built as an independent conceptual storefront.
            </p>
            <p className="text-[0.76rem] leading-relaxed text-muted/90">{site.disclosure}</p>

            <form onSubmit={handleSubmit} className="mt-4 max-w-sm">
              <label htmlFor="footer-dispatch" className="block text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ink">
                Editorial Dispatch (Demo Form)
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="footer-dispatch"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="min-w-0 flex-1 rounded-sm border border-line bg-ivory px-3 py-2 text-[0.84rem] text-ink focus:border-forest focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 bg-ink px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-forest"
                >
                  {subscribed ? 'Recorded' : 'Subscribe'}
                </button>
              </div>
            </form>
          </div>

          {/* Columns */}
          <div>
            <p className="eyebrow">Categories</p>
            <ul className="mt-4 space-y-2.5 text-[0.85rem] text-muted">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <a href={link(`/category/${cat.slug}`)} className="hover:text-ink">
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Spaces</p>
            <ul className="mt-4 space-y-2.5 text-[0.85rem] text-muted">
              {rooms.map((room) => (
                <li key={room.slug}>
                  <a href={link(`/rooms/${room.slug}`)} className="hover:text-ink">
                    {room.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Planning &amp; Fit</p>
            <ul className="mt-4 space-y-2.5 text-[0.85rem] text-muted">
              <li>
                <a href={link('/room-planner')} className="hover:text-ink">
                  2D Room Planner
                </a>
              </li>
              <li>
                <a href={link('/compare')} className="hover:text-ink">
                  Compare Furniture
                </a>
              </li>
              <li>
                <a href={link('/materials')} className="hover:text-ink">
                  Material Library
                </a>
              </li>
              <li>
                <a href={link('/wishlist')} className="hover:text-ink">
                  Saved Wishlist
                </a>
              </li>
              <li>
                <a href={link('/cart')} className="hover:text-ink">
                  Shopping Bag
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow">Editorial</p>
            <ul className="mt-4 space-y-2.5 text-[0.85rem] text-muted">
              <li>
                <a href={link('/lookbook')} className="hover:text-ink">
                  Lookbook Stories
                </a>
              </li>
              <li>
                <a href={link('/journal')} className="hover:text-ink">
                  Design Journal
                </a>
              </li>
              <li>
                <a href={link('/about')} className="hover:text-ink">
                  Design Ethos
                </a>
              </li>
              <li>
                <a href={link('/search')} className="hover:text-ink">
                  Search Catalog
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory DevEngine Licence Notice */}
        <LicenceNotice />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[0.76rem] text-muted">
          <p>
            © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
          </p>
          <p>Conceptual Interior Storefront • All pricing, stock &amp; specs illustrative</p>
        </div>
      </div>
    </footer>
  )
}
