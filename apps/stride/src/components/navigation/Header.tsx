import { useEffect, useRef, useState } from 'react'
import { site } from '../../data/site.ts'
import { useStore } from '../../hooks/useStore.tsx'
import { Icon } from '../ui/Icon.tsx'

export function Header() {
  const { activeCollection, newDropsOnly, bagCount, wishlist, jumpToSection, openOverlay } = useStore()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onClick)
    }
  }, [mobileOpen])

  const navBtnClass = (active: boolean) =>
    `whitespace-nowrap px-1.5 lg:px-2.5 py-1 text-[0.79rem] lg:text-[0.82rem] font-semibold transition-colors ${
      active ? 'text-orange-ink underline decoration-2 underline-offset-8' : 'text-stride-black hover:text-orange-ink'
    }`

  const handleNav = (id: string, col?: 'all' | 'lifestyle' | 'running' | 'training', onlyNew = false) => {
    setMobileOpen(false)
    jumpToSection(id, col, onlyNew)
  }

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b border-light-gray bg-pure-white/95 backdrop-blur-md transition-shadow ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-3 md:h-[72px]">
        {/* Mobile Toggle + Wordmark */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-light-gray text-stride-black md:hidden"
          >
            {mobileOpen ? <Icon.Close size={18} /> : <Icon.Menu size={18} />}
          </button>

          <button
            type="button"
            onClick={() => handleNav('hero', 'all', false)}
            className="flex items-center gap-2 text-left"
          >
            <svg width="26" height="22" viewBox="0 0 26 22" fill="none" aria-hidden="true">
              <path d="M1 19L9 3h5L6 19H1Z" fill="#111111" />
              <path d="M11 19L19 3h5L16 19h-5Z" fill="#FF5A24" />
            </svg>
            <span className="font-display text-[1.22rem] font-extrabold tracking-[-0.04em] text-stride-black sm:text-[1.35rem]">
              {site.name}
            </span>
          </button>
        </div>

        {/* Desktop Compact Single-Page Nav */}
        <nav aria-label="Primary single-page sections" className="hidden items-center gap-2 lg:gap-5 md:flex">
          <button
            type="button"
            onClick={() => handleNav('featured-grid', 'all', false)}
            className={navBtnClass(activeCollection === 'all' && !newDropsOnly)}
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => handleNav('featured-grid', 'lifestyle', false)}
            className={navBtnClass(activeCollection === 'lifestyle')}
          >
            Lifestyle
          </button>
          <button
            type="button"
            onClick={() => handleNav('featured-grid', 'running', false)}
            className={navBtnClass(activeCollection === 'running')}
          >
            Running
          </button>
          <button
            type="button"
            onClick={() => handleNav('featured-grid', 'training', false)}
            className={navBtnClass(activeCollection === 'training')}
          >
            Training
          </button>
          <button
            type="button"
            onClick={() => handleNav('featured-grid', 'all', true)}
            className={navBtnClass(newDropsOnly)}
          >
            New Drops
          </button>
        </nav>

        {/* Utility Overlays: Search, Wishlist, Bag */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => openOverlay({ kind: 'search' })}
            aria-label="Open sneaker search overlay"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-light-gray text-stride-black hover:border-stride-black"
          >
            <Icon.Search size={16} />
          </button>

          <button
            type="button"
            onClick={() => openOverlay({ kind: 'wishlist' })}
            aria-label={`Open saved wishlist (${wishlist.length} items)`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-light-gray text-stride-black hover:border-stride-black"
          >
            <Icon.Heart size={16} />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-ink px-1 font-mono text-[0.58rem] font-semibold text-pure-white">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => openOverlay({ kind: 'bag' })}
            aria-label={`Open shopping bag (${bagCount} items)`}
            className="stride-btn inline-flex h-9 items-center gap-2 rounded-full bg-stride-black px-3.5 text-[0.78rem] font-semibold text-pure-white hover:bg-orange-ink sm:px-4"
          >
            <Icon.Bag size={15} />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-electric-orange px-1.5 font-mono text-[0.68rem] font-semibold text-stride-black">
              {bagCount}
            </span>
          </button>
        </div>
      </div>

      <div className="stride-progress" aria-hidden="true" />

      {/* Mobile Compact Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-light-gray bg-pure-white px-4 py-4 md:hidden">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleNav('featured-grid', 'all', false)}
              className="rounded-xl bg-stride-black px-3 py-2.5 text-[0.82rem] font-semibold text-pure-white"
            >
              Shop All
            </button>
            <button
              type="button"
              onClick={() => handleNav('featured-grid', 'all', true)}
              className="rounded-xl bg-electric-orange px-3 py-2.5 text-[0.82rem] font-bold text-stride-black"
            >
              New Drops
            </button>
            <button
              type="button"
              onClick={() => handleNav('featured-grid', 'lifestyle', false)}
              className="rounded-xl border border-light-gray px-3 py-2 text-[0.8rem] font-semibold"
            >
              Lifestyle
            </button>
            <button
              type="button"
              onClick={() => handleNav('featured-grid', 'running', false)}
              className="rounded-xl border border-light-gray px-3 py-2 text-[0.8rem] font-semibold"
            >
              Running
            </button>
            <button
              type="button"
              onClick={() => handleNav('featured-grid', 'training', false)}
              className="rounded-xl border border-light-gray px-3 py-2 text-[0.8rem] font-semibold"
            >
              Training
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                openOverlay({ kind: 'size-guide' })
              }}
              className="rounded-xl border border-light-gray px-3 py-2 text-[0.8rem] font-semibold"
            >
              Size Guide
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
