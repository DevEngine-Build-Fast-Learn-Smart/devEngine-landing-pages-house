import { categories } from '../data/catalog.ts'
import { site } from '../data/site.ts'
import { link } from '../lib/router.ts'
import { LicenceNotice } from './LicenceNotice.tsx'

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="wordmark" href={link('')}>
              VOLTÉ
            </a>
            <p>Technology, beautifully connected.</p>
            <p className="footer-disclosure">{site.disclosure}</p>
          </div>
          <nav aria-label="Shop categories">
            <h2>Shop</h2>
            <a href={link('shop')}>All technology</a>
            {categories.map((c) => (
              <a key={c.slug} href={link(`category/${c.slug}`)}>
                {c.name}
              </a>
            ))}
          </nav>
          <nav aria-label="Your demo">
            <h2>Your demo</h2>
            <a href={link('wishlist')}>Saved products</a>
            <a href={link('compare')}>Compare</a>
            <a href={link('cart')}>Bag</a>
            <a href={link('checkout')}>Demo checkout</a>
          </nav>
        </div>
        <LicenceNotice />
        <div className="footer-base">
          <p>
            © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
          </p>
          <button type="button" className="text-link" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
