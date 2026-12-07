import { useEffect, useId, useState } from 'react'
import { categories } from '../data/catalog.ts'
import { link, type Route } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'

function Count({ value, label }: { value: number; label: string }) {
  return (
    <>
      {value > 0 && (
        <span className="count" aria-hidden="true">
          {value}
        </span>
      )}
      <span className="sr-only">
        {label}, {value} {value === 1 ? 'item' : 'items'}
      </span>
    </>
  )
}

export function Header({ route }: { route: Route }) {
  const { count, saved, compared, open } = useShop()
  const [menu, setMenu] = useState(false)
  const menuId = useId()
  const [prevRoute, setPrevRoute] = useState(route)
  if (prevRoute !== route) {
    setPrevRoute(route)
    setMenu(false)
  }

  useEffect(() => {
    if (!menu) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  const current = (slug?: string, page = 'category') => (route.page === page && route.value === slug ? 'page' : undefined)

  return (
    <>
      <aside className="announcement" aria-label="Announcement">
        <p>
          <span className="announcement-dot" aria-hidden="true" />
          Discover technology that moves with you.
          <span className="announcement-note">Prices, stock and checkout are sample content.</span>
        </p>
      </aside>
      <header className="header">
        <div className="header-inner shell">
          <a className="wordmark" href={link('')} aria-label="VOLTÉ home">
            VOLTÉ
          </a>
          <nav className="nav" aria-label="Main">
            <a href={link('shop')} aria-current={route.page === 'shop' ? 'page' : undefined}>
              Shop all
            </a>
            {categories.map((c) => (
              <a key={c.slug} href={link(`category/${c.slug}`)} aria-current={current(c.slug)}>
                {c.name}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button type="button" className="icon-btn ghost" onClick={() => open({ kind: 'search' })} aria-label="Search products">
              <Icon name="search" />
            </button>
            <a className="icon-btn ghost hide-xs" href={link('wishlist')} aria-current={route.page === 'wishlist' ? 'page' : undefined}>
              <Icon name="heart" />
              <Count value={saved.length} label="Saved" />
            </a>
            <a className="icon-btn ghost hide-xs" href={link('compare')} aria-current={route.page === 'compare' ? 'page' : undefined}>
              <Icon name="compare" />
              <Count value={compared.length} label="Compare" />
            </a>
            <button type="button" className="icon-btn ghost" onClick={() => open({ kind: 'bag' })}>
              <Icon name="bag" />
              <Count value={count} label="Bag" />
            </button>
            <button
              type="button"
              className="icon-btn ghost menu-btn"
              aria-expanded={menu}
              aria-controls={menuId}
              onClick={() => setMenu((value) => !value)}
            >
              <Icon name={menu ? 'close' : 'menu'} />
              <span className="sr-only">{menu ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>
        {menu && (
          <nav id={menuId} className="mobile-menu" aria-label="Mobile">
            <div className="shell">
              <a className="mobile-menu-all" href={link('shop')}>
                Shop all technology <Icon name="arrow" className="icon icon-sm" />
              </a>
              <div className="mobile-menu-grid">
                {categories.map((c) => (
                  <a key={c.slug} href={link(`category/${c.slug}`)}>
                    <Icon name={c.slug as 'mobile'} />
                    {c.name}
                  </a>
                ))}
              </div>
              <div className="mobile-menu-links">
                <a href={link('wishlist')}>Saved ({saved.length})</a>
                <a href={link('compare')}>Compare ({compared.length})</a>
                <a href={link('cart')}>Bag ({count})</a>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
