import { categories } from '../data/catalog.ts'
import { collections } from '../data/content.ts'
import { site } from '../data/site.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'

export function Footer() {
  const { notify } = useShop()

  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-brand-col">
          <a className="brand" href={link('')}>
            GLOSSÉ
          </a>
          <p className="footer-tagline">Your Ritual. Your Radiance.</p>
          <p className="footer-desc">
            A fictional luxury beauty, skincare, makeup, and fragrance e-commerce concept designed for thoughtful product
            discovery. All products, prices, shades, and orders are demonstration content.
          </p>
          <div className="footer-socials" aria-label="Concept social links">
            {(['Instagram', 'Pinterest', 'Journal Feed'] as const).map((label) => (
              <button
                key={label}
                type="button"
                className="social-pill"
                onClick={() =>
                  notify(`${label}: GLOSSÉ is a fictional demonstration brand with no live social accounts.`)
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <nav aria-label="Shop categories">
          <h2>Shop</h2>
          <a href={link('shop')}>All Products</a>
          {categories.map((category) => (
            <a href={link(`category/${category.slug}`)} key={category.slug}>
              {category.name}
            </a>
          ))}
          <a href={link('rituals')}>Bundle Builder</a>
        </nav>

        <nav aria-label="Curated collections">
          <h2>Collections</h2>
          <a href={link('collections')}>All Collections</a>
          {collections.map((col) => (
            <a href={link(`collections/${col.slug}`)} key={col.slug}>
              {col.name}
            </a>
          ))}
        </nav>

        <nav aria-label="Discovery tools">
          <h2>Discovery</h2>
          <a href={link('beauty-finder')}>Beauty Finder</a>
          <a href={link('shade-finder')}>Shade Finder</a>
          <a href={link('routine-builder')}>Routine Builder</a>
          <a href={link('ingredients')}>Ingredient Glossary</a>
          <a href={link('search')}>Search Catalogue</a>
        </nav>

        <nav aria-label="Editorial and demo info">
          <h2>House &amp; Info</h2>
          <a href={link('about')}>About GLOSSÉ</a>
          <a href={link('journal')}>Beauty Journal</a>
          <a href="#faq">Questions (FAQ)</a>
          <a href="#newsletter">Notes from GLOSSÉ</a>
          <a href={link('wishlist')}>Wishlist</a>
          <a href={link('cart')}>Shopping Bag</a>
          <a href={link('checkout')}>Demo Checkout</a>
          <a href={site.legal.contactUrl} target="_blank" rel="noreferrer">
            Contact DevEngine ↗
          </a>
        </nav>
      </div>

      <LicenceNotice />

      <div className="shell footer-base">
        <p>
          © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
        </p>
        <button
          type="button"
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}
