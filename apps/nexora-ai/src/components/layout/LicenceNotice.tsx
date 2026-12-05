import { site } from '../../data/site.ts'

/**
 * Standard DevEngine licence notice. The wording is identical across every
 * DevEngine landing page — only the project name and owner come from config.
 */
export function LicenceNotice() {
  const { legal } = site
  const owner = legal.purchaseUrl ? (
    <a href={legal.purchaseUrl} target="_blank" rel="noreferrer" className="font-semibold text-fg underline decoration-line-strong underline-offset-4 hover:decoration-lime">
      {legal.owner}
    </a>
  ) : (
    <strong className="font-semibold text-fg">{legal.owner}</strong>
  )
  const team = legal.contactUrl ? (
    <a href={legal.contactUrl} target="_blank" rel="noreferrer" className="font-semibold text-fg underline decoration-line-strong underline-offset-4 hover:decoration-lime">
      the {legal.owner} team
    </a>
  ) : (
    <>the {legal.owner} team</>
  )

  return (
    <section aria-labelledby="licence-title" className="container-wide mt-14">
      <div className="grid gap-5 rounded-2xl border border-line bg-deep/60 p-5 sm:p-7 md:grid-cols-12 md:gap-8">
        <h2 id="licence-title" className="eyebrow text-[0.6875rem] text-lime md:col-span-3">
          Licence notice
        </h2>
        <div className="space-y-3 text-[0.8125rem] leading-relaxed text-muted md:col-span-9 lg:columns-2 lg:gap-10 lg:space-y-0 [&>p]:break-inside-avoid lg:[&>p+p]:mt-3">
          <p>
            <strong className="font-semibold text-fg">{site.name}</strong> is an original website design concept developed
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
      </div>
    </section>
  )
}
