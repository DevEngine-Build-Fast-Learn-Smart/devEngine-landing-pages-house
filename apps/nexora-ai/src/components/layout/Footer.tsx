import type { MouseEvent } from 'react'
import { mailtoLink, site } from '../../data/site.ts'
import { scrollToSection, scrollToTop } from '../../lib/scroll.ts'
import { Wordmark } from '../navigation/Wordmark.tsx'
import { ArrowUp } from '../ui/Icons.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'

const columns = [
  {
    title: 'Platform',
    links: [
      { id: 'platform', label: 'Workspace' },
      { id: 'agents', label: 'AI agents' },
      { id: 'workflow', label: 'Workflow automation' },
      { id: 'analytics', label: 'Analytics' },
    ],
  },
  {
    title: 'Product',
    links: [
      { id: 'how-it-works', label: 'How it works' },
      { id: 'solutions', label: 'Use cases' },
      { id: 'pricing', label: 'Pricing' },
    ],
  },
  {
    title: 'Resources',
    links: [{ id: 'resources', label: 'FAQ' }],
  },
]

export function Footer() {
  const socials = site.socials.filter((s) => s.href)
  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    scrollToSection(id)
  }

  return (
    <footer className="relative border-t border-line bg-void pt-16 sm:pt-20">
      <div className="container-wide grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Wordmark />
          <p className="mt-5 max-w-sm text-sm text-fg-2">{site.description}</p>
          <p className="mt-4 font-display text-lg font-medium text-fg">{site.tagline}</p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
          {columns.map((col) => (
            <nav key={col.title} aria-label={`Footer — ${col.title}`}>
              <p className="eyebrow text-[0.6875rem] text-muted">{col.title}</p>
              <ul className="mt-4 grid gap-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.id}>
                    <a href={`#${link.id}`} onClick={(e) => go(e, link.id)} className="inline-block py-0.5 text-fg-2 transition-colors hover:text-lime">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <p className="eyebrow text-[0.6875rem] text-muted">Contact</p>
            <ul className="mt-4 grid gap-2.5 text-sm">
              <li>
                <a href={mailtoLink('NEXORA AI — hello')} className="inline-block py-0.5 break-all text-fg-2 transition-colors hover:text-lime">
                  {site.contactEmail}
                </a>
              </li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="inline-block py-0.5 text-fg-2 hover:text-lime">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <LicenceNotice />

      <div className="mt-12 border-t border-line">
        <div className="container-wide flex flex-col gap-4 py-6 text-[0.8125rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
          </p>
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault()
              scrollToTop()
            }}
            className="group -my-2 flex min-h-11 items-center gap-2 self-start py-2 font-medium text-fg sm:self-auto"
          >
            Back to top
            <span className="flex size-8 items-center justify-center rounded-full border border-line-strong transition-colors group-hover:border-lime group-hover:text-lime">
              <ArrowUp size={15} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
