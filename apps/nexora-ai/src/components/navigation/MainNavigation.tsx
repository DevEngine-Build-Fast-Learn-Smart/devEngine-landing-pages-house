import { useState, type MouseEvent } from 'react'
import { navLinks } from '../../data/site.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { useScrolledPast } from '../../hooks/useScrollPosition.ts'
import { scrollToSection, scrollToTop } from '../../lib/scroll.ts'
import { MenuIcon } from '../ui/Icons.tsx'
import { MobileNavigation } from './MobileNavigation.tsx'
import { SignInNotice } from './SignInNotice.tsx'
import { Wordmark } from './Wordmark.tsx'

const sectionIds = navLinks.map((link) => link.id)

export function MainNavigation() {
  const scrolled = useScrolledPast(24)
  const active = useActiveSection(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)
  const [signInOpen, setSignInOpen] = useState(false)

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    scrollToSection(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled ? 'border-b border-line bg-midnight/80 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <div className="container-wide flex h-[var(--nav-height)] items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault()
              scrollToTop()
            }}
            className="-m-2 rounded-lg p-2"
          >
            <Wordmark />
            <span className="sr-only">— back to top</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-line/80 bg-deep/60 p-1">
              {navLinks.map((link) => {
                const current = active === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(event) => go(event, link.id)}
                      aria-current={current ? 'true' : undefined}
                      className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                        current ? 'bg-surface-2 text-fg' : 'text-fg-2 hover:text-fg'
                      }`}
                    >
                      {current && <span aria-hidden="true" className="absolute top-1/2 left-2 size-1 -translate-y-1/2 rounded-full bg-lime" />}
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSignInOpen(true)}
              aria-haspopup="dialog"
              className="hidden min-h-11 rounded-full px-4 text-sm font-medium text-fg-2 transition-colors hover:text-fg sm:block"
            >
              Sign in
            </button>
            <a href="#pricing" onClick={(event) => go(event, 'pricing')} className="btn btn-primary btn-sm hidden xs:inline-flex">
              Get started
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className="flex size-11 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-line-strong lg:hidden"
            >
              <MenuIcon />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </div>

      <MobileNavigation
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSignIn={() => {
          setMenuOpen(false)
          window.setTimeout(() => setSignInOpen(true), 340)
        }}
      />
      <SignInNotice open={signInOpen} onClose={() => setSignInOpen(false)} />
    </header>
  )
}
