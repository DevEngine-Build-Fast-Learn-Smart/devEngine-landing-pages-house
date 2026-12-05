import { navLinks, site } from '../../data/site.ts'
import { go, scrollToTop } from '../../lib/scroll.ts'
import { LicenceNotice } from './LicenceNotice.tsx'

const MORE = [
  { id: 'manifesto', label: 'Manifesto' },
  { id: 'process', label: 'Process' },
  { id: 'systems', label: 'Visual systems' },
  { id: 'experiments', label: 'Experiments' },
]

export function Footer() {
  const socials = site.socials.filter((s) => s.href)
  return (
    <footer className="border-t border-white/15 bg-ink text-paper">
      <div className="wrap pt-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <p className="text-2xl leading-tight">
              {site.tagline} <span className="serif text-[1.1em] text-cobalt-soft">{site.statement}</span>
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-2 md:col-start-7">
            <p className="label text-dim">Index</p>
            <ul className="mt-4 space-y-1.5">
              {[...navLinks, { id: 'contact', label: 'Contact', index: '05' }].map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={go(l.id)} className="link inline-block py-0.5">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-2">
            <p className="label text-dim">More</p>
            <ul className="mt-4 space-y-1.5">
              {MORE.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={go(l.id)} className="link inline-block py-0.5">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 md:col-span-2">
            <p className="label text-dim">Studio</p>
            <a href={`mailto:${site.contactEmail}`} className="link mt-4 inline-block break-all">
              {site.contactEmail}
            </a>
            {socials.length > 0 && (
              <ul className="mt-4 space-y-1.5">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="link inline-block py-0.5">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="@container mt-16 overflow-hidden" aria-hidden="true">
          <p className="text-center text-[12.8cqw] leading-[0.78] font-extrabold tracking-[-0.045em] [font-variation-settings:'wdth'_112]">
            {site.name}
          </p>
        </div>

        <LicenceNotice />

        <div className="flex flex-col gap-4 border-t border-white/15 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-dim">
            © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
          </p>
          <p className="mono text-dim">Design No. {site.edition} — a DevEngine website concept</p>
          <button type="button" onClick={scrollToTop} className="btn btn-line-light min-h-10 py-2" data-cursor="Top">
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
