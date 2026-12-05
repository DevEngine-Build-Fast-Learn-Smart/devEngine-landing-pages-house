import { useState } from 'react'
import { navLinks, site } from '../../data/site.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { useScrolledPast } from '../../hooks/useScrollPosition.ts'
import { go, scrollToTop } from '../../lib/scroll.ts'
import { MobileMenu } from './MobileMenu.tsx'

const SECTION_IDS = ['work', 'studio', 'services', 'journal', 'contact'] as const

export function Header() {
  const scrolled = useScrolledPast(24)
  const active = useActiveSection(SECTION_IDS)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-500 ${
        scrolled ? 'border-rule bg-paper/92 backdrop-blur-md' : 'border-transparent bg-paper'
      }`}
    >
      <div className="wrap flex h-(--nav-height) items-center gap-4">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            scrollToTop()
          }}
          className="flex items-baseline gap-2"
          aria-label={`${site.name} — back to top`}
        >
          <span className="text-[1.05rem] font-extrabold tracking-[-0.02em] [font-variation-settings:'wdth'_125]">{site.name}</span>
          <span className="mono hidden text-muted xs:inline">({site.edition})</span>
        </a>

        <nav aria-label="Primary" className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={go(link.id)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className="group flex items-start gap-1.5 py-2.5 text-[0.9375rem] font-medium"
                >
                  <span className="mono pt-px text-[0.625rem] text-muted transition-colors group-aria-[current=true]:text-cobalt">{link.index}</span>
                  <span className="link">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a
            href="#contact"
            onClick={go('contact')}
            aria-current={active === 'contact' ? 'true' : undefined}
            className="link mr-3 hidden py-1 text-[0.9375rem] font-medium md:inline-block"
          >
            Contact
          </a>
          <a href="#contact" onClick={go('contact')} className="btn btn-cobalt hidden min-h-10 py-2 sm:inline-flex" data-cursor="Inquire">
            Start a project <span aria-hidden="true" className="arrow">→</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="btn btn-line min-h-10 gap-3 py-2 lg:hidden"
          >
            Menu
            <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-2/3 bg-current" />
            </span>
          </button>
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
