import { navLinks, site } from '../../data/site.ts'
import { go, scrollToTop } from '../../lib/scroll.ts'
import { ArrowUp, InfoIcon, Wordmark } from '../ui/Icons.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'

const MORE = [
  ['journey', 'The Tasting Journey'],
  ['pairings', 'Beverage Pairings'],
  ['gallery', 'The Table'],
  ['reservation', 'Reservations'],
  ['faq', 'Questions'],
] as const

export function Footer() {
  const linkCls = 'link inline-block py-1 text-mist hover:text-ivory'
  return (
    <footer className="on-dark relative overflow-hidden bg-charcoal pb-24 lg:pb-0">
      <div className="wrap pt-20 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                scrollToTop()
              }}
              className="inline-block text-[1.6rem] text-ivory"
              aria-label="SAVORÉ — back to top"
            >
              <Wordmark />
            </a>
            <p className="display mt-6 max-w-sm text-[1.6rem] text-ivory italic">{site.tagline}</p>
            <p className="mt-3 max-w-sm text-mist">{site.statement}</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
            <nav aria-label="Footer: discover">
              <h2 className="eyebrow plain">Discover</h2>
              <ul className="mt-4 space-y-1">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <a href={`#${l.id}`} onClick={go(l.id)} className={linkCls}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Footer: the evening">
              <h2 className="eyebrow plain">The Evening</h2>
              <ul className="mt-4 space-y-1">
                {MORE.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={go(id)} className={linkCls}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="eyebrow plain">Visit</h2>
              <p className="mt-4 text-mist">
                A concept without an address — SAVORÉ exists only on this page. Opening hours, location and contact details would appear here
                for a real restaurant.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-16 flex max-w-4xl items-start gap-3 border border-line-dark p-4 text-[0.8125rem] text-mist sm:p-5">
          <InfoIcon size={16} className="mt-0.5 shrink-0 text-gold" />
          <span>{site.concept}</span>
        </p>

        <LicenceNotice />

        <div className="mt-12 flex flex-col gap-4 border-t border-line-dark py-6 text-[0.8125rem] text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
          </p>
          <p>Design No. {site.edition} — a DevEngine website concept</p>
          <button type="button" onClick={scrollToTop} className="btn btn-sm btn-line-light self-start sm:self-auto">
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
