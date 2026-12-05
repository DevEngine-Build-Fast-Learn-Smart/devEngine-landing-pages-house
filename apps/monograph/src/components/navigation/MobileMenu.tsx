import { navLinks, site } from '../../data/site.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { cssVars } from '../../lib/style.ts'
import { Modal } from '../ui/Modal.tsx'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

const LINKS = [...navLinks, { id: 'contact', label: 'Contact', index: '05' }] as const

/** Full-screen index overlay for small screens (native <dialog>: focus trap, Escape, inert page). */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const navigate = (id: string) => {
    onClose()
    // Wait for the dialog to release the scroll lock before scrolling.
    window.setTimeout(() => scrollToSection(id), 380)
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy="menu-title" className="is-scroll">
      <div className="sheet flex min-h-full flex-col bg-ink text-paper">
        <div className="wrap flex h-(--nav-height) items-center justify-between border-b border-white/15">
          <p id="menu-title" className="text-[1.05rem] font-extrabold [font-variation-settings:'wdth'_125]">
            {site.name} <span className="mono font-normal text-dim">/ Index</span>
          </p>
          <button type="button" onClick={onClose} className="btn btn-paper min-h-10 py-2" aria-label="Close menu">
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap flex-1 py-8">
          <ul>
            {LINKS.map((link, i) => (
              <li key={link.id} className="menu-item border-b border-white/15" style={cssVars({ '--i': i })}>
                <a
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate(link.id)
                  }}
                  className="group flex items-baseline gap-4 py-4"
                >
                  <span className="mono text-dim group-hover:text-cobalt-soft">{link.index}</span>
                  <span className="display-lg transition-[font-variation-settings] duration-500 group-hover:[font-variation-settings:'wdth'_125]">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap menu-item grid gap-6 pb-10 sm:grid-cols-2" style={cssVars({ '--i': 6 })}>
          <p className="max-w-xs text-dim">{site.statement}</p>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault()
                navigate('contact')
              }}
              className="btn btn-cobalt"
            >
              Start a project <span aria-hidden="true" className="arrow">→</span>
            </a>
            <p className="mono text-dim">{site.contactEmail}</p>
          </div>
        </div>
      </div>
    </Modal>
  )
}
