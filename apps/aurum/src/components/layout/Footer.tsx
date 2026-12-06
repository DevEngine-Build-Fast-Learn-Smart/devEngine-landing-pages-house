import { navLinks, site } from '../../data/site.ts'
import { go, scrollToTop } from '../../lib/scroll.ts'
import { useStore } from '../../state/store.tsx'
import { Wordmark } from '../ui/Brand.tsx'
import { ArrowUp, InfoIcon } from '../ui/Icons.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'

const EXPLORE = [
  ['budgets', 'Budgets'],
  ['goals', 'Goals'],
  ['movement', 'Money movement'],
  ['history', 'Transaction history'],
  ['mobile', 'Mobile experience'],
  ['faq', 'Questions'],
] as const

export function Footer() {
  const { dispatch } = useStore()
  const socials = site.socials.filter((s) => s.href)
  const linkCls = 'link inline-block py-0.5 text-left text-mist hover:text-white'

  return (
    <footer className="on-dark relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 -right-48 size-[40rem] rounded-full border border-gold/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full border border-gold/10" />
      <div className="wrap relative pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                scrollToTop()
              }}
              className="inline-block text-[1.35rem]"
            >
              <Wordmark tone="light" />
            </a>
            <p className="mt-6 max-w-sm text-mist">{site.statement}</p>
            <p className="mt-3 font-display text-[1.1rem] font-semibold text-gold">{site.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <nav aria-label="Footer: product">
              <h2 className="eyebrow text-gold">Product</h2>
              <ul className="mt-4 space-y-2">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <a href={`#${l.id}`} onClick={go(l.id)} className={linkCls}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Footer: explore">
              <h2 className="eyebrow text-gold">Explore</h2>
              <ul className="mt-4 space-y-2">
                {EXPLORE.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={go(id)} className={linkCls}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="eyebrow text-gold">Demo</h2>
              <ul className="mt-4 space-y-2">
                <li>
                  <button type="button" onClick={() => dispatch({ type: 'sign-in', open: true })} className={linkCls}>
                    About sign in
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => dispatch({ type: 'quick', action: 'transfer' })} className={linkCls}>
                    Try a demo transfer
                  </button>
                </li>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className={linkCls}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-16 flex max-w-4xl items-start gap-2.5 rounded-[14px] border border-white/12 bg-white/[0.04] p-4 text-[0.8125rem] text-mist">
          <InfoIcon size={16} className="mt-0.5 shrink-0 text-mint" />
          <span>{site.disclaimer}</span>
        </p>

        <div className="mt-10">
          <LicenceNotice />
        </div>

        <div className="flex flex-col gap-4 border-t border-white/12 py-6 text-[0.8125rem] text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
          </p>
          <p>Design No. {site.edition} — a DevEngine website concept · Not a bank</p>
          <button type="button" onClick={scrollToTop} className="btn btn-ghost-light btn-sm self-start sm:self-auto">
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
