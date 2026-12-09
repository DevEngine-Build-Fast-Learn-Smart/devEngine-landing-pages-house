import { useEffect, useState } from 'react'
import { navLinks } from '../data/content.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon, Wordmark } from './Icon.tsx'

export function Header() {
  const { open, count, wishlist, bump, shop, filter } = useShop()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="shell header__inner">
        <button type="button" className="icon-btn menu-btn" aria-label="Open menu" onClick={() => open({ type: 'menu' })}>
          <Icon name="menu" />
        </button>
        <a href="#top" className="header__brand" aria-label="NOTEFORM, back to top">
          <Wordmark />
        </a>
        <nav aria-label="Primary" className="header__nav">
          <ul>
            {navLinks.map((l) => (
              <li key={l.label}>
                <a
                  href="#shop"
                  className="nav-link"
                  aria-current={scrolled && filter === l.filter ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    shop(l.filter)
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header__actions">
          <button type="button" className="icon-btn" aria-label="Search stationery" onClick={() => open({ type: 'search' })}>
            <Icon name="search" />
          </button>
          <button type="button" className="icon-btn wish-btn" aria-label={`Wishlist, ${wishlist.length} saved`} onClick={() => open({ type: 'wishlist' })}>
            <Icon name="heart" />
            {wishlist.length > 0 && <span className="count" aria-hidden="true">{wishlist.length}</span>}
          </button>
          <button type="button" className="icon-btn" aria-label={`Shopping bag, ${count} items`} onClick={() => open({ type: 'bag' })}>
            <Icon name="bag" />
            {count > 0 && <span key={bump} className="count count--bump" aria-hidden="true">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  )
}
