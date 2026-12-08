import { site } from '../data/site.ts'

/**
 * MANDATORY standard DevEngine licence notice — include it in every design's footer.
 * Restyle it to fit the design, but keep the wording identical; only `site.name`,
 * the owner and the year come from config.
 */
export function LicenceNotice() {
  const { legal } = site
  const owner = legal.purchaseUrl ? (
    <a href={legal.purchaseUrl} target="_blank" rel="noreferrer" className="font-semibold text-soft-ivory underline underline-offset-4 hover:text-butter">
      {legal.owner}
    </a>
  ) : (
    <strong className="font-semibold text-soft-ivory">{legal.owner}</strong>
  )
  const team = legal.contactUrl ? (
    <a href={legal.contactUrl} target="_blank" rel="noreferrer" className="font-semibold text-soft-ivory underline underline-offset-4 hover:text-butter">
      the {legal.owner} team
    </a>
  ) : (
    <>the {legal.owner} team</>
  )

  return (
    <section aria-labelledby="licence-title" className="shell mt-10">
      <h2 id="licence-title" className="eyebrow !text-butter">
        Licence notice
      </h2>
      <div className="mt-4 grid gap-3 text-[0.8125rem] leading-relaxed text-warm-sand/75 md:grid-cols-2 md:gap-x-10">
        <p>
          <strong className="font-semibold text-soft-ivory">{site.name}</strong> is an original website design concept developed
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
