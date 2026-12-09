import { site } from '../data/site.ts'

/**
 * MANDATORY standard DevEngine licence notice — include it in every design's footer.
 * Restyled cleanly for dark STRIDE footer without altering the required wording.
 */
export function LicenceNotice() {
  const { legal } = site
  const owner = legal.purchaseUrl ? (
    <a href={legal.purchaseUrl} target="_blank" rel="noreferrer" className="font-semibold text-pure-white underline underline-offset-4 hover:text-electric-orange">
      {legal.owner}
    </a>
  ) : (
    <strong className="font-semibold text-pure-white">{legal.owner}</strong>
  )
  const team = legal.contactUrl ? (
    <a href={legal.contactUrl} target="_blank" rel="noreferrer" className="font-semibold text-pure-white underline underline-offset-4 hover:text-electric-orange">
      the {legal.owner} team
    </a>
  ) : (
    <>the {legal.owner} team</>
  )

  return (
    <section aria-labelledby="licence-title" className="shell mt-10 border-t border-white/10 pt-8">
      <h2 id="licence-title" className="spec-label text-electric-orange">
        Licence notice
      </h2>
      <div className="mt-4 grid gap-3 text-[0.8125rem] leading-relaxed text-muted-sand/75 md:grid-cols-2 md:gap-x-10">
        <p>
          <strong className="font-semibold text-pure-white">{site.name}</strong> is an original website design concept developed
          and owned by {legal.owner}. All rights to its original design, visual elements, layouts, and associated source
          materials are reserved by {legal.owner}, except for third-party assets and technologies governed by their
          respective licenses.
        </p>
        <p>
          This website is provided solely as a demonstration preview. Unauthorized copying, reproduction, modification,
          redistribution, resale, or commercial use is strictly prohibited without an appropriate license.
        </p>
        <p>
          To purchase this design or obtain commercial usage rights, please follow the official purchasing procedure
          through {owner} or contact {team} directly for licensing inquiries.
        </p>
        <p>Third-party trademarks, assets, fonts, and technologies remain the property of their respective owners.</p>
      </div>
    </section>
  )
}
