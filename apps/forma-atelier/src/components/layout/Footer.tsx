import type { MouseEvent } from 'react'
import { navLinks, site } from '../../data/site.ts'
import { scrollToSection, scrollToTop } from '../../lib/scroll.ts'
import { ArrowUp } from '../ui/Icons.tsx'

export function Footer() {
  const socials = site.socials.filter((social) => social.href)
  const { legal } = site
  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    scrollToSection(id)
  }

  return (
    <footer className="relative overflow-hidden bg-night pt-20 text-ivory sm:pt-28">
      <div className="container-wide grid gap-14 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-5">
          <p className="font-display text-[clamp(1.75rem,1.4rem+1.4vw,2.6rem)] leading-tight text-balance">
            {site.tagline}
          </p>
          <p className="mt-5 max-w-sm text-mist">{site.statement}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="label text-bronze">Explore</p>
          <ul className="mt-5 grid gap-3">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={(event) => go(event, link.id)} className="link-draw py-1 text-ivory/85 hover:text-ivory">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="label text-bronze">Contact</p>
          <ul className="mt-5 grid gap-3 text-ivory/85">
            <li>
              <a href={`mailto:${site.contactEmail}`} className="link-draw inline-block py-1 break-all">
                {site.contactEmail}
              </a>
            </li>
            <li>{site.location}</li>
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} className="link-draw" target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* DevEngine licence notice for this demo preview. */}
      <section aria-labelledby="licence-title" className="container-wide mt-20 sm:mt-28">
        <div className="grid gap-6 border-t border-ivory/10 pt-10 md:grid-cols-12 md:gap-x-8">
          <h2 id="licence-title" className="label text-bronze md:col-span-3">
            Licence notice
          </h2>
          <div className="space-y-4 text-[0.8125rem] leading-relaxed text-mist md:col-span-9 lg:columns-2 lg:gap-12 lg:space-y-0 [&>p]:break-inside-avoid lg:[&>p+p]:mt-4">
            <p>
              <strong className="font-semibold text-ivory">{site.name}</strong> is an original website design concept
              developed and owned by {legal.owner}. All rights to its original design, visual elements, layouts, and
              associated source materials are reserved by {legal.owner}, except for third-party assets and technologies
              governed by their respective licenses.
            </p>
            <p>
              This website is provided solely as a demonstration preview. Unauthorized copying, reproduction,
              modification, redistribution, resale, or commercial use is strictly prohibited without an appropriate
              license.
            </p>
            <p>
              To purchase this design or obtain commercial usage rights, please follow the official purchasing procedure
              through{' '}
              {legal.purchaseUrl ? (
                <a href={legal.purchaseUrl} className="link-draw font-semibold text-ivory" target="_blank" rel="noreferrer">
                  {legal.owner}
                </a>
              ) : (
                <strong className="font-semibold text-ivory">{legal.owner}</strong>
              )}{' '}
              or contact{' '}
              {legal.contactUrl ? (
                <a href={legal.contactUrl} className="link-draw font-semibold text-ivory" target="_blank" rel="noreferrer">
                  the {legal.owner} team
                </a>
              ) : (
                <>the {legal.owner} team</>
              )}{' '}
              directly for licensing inquiries.
            </p>
            <p>Third-party trademarks, assets, fonts, and technologies remain the property of their respective owners.</p>
          </div>
        </div>
      </section>

      {/* Oversized wordmark — set in type and clipped by the page edge like a building on a horizon. */}
      <div aria-hidden="true" className="container-wide mt-16 select-none sm:mt-20">
        <svg viewBox="0 0 1000 190" className="footer-mark block w-full text-ivory/[0.07]" focusable="false">
          <text
            x="0"
            y="188"
            textLength="1000"
            lengthAdjust="spacing"
            fill="currentColor"
            fontFamily="'Cormorant Garamond Variable', Georgia, serif"
            fontSize="262"
          >
            FORMA
          </text>
        </svg>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-wide flex flex-col gap-6 py-8 text-[0.8125rem] text-mist md:flex-row md:items-center md:justify-between">
          <p>
            © {legal.copyrightYear} {legal.owner}. All Rights Reserved.
          </p>
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault()
              scrollToTop()
            }}
            className="label group -my-3 flex min-h-11 shrink-0 items-center gap-3 self-start py-3 text-ivory md:self-auto"
          >
            Back to top <ArrowUp className="transition-transform duration-500 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  )
}
