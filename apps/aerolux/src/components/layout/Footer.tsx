import { destinations } from '../../data/destinations.ts'
import { properties } from '../../data/properties.ts'
import { site } from '../../data/site.ts'
import { exploreDestination } from '../../lib/actions.ts'
import { go, scrollToTop } from '../../lib/scroll.ts'
import { useStore } from '../../state/store.tsx'
import { Contours, Wordmark } from '../ui/Brand.tsx'
import { ArrowUp } from '../ui/Icons.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'

export function Footer() {
  const { dispatch } = useStore()
  const socials = site.socials.filter((s) => s.href)
  const linkBtn = 'link py-0.5 text-left text-pearl hover:text-ivory'

  return (
    <footer className="on-dark relative overflow-hidden bg-ocean text-ivory">
      <Contours className="pointer-events-none absolute -top-32 -right-48 size-[46rem] text-gold-soft/15" seed={9} />
      <div className="wrap relative pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[1.5rem]">
              <Wordmark />
            </p>
            <p className="mt-6 max-w-sm text-mist">{site.statement}</p>
            <p className="display mt-4 text-[1.2rem] text-pearl italic">{site.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            <nav aria-label="Destinations">
              <h2 className="eyebrow text-gold-soft">Destinations</h2>
              <ul className="mt-4 space-y-2">
                {destinations.map((d) => (
                  <li key={d.id}>
                    <button type="button" className={linkBtn} onClick={() => exploreDestination(dispatch, d.id, 'destinations')}>
                      {d.name}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Stays">
              <h2 className="eyebrow text-gold-soft">The collection</h2>
              <ul className="mt-4 space-y-2">
                {properties.map((p) => (
                  <li key={p.id}>
                    <button type="button" className={linkBtn} onClick={() => dispatch({ type: 'open-property', id: p.id })}>
                      {p.name.replace(' Private Island', '')}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Explore">
              <h2 className="eyebrow text-gold-soft">Explore</h2>
              <ul className="mt-4 space-y-2">
                {[
                  ['stays', 'All stays'],
                  ['experiences', 'Experiences'],
                  ['curated', 'Curated journeys'],
                  ['chapters', 'Destination stories'],
                  ['journal', 'Journal'],
                ].map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={go(id)} className={`${linkBtn} inline-block`}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="eyebrow text-gold-soft">Plan</h2>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href="#inquiry" onClick={go('inquiry')} className={`${linkBtn} inline-block`}>
                    Reservation inquiry
                  </a>
                </li>
                <li>
                  <a href="#letters" onClick={go('letters')} className={`${linkBtn} inline-block`}>
                    Letters from elsewhere
                  </a>
                </li>
                {site.inquiryEmail && (
                  <li>
                    <a href={`mailto:${site.inquiryEmail}`} className={`${linkBtn} inline-block`}>
                      {site.inquiryEmail}
                    </a>
                  </li>
                )}
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className={`${linkBtn} inline-block`}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              {!site.inquiryEmail && <p className="meta mt-4 text-mist">Contact details appear here once configured.</p>}
            </div>
          </div>
        </div>

        <div className="mt-16">
          <LicenceNotice />
        </div>

        <div className="flex flex-col gap-4 border-t border-ivory/15 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta text-mist">
            © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
          </p>
          <p className="meta text-mist">Design No. {site.edition} — a DevEngine website concept · Properties shown are conceptual</p>
          <button type="button" onClick={scrollToTop} className="btn btn-line-light min-h-11 px-5">
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
