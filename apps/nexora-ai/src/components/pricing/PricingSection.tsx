import { useState } from 'react'
import { ANNUAL_DISCOUNT, comparison, plans, type Plan } from '../../data/content.ts'
import { mailtoLink } from '../../data/site.ts'
import { cssVars } from '../../lib/style.ts'
import { CheckIcon, MinusIcon } from '../ui/Icons.tsx'
import { SectionHeader } from '../ui/SectionHeader.tsx'

type Billing = 'monthly' | 'annual'

const priceFor = (plan: Plan, billing: Billing) =>
  plan.monthly === null ? null : billing === 'annual' ? Math.round(plan.monthly * (1 - ANNUAL_DISCOUNT)) : plan.monthly

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <CheckIcon size={16} className="mx-auto text-lime" aria-label="Included" role="img" />
  if (value === false) return <MinusIcon size={16} className="mx-auto text-line-strong" aria-label="Not included" role="img" />
  return <span>{value}</span>
}

export function PricingSection() {
  const [billing, setBilling] = useState<Billing>('annual')
  const [selected, setSelected] = useState<Plan['id']>('growth')
  const [compareOpen, setCompareOpen] = useState(false)
  const selectedPlan = plans.find((p) => p.id === selected)!

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-1/2 -z-10 mx-auto h-[30rem] max-w-4xl -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(199,255,77,0.07),transparent)]" />
      <div className="container-wide">
        <SectionHeader
          id="pricing-title"
          index="09"
          label="Pricing"
          align="center"
          title={
            <>
              Choose how you <span className="text-signal">move forward.</span>
            </>
          }
          lede="Illustrative pricing for a fictional product concept — shown to demonstrate the design. No subscription or billing exists."
        />

        <div className="mt-10 flex justify-center" data-reveal>
          <div className="segmented" role="group" aria-label="Billing period">
            <button type="button" aria-pressed={billing === 'monthly'} onClick={() => setBilling('monthly')}>
              Monthly
            </button>
            <button type="button" aria-pressed={billing === 'annual'} onClick={() => setBilling('annual')}>
              Annual <span className="ml-1 rounded-full bg-lime/15 px-1.5 py-0.5 text-[0.625rem] text-lime">−20%</span>
            </button>
          </div>
        </div>

        <ul className="mt-10 grid gap-4 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan, i) => {
            const price = priceFor(plan, billing)
            const isSelected = selected === plan.id
            return (
              <li key={plan.id} data-reveal style={cssVars({ '--reveal-delay': i })}>
                <article
                  className={`plan relative flex h-full flex-col rounded-[1.25rem] border p-6 transition-[border-color,box-shadow,transform] duration-500 sm:p-7 ${
                    plan.featured ? 'bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-violet)_14%,var(--color-surface)),var(--color-deep))]' : 'bg-surface/70'
                  } ${isSelected ? 'border-lime/70 shadow-[0_0_0_1px_var(--color-lime),0_30px_80px_-40px_var(--color-lime)] lg:-translate-y-2' : 'border-line'}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
                    {plan.featured && <span className="chip border-violet/40 text-[0.6875rem] text-violet">Most popular</span>}
                  </div>
                  <p className="mt-2 min-h-[3rem] text-sm text-fg-2">{plan.audience}</p>

                  <div className="mt-6 flex items-end gap-2">
                    {price === null ? (
                      <span className="num text-4xl font-semibold">Custom</span>
                    ) : (
                      <>
                        <span className="num text-5xl leading-none font-semibold">${price}</span>
                        <span className="pb-1 text-sm text-muted">/ user / month</span>
                      </>
                    )}
                  </div>
                  <p className="mt-2 h-5 font-mono text-[0.6875rem] text-muted">
                    {price === null ? 'Tailored to your organisation' : billing === 'annual' ? `Billed annually · $${price * 12} / user / year` : 'Billed monthly'}
                  </p>

                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelected(plan.id)}
                    className={`mt-6 rounded-xl border px-3 py-2 text-left text-[0.8125rem] transition-colors ${
                      isSelected ? 'border-lime/50 text-lime' : 'border-line text-fg-2 hover:border-line-strong'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true" className={`flex size-4 items-center justify-center rounded-full border ${isSelected ? 'border-lime bg-lime' : 'border-line-strong'}`}>
                        {isSelected && <span className="size-1.5 rounded-full bg-lime-ink" />}
                      </span>
                      {isSelected ? 'Selected plan' : 'Select this plan'}
                    </span>
                  </button>

                  <ul className="mt-6 grid gap-2.5 text-sm">
                    {plan.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-fg-2">
                        <CheckIcon size={16} className="mt-0.5 shrink-0 text-lime" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                  <a
                    href={mailtoLink(
                      `NEXORA AI — ${plan.name} plan enquiry`,
                      `I'd like to learn more about the ${plan.name} plan${price === null ? '' : ` (${billing} billing)`}.`,
                    )}
                    className={`btn w-full ${plan.featured || isSelected ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {plan.cta}
                  </a>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>

        {/* Feature comparison */}
        <div className="mt-10 text-center">
          <button
            type="button"
            aria-expanded={compareOpen}
            aria-controls="plan-comparison"
            onClick={() => setCompareOpen((o) => !o)}
            className="btn btn-secondary btn-sm"
          >
            {compareOpen ? 'Hide' : 'Compare all'} features
          </button>
        </div>
        <div id="plan-comparison" hidden={!compareOpen} className="panel mt-6 overflow-hidden">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Feature comparison of illustrative plans</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 font-medium text-muted sm:px-6">
                  Feature
                </th>
                {plans.map((p) => (
                  <th
                    key={p.id}
                    scope="col"
                    className={`px-3 py-3 text-center font-display font-semibold ${p.id === selected ? 'text-lime' : ''} ${p.id === selected ? '' : 'hidden md:table-cell'}`}
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {comparison.map((row) => (
                <tr key={row.feature}>
                  <th scope="row" className="px-4 py-3 font-normal text-fg-2 sm:px-6">
                    {row.feature}
                  </th>
                  {plans.map((p) => (
                    <td key={p.id} className={`px-3 py-3 text-center text-fg ${p.id === selected ? 'bg-lime/[0.04]' : 'hidden md:table-cell'}`}>
                      <Cell value={row.values[p.id]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-t border-line px-4 py-3 text-xs text-muted md:hidden sm:px-6">
            Showing the {selectedPlan.name} plan — select another plan above to compare it.
          </p>
        </div>
      </div>
    </section>
  )
}
