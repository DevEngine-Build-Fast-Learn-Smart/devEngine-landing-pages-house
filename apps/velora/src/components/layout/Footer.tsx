import { categoryLabels } from '../../data/collections.ts'
import type { CategoryId } from '../../data/products.ts'
import { site } from '../../data/site.ts'
import { scrollToSection, scrollToTop } from '../../lib/scroll.ts'
import { useStore } from '../../state/store.tsx'
import { ArrowUp } from '../ui/Icons.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'

const shopLinks: CategoryId[] = ['new-arrivals', 'ready-to-wear', 'outerwear', 'tailoring', 'bags', 'footwear']

export function Footer() {
  const { showCategory, openPanel } = useStore()
  const socials = site.socials.filter((s) => s.href)
  const linkClass = 'link-line py-1 text-left text-[0.9375rem] text-paper/85 hover:text-paper'

  return (
    <footer className="bg-ink pt-16 text-paper sm:pt-24">
      <div className="wrap">
        <p aria-hidden="true" className="font-display text-center text-[clamp(3.4rem,15vw,15rem)] leading-[0.85] tracking-[0.18em] pl-[0.18em]">
          VELORA
        </p>
        <p className="mx-auto mt-6 max-w-md text-center text-paper/75">{site.tagline} {site.statement}</p>

        <div className="mt-16 grid grid-cols-2 gap-10 border-t border-paper/15 pt-12 md:grid-cols-4">
          <nav aria-label="Footer — Collections">
            <p className="caps text-mist">Collections</p>
            <ul className="mt-5 grid gap-2">
              {shopLinks.map((id) => (
                <li key={id}>
                  <button type="button" className={linkClass} onClick={() => showCategory(id)}>
                    {categoryLabels[id]}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer — Client care">
            <p className="caps text-mist">Client care</p>
            <ul className="mt-5 grid gap-2">
              <li>
                <button type="button" className={linkClass} onClick={() => scrollToSection('client-care')}>
                  Service
                </button>
              </li>
              <li>
                <button type="button" className={linkClass} onClick={() => openPanel('bag')}>
                  Shopping bag
                </button>
              </li>
              <li>
                <button type="button" className={linkClass} onClick={() => openPanel('wishlist')}>
                  Wishlist
                </button>
              </li>
            </ul>
          </nav>
          <nav aria-label="Footer — House">
            <p className="caps text-mist">The house</p>
            <ul className="mt-5 grid gap-2">
              <li>
                <button type="button" className={linkClass} onClick={() => scrollToSection('campaign')}>
                  Campaign
                </button>
              </li>
              <li>
                <button type="button" className={linkClass} onClick={() => scrollToSection('lookbook')}>
                  Lookbook
                </button>
              </li>
              <li>
                <button type="button" className={linkClass} onClick={() => scrollToSection('journal')}>
                  Journal
                </button>
              </li>
            </ul>
          </nav>
          <div>
            <p className="caps text-mist">Contact</p>
            <ul className="mt-5 grid gap-2">
              <li>
                <a href={`mailto:${site.contactEmail}`} className={`${linkClass} break-all`}>
                  {site.contactEmail}
                </a>
              </li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-16 border-t border-paper/15">
        <LicenceNotice />
      </div>

      <div className="mt-10 border-t border-paper/15">
        <div className="wrap flex flex-col gap-4 py-6 text-[0.8125rem] text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
          </p>
          <button type="button" onClick={scrollToTop} className="caps group flex min-h-11 items-center gap-3 self-start text-paper sm:self-auto">
            Back to top <ArrowUp size={16} className="transition-transform duration-500 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  )
}
