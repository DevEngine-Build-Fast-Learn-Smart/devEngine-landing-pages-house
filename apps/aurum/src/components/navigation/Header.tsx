import { navLinks } from '../../data/site.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { useScrolledPast } from '../../hooks/useScrollPosition.ts'
import { go, scrollToTop } from '../../lib/scroll.ts'
import { useStore } from '../../state/store.tsx'
import { Wordmark } from '../ui/Brand.tsx'
import { MenuIcon } from '../ui/Icons.tsx'

const IDS = navLinks.map((l) => l.id)

export function Header() {
  const { state, dispatch } = useStore()
  const scrolled = useScrolledPast(24)
  const active = useActiveSection(IDS)
  return (
    <header data-scrolled={scrolled} className="site-header fixed inset-x-0 z-40" style={{ top: scrolled ? 0 : 'var(--announce-h, 0px)' }}>
      <div className="wrap flex h-(--header-h) items-center gap-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToTop()
          }}
          className="shrink-0 py-2 text-[0.95rem] text-navy sm:text-[1.05rem]"
        >
          <Wordmark />
        </a>
        <nav aria-label="Primary" className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-white/70 p-1">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  aria-current={active === l.id ? 'true' : undefined}
                  className="block rounded-full px-4 py-2 text-[0.875rem] font-medium text-ink transition-colors hover:bg-surface aria-[current=true]:bg-navy aria-[current=true]:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <button type="button" className="btn btn-sm hidden text-navy hover:bg-white sm:inline-flex" onClick={() => dispatch({ type: 'sign-in', open: true })} aria-haspopup="dialog">
            Sign in
          </button>
          <a href="#overview" onClick={go('overview')} className="btn btn-navy btn-sm">
            Explore demo
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-navy hover:bg-white lg:hidden"
            onClick={() => dispatch({ type: 'menu', open: true })}
            aria-haspopup="dialog"
            aria-expanded={state.menuOpen}
            aria-label="Open menu"
          >
            <MenuIcon size={22} />
          </button>
        </div>
      </div>
    </header>
  )
}
