import { categories } from '../../data/categories.ts'
import { nav } from '../../data/site.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { CategoryGlyph } from '../art/CategoryGlyph.tsx'
import { Icon } from '../art/Icon.tsx'
import { Logo } from '../art/Logo.tsx'
import { Modal } from '../ui/Modal.tsx'

/** Full-screen mobile navigation — native <dialog> gives focus trap, Escape and inert page. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { open: openDialog, exploreCategory } = useUi()
  const goTo = (id: string) => {
    onClose()
    window.setTimeout(() => scrollToSection(id), 360)
  }
  return (
    <Modal open={open} onClose={onClose} labelledBy="mobile-menu-title">
      <div className="sheet flex flex-col">
        <div className="wrap flex h-[var(--header-h)] shrink-0 items-center justify-between">
          <Logo />
          <h2 id="mobile-menu-title" className="sr-only">
            Menu
          </h2>
          <button type="button" onClick={onClose} className="icon-btn" aria-label="Close menu">
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap flex-1 pb-8">
          <ul className="border-t border-line">
            {nav.map((item, i) => (
              <li key={item.id} className="menu-item border-b border-line" style={cssVars({ '--i': i })}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    goTo(item.id)
                  }}
                  className="flex min-h-14 items-center justify-between py-3 font-display text-2xl font-semibold tracking-tight"
                >
                  {item.label}
                  <Icon name="chevronRight" className="size-5 text-muted" />
                </a>
              </li>
            ))}
          </ul>
          <p className="label mt-8 text-muted">Categories</p>
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {categories.map((c, i) => (
              <li key={c.id} className="menu-item" style={cssVars({ '--i': i + 5 })}>
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    window.setTimeout(() => exploreCategory(c.id), 360)
                  }}
                  className="flex min-h-12 w-full items-center gap-2.5 rounded-2xl p-2.5 text-left text-sm font-semibold"
                  style={{ background: c.tone }}
                >
                  <CategoryGlyph id={c.id} className="size-6" color={c.ink} />
                  {c.short}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3 xs:grid-cols-2">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                onClose()
                window.setTimeout(() => openDialog({ kind: 'signin' }), 360)
              }}
            >
              Sign In
            </button>
            <button type="button" className="btn btn-primary" onClick={() => goTo('explore')}>
              Start Learning
            </button>
          </div>
        </nav>
      </div>
    </Modal>
  )
}
