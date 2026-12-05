import type { CSSProperties, MouseEvent } from 'react'
import { navLinks, site } from '../../data/site.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { CloseIcon } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'
import { Wordmark } from './Wordmark.tsx'

interface MobileNavigationProps {
  open: boolean
  onClose: () => void
}

/**
 * Full-screen overlay menu for phones and tablets.
 * Built on <dialog>: focus is trapped inside and returned to the Menu button on close,
 * Escape closes it, and page scroll is locked while open.
 */
export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    onClose()
    // Wait for the exit animation so the scroll lock is released before scrolling.
    window.setTimeout(() => scrollToSection(id), 360)
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy="mobile-nav-title" className="mobile-nav">
      <div className="flex min-h-dvh w-full flex-col bg-night text-ivory">
        <div className="container-wide flex h-[var(--nav-height)] shrink-0 items-center justify-between">
          <Wordmark />
          <h2 id="mobile-nav-title" className="sr-only">
            Site menu
          </h2>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="-mr-3 flex min-h-12 min-w-12 items-center gap-3 px-3"
          >
            <span className="label">Close</span>
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Mobile" className="container-wide flex flex-1 flex-col justify-center py-10">
          <ol className="grid gap-1">
            {navLinks.map((link, index) => (
              <li key={link.id} className="mobile-nav-item" style={{ '--i': index } as CSSProperties}>
                <a
                  href={`#${link.id}`}
                  onClick={(event) => navigate(event, link.id)}
                  className="group flex items-baseline gap-5 border-b border-ivory/10 py-3"
                >
                  <span className="label w-6 text-bronze">{String(index + 1).padStart(2, '0')}</span>
                  <span className="font-display text-[clamp(2.25rem,9vw,4.5rem)] leading-[1.05] transition-transform duration-500 group-hover:translate-x-2 group-focus-visible:translate-x-2">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="container-wide mobile-nav-item grid shrink-0 gap-4 pb-[max(2rem,env(safe-area-inset-bottom))] text-sm text-mist sm:flex sm:items-end sm:justify-between">
          <div>
            <p className="label mb-2 text-bronze">Studio</p>
            <a className="link-draw inline-block py-1 text-ivory" href={`mailto:${site.contactEmail}`}>
              {site.contactEmail}
            </a>
            <p className="mt-1">{site.location}</p>
          </div>
          <a
            href="#contact"
            onClick={(event) => navigate(event, 'contact')}
            className="btn btn-solid-light self-start"
          >
            Private consultation
          </a>
        </div>
      </div>
    </Modal>
  )
}
