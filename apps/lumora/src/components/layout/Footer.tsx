import { footerLinks, footerProduct, site } from '../../data/site.ts'
import { go, scrollToTop } from '../../lib/scroll.ts'
import { Icon } from '../art/Icon.tsx'
import { Logo } from '../art/Logo.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-ink-deep pt-20 pb-10">
      <div className="wrap relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="dark" />
            <p className="mt-6 max-w-sm text-on-dark-muted">{site.description}</p>
            <p className="mt-6 font-display text-2xl font-semibold tracking-tight">{site.tagline}</p>
          </div>
          <nav aria-label="Footer — explore" className="lg:col-span-3 lg:col-start-7">
            <h2 className="label text-on-dark-muted">Explore</h2>
            <ul className="mt-4 space-y-1">
              {footerLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={go(l.id)} className="inline-flex min-h-10 items-center hover:text-sky">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer — product preview" className="lg:col-span-3">
            <h2 className="label text-on-dark-muted">The experience</h2>
            <ul className="mt-4 space-y-1">
              {footerProduct.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={go(l.id)} className="inline-flex min-h-10 items-center hover:text-sky">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 rounded-2xl border border-line-dark p-5 text-sm text-on-dark-muted sm:p-6">
          <p className="flex gap-3">
            <Icon name="info" className="mt-0.5 size-5 text-sky" />
            <span>{site.disclosure}</span>
          </p>
        </div>

        <LicenceNotice />

        <div className="mt-12 flex flex-col-reverse gap-4 border-t border-line-dark pt-6 text-sm text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.legal.copyrightYear} DevEngine. All Rights Reserved.</p>
          <button type="button" onClick={scrollToTop} className="inline-flex min-h-11 items-center gap-2 self-start font-semibold text-white hover:text-sky sm:self-auto">
            Back to top <Icon name="arrowUp" className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
