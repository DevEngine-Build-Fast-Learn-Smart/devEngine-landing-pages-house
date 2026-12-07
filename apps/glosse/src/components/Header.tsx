import { useEffect, useId, useRef, useState } from 'react'
import { categories, fromPrice, money, productsIn, type CategorySlug } from '../data/catalog.ts'
import { collections } from '../data/content.ts'
import { images, type ImageKey } from '../data/images.ts'
import { link, type Route } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'
import { Picture } from './Picture.tsx'

type MegaKey = CategorySlug | 'collections' | null

const MEGA_IMAGE: Record<Exclude<MegaKey, null>, ImageKey> = {
  skincare: 'catSkincare',
  makeup: 'catMakeup',
  fragrance: 'catFragrance',
  'body-hair': 'catBodyHair',
  'tools-accessories': 'catTools',
  collections: 'philosophy',
}

export function Header({ route }: { route: Route }) {
  const { cartCount, saved, announceDismissed, dismissAnnouncement, open } = useShop()
  const [mega, setMega] = useState<MegaKey>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const mobileMenuId = useId()
  const closeTimer = useRef<number | null>(null)

  const [prevRoute, setPrevRoute] = useState(route)
  if (prevRoute !== route) {
    setPrevRoute(route)
    setMega(null)
    setMobileOpen(false)
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMega(null)
        setMobileOpen(false)
      }
    }
    const onDown = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMega(null)
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onDown)
    }
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onResize = () => {
      if (window.innerWidth > 980) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [mobileOpen])

  const openMega = (key: MegaKey) => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
    setMega(key)
  }

  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setMega(null), 160)
  }

  const isCatActive = (slug: string) => route.page === 'category' && route.value === slug
  const activeCategory = mega && mega !== 'collections' ? categories.find((c) => c.slug === mega) : undefined
  const activeProducts = mega && mega !== 'collections' ? productsIn(mega).slice(0, 3) : []
  const activeTypes = mega && mega !== 'collections' ? [...new Set(productsIn(mega).map((p) => p.type))] : []

  return (
    <>
      {!announceDismissed && (
        <aside className="announce" aria-label="Announcement">
          <p className="announce-text">
            <span>Discover a more beautiful everyday ritual.</span>
            <span className="announce-sep" aria-hidden="true">·</span>
            <span className="announce-demo">Fictional demo storefront — sample prices &amp; shades only</span>
          </p>
          <button
            type="button"
            className="announce-close"
            onClick={dismissAnnouncement}
            aria-label="Dismiss announcement"
          >
            <Icon name="close" className="icon icon-xs" />
          </button>
        </aside>
      )}

      <header
        ref={headerRef}
        className="site-header"
        onMouseLeave={scheduleClose}
        onMouseEnter={() => {
          if (closeTimer.current) {
            window.clearTimeout(closeTimer.current)
            closeTimer.current = null
          }
        }}
      >
        <div className="header-inner shell">
          <a className="brand" href={link('')} aria-label="GLOSSÉ home">
            GLOSSÉ
          </a>

          <nav className="primary-nav" aria-label="Primary navigation">
            <a
              href={link('shop')}
              aria-current={route.page === 'shop' ? 'page' : undefined}
              onMouseEnter={() => setMega(null)}
            >
              Shop
            </a>

            {(['skincare', 'makeup', 'fragrance', 'body-hair'] as const).map((slug) => {
              const cat = categories.find((c) => c.slug === slug)!
              return (
                <div
                  key={slug}
                  className="nav-item-wrap"
                  onMouseEnter={() => openMega(slug)}
                >
                  <a
                    href={link(`category/${slug}`)}
                    aria-current={isCatActive(slug) ? 'page' : undefined}
                    aria-expanded={mega === slug}
                    onFocus={() => openMega(slug)}
                    onClick={(event) => {
                      if (mega !== slug && window.innerWidth > 980) {
                        event.preventDefault()
                        setMega(slug)
                      } else {
                        setMega(null)
                      }
                    }}
                  >
                    {cat.name}
                  </a>
                </div>
              )
            })}

            <div className="nav-item-wrap" onMouseEnter={() => openMega('collections')}>
              <a
                href={link('collections')}
                aria-current={route.page === 'collections' ? 'page' : undefined}
                aria-expanded={mega === 'collections'}
                onFocus={() => openMega('collections')}
                onClick={(event) => {
                  if (mega !== 'collections' && window.innerWidth > 980) {
                    event.preventDefault()
                    setMega('collections')
                  } else {
                    setMega(null)
                  }
                }}
              >
                Collections
              </a>
            </div>

            <a
              href={link('journal')}
              aria-current={route.page === 'journal' ? 'page' : undefined}
              onMouseEnter={() => setMega(null)}
            >
              Journal
            </a>
          </nav>

          <div className="header-tools">
            <button
              type="button"
              className="header-icon-btn"
              onClick={() => open({ kind: 'search' })}
              aria-label="Search products"
            >
              <Icon name="search" className="icon icon-sm" />
            </button>

            <a
              className="header-icon-btn hide-xs"
              href={link('wishlist')}
              aria-current={route.page === 'wishlist' ? 'page' : undefined}
              aria-label={`Wishlist, ${saved.length} saved`}
            >
              <Icon name="heart" className="icon icon-sm" />
              {saved.length > 0 && <span className="header-dot-count">{saved.length}</span>}
            </a>

            <button
              type="button"
              className="bag-button"
              onClick={() => open({ kind: 'bag' })}
              aria-label={`Open shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            >
              <Icon name="bag" className="icon icon-sm" />
              <span className="bag-label">Bag</span>
              <b>{cartCount}</b>
            </button>

            <button
              type="button"
              className="header-icon-btn menu-toggle"
              aria-expanded={mobileOpen}
              aria-controls={mobileMenuId}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <Icon name={mobileOpen ? 'close' : 'menu'} className="icon icon-sm" />
            </button>
          </div>
        </div>

        {mega && (
          <div className="mega-menu" role="region" aria-label={mega === 'collections' ? 'Collections menu' : `${activeCategory?.name} menu`}>
            <div className="shell mega-grid">
              {mega === 'collections' ? (
                <>
                  <div className="mega-col">
                    <p className="eyebrow">Curated Edits</p>
                    <ul className="mega-links">
                      {collections.map((col) => (
                        <li key={col.slug}>
                          <a href={link(`collections/${col.slug}`)} onClick={() => setMega(null)}>
                            <strong>{col.name}</strong>
                            <span>{col.phrase}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mega-col">
                    <p className="eyebrow">Discovery Tools</p>
                    <ul className="mega-links">
                      <li>
                        <a href={link('beauty-finder')} onClick={() => setMega(null)}>
                          <strong>Beauty Finder</strong>
                          <span>Six-step preference guide</span>
                        </a>
                      </li>
                      <li>
                        <a href={link('shade-finder')} onClick={() => setMega(null)}>
                          <strong>Shade Studio</strong>
                          <span>Manual depth &amp; undertone match</span>
                        </a>
                      </li>
                      <li>
                        <a href={link('routine-builder')} onClick={() => setMega(null)}>
                          <strong>Routine Builder</strong>
                          <span>Morning &amp; evening sample sequences</span>
                        </a>
                      </li>
                      <li>
                        <a href={link('ingredients')} onClick={() => setMega(null)}>
                          <strong>Ingredient Glossary</strong>
                          <span>Neutral educational notes</span>
                        </a>
                      </li>
                      <li>
                        <a href={link('rituals')} onClick={() => setMega(null)}>
                          <strong>Bundle Builder</strong>
                          <span>Assemble a four-piece ritual</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                  <a className="mega-feature" href={link('about')} onClick={() => setMega(null)}>
                    <Picture image={images[MEGA_IMAGE.collections]} sizes="340px" />
                    <div>
                      <p className="eyebrow">The House</p>
                      <strong>“Your Ritual. Your Radiance.”</strong>
                      <span>Read the GLOSSÉ story →</span>
                    </div>
                  </a>
                </>
              ) : (
                <>
                  <div className="mega-col">
                    <p className="eyebrow">{activeCategory?.mood} · {activeCategory?.name}</p>
                    <p className="mega-lead">{activeCategory?.lead}</p>
                    <ul className="mega-type-list">
                      <li>
                        <a href={link(`category/${mega}`)} onClick={() => setMega(null)}>
                          All {activeCategory?.name}
                        </a>
                      </li>
                      {activeTypes.map((type) => (
                        <li key={type}>
                          <a href={link(`category/${mega}?type=${encodeURIComponent(type)}`)} onClick={() => setMega(null)}>
                            {type}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mega-col">
                    <p className="eyebrow">Featured in {activeCategory?.name}</p>
                    <div className="mega-products">
                      {activeProducts.map((product) => (
                        <a
                          key={product.id}
                          className="mega-product-row"
                          href={link(`product/${product.slug}`)}
                          onClick={() => setMega(null)}
                        >
                          <span className={`mega-swatch tone-${product.tone}`} aria-hidden="true" />
                          <span>
                            <strong>{product.name}</strong>
                            <small>{product.subtitle}</small>
                          </span>
                          <b>{money(fromPrice(product))}</b>
                        </a>
                      ))}
                    </div>
                    <a className="text-link mega-all-link" href={link(`category/${mega}`)} onClick={() => setMega(null)}>
                      Explore all {activeCategory?.name} <Icon name="arrow" className="icon icon-xs" />
                    </a>
                  </div>

                  <a className="mega-feature" href={link(`category/${mega}`)} onClick={() => setMega(null)}>
                    <Picture image={images[MEGA_IMAGE[mega]]} sizes="340px" />
                    <div>
                      <p className="eyebrow">Campaign Still Life</p>
                      <strong>{activeCategory?.name} Edit</strong>
                      <span>{activeCategory?.short}</span>
                    </div>
                  </a>
                </>
              )}
            </div>
          </div>
        )}

        {mobileOpen && (
          <nav id={mobileMenuId} className="mobile-drawer" aria-label="Mobile navigation">
            <div className="mobile-drawer-group">
              <p className="eyebrow">Shop by category</p>
              <a href={link('shop')} className="mobile-link-strong">
                All Products
              </a>
              {categories.map((cat) => (
                <a key={cat.slug} href={link(`category/${cat.slug}`)}>
                  <span>{cat.name}</span>
                  <small>{cat.mood}</small>
                </a>
              ))}
            </div>
            <div className="mobile-drawer-group">
              <p className="eyebrow">Discovery &amp; Editorial</p>
              <a href={link('collections')}>Curated Collections</a>
              <a href={link('beauty-finder')}>Beauty Finder</a>
              <a href={link('shade-finder')}>Makeup Shade Finder</a>
              <a href={link('routine-builder')}>Skincare Routine Builder</a>
              <a href={link('ingredients')}>Ingredient Glossary</a>
              <a href={link('rituals')}>Bundle Builder</a>
              <a href={link('journal')}>Editorial Journal</a>
              <a href={link('about')}>About GLOSSÉ</a>
            </div>
            <div className="mobile-drawer-footer">
              <a href={link('wishlist')} className="button button-outline">
                Wishlist ({saved.length})
              </a>
              <a href={link('cart')} className="button button-dark">
                View Bag ({cartCount})
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
