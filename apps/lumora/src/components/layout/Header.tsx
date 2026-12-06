import { useEffect, useId, useRef, useState } from 'react'
import { categories } from '../../data/categories.ts'
import { nav } from '../../data/site.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { useScrolledPast } from '../../hooks/useScrollPosition.ts'
import { categoryCount } from '../../lib/catalog.ts'
import { focusSearch, go, scrollToTop } from '../../lib/scroll.ts'
import { useUi } from '../../lib/ui.tsx'
import { CategoryGlyph } from '../art/CategoryGlyph.tsx'
import { Icon } from '../art/Icon.tsx'
import { Logo } from '../art/Logo.tsx'
import { MobileMenu } from './MobileMenu.tsx'

const sectionIds = nav.map((n) => n.id)

export function Header() {
  const scrolled = useScrolledPast(24)
  const active = useActiveSection(sectionIds)
  const { open, exploreCategory } = useUi()
  const [mega, setMega] = useState(false)
  const [menu, setMenu] = useState(false)
  const megaId = useId()
  const megaRef = useRef<HTMLLIElement>(null)

  // Close the mega-menu on outside click and Escape (returning focus to its trigger).
  useEffect(() => {
    if (!mega) return
    const onDown = (e: PointerEvent) => {
      if (!megaRef.current?.contains(e.target as Node)) setMega(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMega(false)
        megaRef.current?.querySelector<HTMLButtonElement>('button[aria-expanded]')?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [mega])

  return (
    <header className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${scrolled || mega ? 'bg-paper/92 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'bg-paper'}`}>
      <a href="#main" className="sr-only-focusable btn btn-primary btn-sm absolute top-3 left-3 z-50">
        Skip to content
      </a>
      <div className="wrap flex h-[var(--header-h)] items-center gap-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToTop()
          }}
          className="-ml-1 rounded-lg p-1"
          aria-label="LUMORA — back to top"
        >
          <Logo />
        </a>

        <nav aria-label="Primary" className="ml-6 hidden lg:block">
          <ul className="flex items-center gap-1">
            <li ref={megaRef} className="relative">
              <button
                type="button"
                aria-expanded={mega}
                aria-controls={megaId}
                onClick={() => setMega((m) => !m)}
                className={`flex min-h-11 items-center gap-1 rounded-full px-3.5 text-[0.9375rem] font-medium hover:bg-blue-soft ${active === 'explore' ? 'text-cobalt' : ''}`}
              >
                Explore <Icon name="chevron" className={`size-4 transition-transform duration-300 ${mega ? 'rotate-180' : ''}`} />
              </button>
              <div id={megaId} hidden={!mega} className="swap-in absolute top-[calc(100%+0.75rem)] left-0 w-[40rem] rounded-[1.5rem] bg-white p-3 shadow-[var(--shadow-lift)] ring-1 ring-line">
                <p className="label px-3 pt-2 pb-3 text-muted">Browse by category</p>
                <ul className="grid grid-cols-2 gap-1">
                  {categories.map((c) => (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setMega(false)
                          exploreCategory(c.id)
                        }}
                        className="flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-colors hover:bg-paper"
                      >
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl" style={{ background: c.tone }}>
                          <CategoryGlyph id={c.id} className="size-6" color={c.ink} />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold">{c.name}</span>
                          <span className="num block text-xs text-muted">{categoryCount(c.id)} courses</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex items-center justify-between rounded-2xl bg-blue-soft px-4 py-3 text-sm">
                  <span>Not sure where to start? Follow a learning path.</span>
                  <a href="#paths" onClick={(e) => { setMega(false); go('paths')(e) }} className="link">
                    See paths
                  </a>
                </div>
              </div>
            </li>
            {nav.slice(1).map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`flex min-h-11 items-center rounded-full px-3.5 text-[0.9375rem] font-medium transition-colors hover:bg-blue-soft ${active === item.id ? 'text-cobalt' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <button type="button" onClick={focusSearch} className="icon-btn" aria-label="Search courses">
            <Icon name="search" />
          </button>
          <button type="button" onClick={() => open({ kind: 'signin' })} className="hidden min-h-11 rounded-full px-3.5 text-[0.9375rem] font-medium hover:bg-blue-soft md:block">
            Sign In
          </button>
          <a href="#explore" onClick={go('explore')} className="btn btn-primary btn-sm hidden sm:inline-flex">
            Start Learning
          </a>
          <button type="button" onClick={() => setMenu(true)} className="icon-btn lg:hidden" aria-label="Open menu" aria-haspopup="dialog">
            <Icon name="menu" />
          </button>
        </div>
      </div>
      <MobileMenu open={menu} onClose={() => setMenu(false)} />
    </header>
  )
}
