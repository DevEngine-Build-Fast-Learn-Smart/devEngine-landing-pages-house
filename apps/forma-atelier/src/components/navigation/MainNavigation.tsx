import { useState, type MouseEvent } from 'react'
import { navLinks } from '../../data/site.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { useScrolledPast } from '../../hooks/useScrollPosition.ts'
import { scrollToSection, scrollToTop } from '../../lib/scroll.ts'
import { MobileNavigation } from './MobileNavigation.tsx'
import { Wordmark } from './Wordmark.tsx'

const sectionIds = navLinks.map((link) => link.id)

export function MainNavigation() {
  const scrolled = useScrolledPast(48)
  const active = useActiveSection(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)

  const onNavigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    scrollToSection(id)
  }

  // Over the hero the bar is transparent with light type; once scrolled it becomes a solid ivory band.
  const surface = scrolled
    ? 'bg-ivory/92 text-ink shadow-[0_1px_0_rgba(32,33,30,0.08)] backdrop-blur-md'
    : 'bg-transparent text-ivory'

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow] duration-500 ${surface}`}>
      <div className="container-wide flex h-[var(--nav-height)] items-center justify-between gap-6">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            scrollToTop()
          }}
          className="-my-2 py-2"
        >
          <span className="xs:hidden">
            <Wordmark compact />
          </span>
          <span className="hidden xs:inline">
            <Wordmark />
          </span>
          <span className="sr-only"> — back to top</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(event) => onNavigate(event, link.id)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className="link-draw py-2 text-[0.8125rem] font-medium tracking-[0.12em] uppercase"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(event) => onNavigate(event, 'contact')}
            className={`btn hidden md:inline-flex ${scrolled ? 'btn-outline-dark' : 'btn-outline-light'}`}
          >
            Private consultation
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="group -mr-3 flex min-h-12 min-w-12 items-center gap-3 px-3 lg:hidden"
          >
            <span className="label">Menu</span>
            <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
              <span className="h-px w-full bg-current transition-transform duration-500 group-hover:translate-x-1" />
              <span className="h-px w-2/3 bg-current transition-[width] duration-500 group-hover:w-full" />
            </span>
          </button>
        </div>
      </div>

      <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
