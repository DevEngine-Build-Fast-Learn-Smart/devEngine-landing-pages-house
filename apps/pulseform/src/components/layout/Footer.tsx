import { navLinks, site } from '../../data/site.ts'
import { programs } from '../../data/programs.ts'
import { go, scrollToTop } from '../../lib/scroll.ts'
import { useStore } from '../../state/store.tsx'
import { ArrowUp, ArrowUpRight, InfoIcon, Wordmark } from '../ui/Icons.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'

const STUDIO = [
  ['schedule', 'Class Schedule'],
  ['coaches', 'Coaching'],
  ['personal-training', 'Personal Training'],
  ['membership', 'Membership'],
  ['first-visit', 'First Visit'],
  ['faq', 'FAQ'],
] as const

export function Footer() {
  const { dispatch } = useStore()
  const linkCls = 'link inline-flex min-h-7 items-center text-grey hover:text-white'
  return (
    <footer className="relative overflow-hidden bg-carbon pb-24 lg:pb-0">
      <div className="wrap pt-20 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                scrollToTop()
              }}
              className="inline-block text-[2rem] text-white"
              aria-label="PULSEFORM — back to top"
            >
              <Wordmark />
            </a>
            <p className="display d-md mt-6 max-w-sm text-white">{site.philosophy}</p>
            <p className="mt-4 max-w-sm text-grey">{site.statement}</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <nav aria-label="Footer: training programs">
              <h2 className="label text-white">Programs</h2>
              <ul className="mt-4 space-y-1">
                {programs.map((p) => (
                  <li key={p.id}>
                    <a
                      href="#schedule"
                      onClick={(e) => {
                        dispatch({ type: 'schedule', program: p.id })
                        go('schedule')(e)
                      }}
                      className={linkCls}
                    >
                      {p.name} <span className="sr-only">— view {p.category} classes</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Footer: studio">
              <h2 className="label text-white">Studio</h2>
              <ul className="mt-4 space-y-1">
                {STUDIO.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={go(id)} className={linkCls}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="label text-white">Explore</h2>
              <ul className="mt-4 space-y-1">
                {navLinks.slice(0, 1).map((l) => (
                  <li key={l.id}>
                    <a href={`#${l.id}`} onClick={go(l.id)} className={linkCls}>
                      Training System
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#journal" onClick={go('journal')} className={linkCls}>
                    Journal
                  </a>
                </li>
                <li>
                  <a href={site.legal.contactUrl} target="_blank" rel="noreferrer" className={`${linkCls} gap-1`}>
                    Contact DevEngine <ArrowUpRight size={13} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
                {site.socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noreferrer" className={linkCls}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.8125rem] text-grey">
                A concept without an address — PULSEFORM exists only on this page. A real studio would list its location, hours and contact
                details here.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-16 flex max-w-4xl items-start gap-3 rounded-[var(--radius)] border border-line p-4 text-[0.8125rem] text-grey sm:p-5">
          <InfoIcon size={16} className="mt-0.5 shrink-0 text-lime" />
          <span>{site.disclosure}</span>
        </p>

        <LicenceNotice />

        <div className="mt-12 flex flex-col gap-4 border-t border-line py-6 text-[0.8125rem] text-grey sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
          </p>
          <p className="num">Design No. {site.edition} — a DevEngine website concept</p>
          <button type="button" onClick={scrollToTop} className="btn btn-sm btn-line self-start sm:self-auto">
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
      {/* Decorative oversized wordmark, drawn as SVG so it scales to any width without overflow. */}
      <svg aria-hidden="true" focusable="false" viewBox="0 0 1000 190" className="pointer-events-none mt-6 block w-full select-none" preserveAspectRatio="xMidYMax meet">
        <text x="500" y="182" textAnchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs" fill="var(--color-surface)" style={{ font: '800 232px var(--font-display)', textTransform: 'uppercase' }}>
          PULSEFORM
        </text>
      </svg>
    </footer>
  )
}
