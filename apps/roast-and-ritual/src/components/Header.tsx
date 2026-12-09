import { useEffect, useState } from 'react'
import { useShop } from '../lib/shop.tsx'
import { navLinks } from '../data/content.ts'
import { Icon, Mark } from './Icon.tsx'

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`}>
      <Mark className="size-7 shrink-0" />
      <span>
        ROAST <span className="wordmark__amp">&amp;</span> RITUAL
      </span>
    </span>
  )
}

export function Header() {
  const { open, count, wishlist, bump } = useShop()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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
        <a href="#top" className="header__brand" aria-label="ROAST & RITUAL, back to top">
          <Wordmark />
        </a>
        <nav aria-label="Primary" className="header__nav">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header__actions">
          <button type="button" className="icon-btn" aria-label="Search coffee and tools" onClick={() => open({ type: 'search' })}>
            <Icon name="search" />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label={`Wishlist, ${wishlist.length} saved`}
            onClick={() => open({ type: 'wishlist' })}
          >
            <Icon name="heart" />
            {wishlist.length > 0 && <span className="count" aria-hidden="true">{wishlist.length}</span>}
          </button>
          <button type="button" className="icon-btn" aria-label={`Bag, ${count} items`} onClick={() => open({ type: 'bag' })}>
            <Icon name="bag" />
            {count > 0 && (
              <span key={bump} className="count count--bump" aria-hidden="true">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
