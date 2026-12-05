import { useEffect, useId, useState } from 'react'

const NAV_LINKS = [
  { href: '#principles', label: 'Principles' },
  { href: '#questions', label: 'Questions' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  // Close the mobile menu with Escape, and when the viewport grows past the breakpoint.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    const media = window.matchMedia('(min-width: 48rem)')
    const onResize = () => media.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    media.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      media.removeEventListener('change', onResize)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface/85 backdrop-blur">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          Starter<span className="text-accent">.</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-muted">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a className="transition-colors hover:text-ink" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#questions" className="btn btn-primary hidden md:inline-flex">
          Read the checklist
        </a>

        <button
          type="button"
          className="btn btn-ghost md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id={menuId} aria-label="Mobile" className="border-t border-line md:hidden">
          <ul className="shell flex flex-col py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  className="block py-3 text-base text-muted hover:text-ink"
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
