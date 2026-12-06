import { site } from '../../data/site.ts'
import { go, scrollToTop } from '../../lib/scroll.ts'
import { useStore } from '../../state/store.tsx'
import { ArrowUp, Mark } from '../ui/Icons.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'

export function Footer() {
  const { dispatch } = useStore()
  const year = site.legal.copyrightYear
  const columns = [
    {
      title: 'Explore',
      links: [
        { id: 'residences', label: 'Properties' },
        { id: 'developments', label: 'Developments' },
        { id: 'locations', label: 'Locations' },
        { id: 'floor-plans', label: 'Floor plans' },
      ],
    },
    {
      title: 'VESTORA',
      links: [
        { id: 'approach', label: 'Approach' },
        { id: 'process', label: 'Process' },
        { id: 'journal', label: 'Journal' },
        { id: 'faq', label: 'Questions' },
      ],
    },
  ]
  return (
    <footer className="on-dark bg-ink pt-20 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-5">
            <p className="inline-flex items-center gap-3 text-ivory">
              <Mark size={34} />
              <span className="font-display text-[2.5rem] leading-none tracking-[0.2em]">VESTORA</span>
            </p>
            <p className="display mt-6 max-w-sm text-[1.6rem] leading-snug">
              <em>{site.tagline}</em>
            </p>
            <p className="muted mt-4 max-w-sm text-[0.9375rem]">{site.description}</p>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={`${c.title} links`} className="lg:col-span-2">
              <p className="label muted">{c.title}</p>
              <ul className="mt-4 grid gap-1">
                {c.links.map((l) => (
                  <li key={l.id}>
                    <a href={`#${l.id}`} onClick={go(l.id)} className="link inline-flex min-h-9 items-center text-[0.9375rem]">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 lg:col-span-3">
            <p className="label muted">Get in touch</p>
            <ul className="mt-4 grid gap-1">
              <li>
                <button type="button" className="link inline-flex min-h-9 items-center text-[0.9375rem]" onClick={() => dispatch({ type: 'inquiry', inquiry: { kind: 'property', propertyId: null } })}>
                  Property inquiry
                </button>
              </li>
              <li>
                <a href="#sell" onClick={go('sell')} className="link inline-flex min-h-9 items-center text-[0.9375rem]">
                  Sell With Us
                </a>
              </li>
              {site.contact.email && (
                <li>
                  <a href={`mailto:${site.contact.email}`} className="link inline-flex min-h-9 items-center text-[0.9375rem]">
                    {site.contact.email}
                  </a>
                </li>
              )}
              {site.socials.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="link inline-flex min-h-9 items-center text-[0.9375rem]">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="muted mt-4 text-[0.8125rem]">Inquiries in this concept are previews only — nothing is sent.</p>
          </div>
        </div>

        <div className="rule mt-16" />
        <p className="muted mt-8 max-w-4xl text-[0.8125rem] leading-relaxed">
          <strong className="font-semibold text-ivory">Disclosure.</strong> VESTORA is a fictional brand. All residences, developments, prices (a single
          demonstration currency, USD), specifications, floor plans, stages and locations shown are illustrative concepts — not real listings, offers,
          valuations or availability. No agency, licence or advisory service is represented. Photography is licensed stock imagery used for illustration.
        </p>

        <LicenceNotice />

        <div className="rule mt-10" />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[0.8125rem] text-taupe">© {year} DevEngine. All Rights Reserved.</p>
          <button type="button" onClick={scrollToTop} className="group inline-flex min-h-11 items-center gap-2 text-[0.8125rem] font-semibold">
            Back to top
            <span className="grid size-9 place-items-center rounded-full border border-ivory/40 transition-transform group-hover:-translate-y-0.5">
              <ArrowUp size={15} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
