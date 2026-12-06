import { comparison, plans } from '../../data/plans.ts'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { Icon } from '../art/Icon.tsx'
import { SectionHead } from '../ui/SectionHead.tsx'

/** Illustrative membership concepts + comparison + a "for teams" concept block. */
export function Pricing() {
  const { open } = useUi()
  return (
    <section id="plans" aria-labelledby="plans-title" className="section">
      <div className="wrap">
        <SectionHead
          num="14"
          label="Plans"
          id="plans-title"
          title="Choose a way to keep learning."
          align="split"
          intro="Sample membership concepts with illustrative prices. Nothing can be purchased here — each option explains what it would include."
        />

        <ul className="mt-12 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {plans.map((p, i) => (
            <li key={p.id} data-reveal style={cssVars({ '--reveal-delay': i })}>
              <article className={`relative flex h-full flex-col rounded-[1.75rem] p-7 sm:p-8 ${p.featured ? 'on-dark bg-ink shadow-[var(--shadow-lift)] lg:-my-4 lg:py-12' : 'card'}`} aria-labelledby={`plan-${p.id}`}>
                {p.featured && <span className="tag absolute top-6 right-6 bg-sky text-ink">Featured</span>}
                <h3 id={`plan-${p.id}`} className="heading text-xl">
                  {p.name}
                </h3>
                <p className={`mt-1 text-sm ${p.featured ? 'text-on-dark-muted' : 'text-muted'}`}>{p.summary}</p>
                <p className="mt-7 flex items-baseline gap-2">
                  <span className="num font-display text-5xl font-semibold tracking-tight">{p.price === 0 ? 'Free' : `$${p.price}`}</span>
                  {p.price > 0 && <span className={p.featured ? 'text-on-dark-muted' : 'text-muted'}>{p.cadence}</span>}
                </p>
                <p className={`mt-1 text-xs ${p.featured ? 'text-on-dark-muted' : 'text-muted'}`}>Illustrative price</p>
                <ul className="mt-7 flex-1 space-y-3 border-t pt-7 text-[0.9375rem] border-current/10">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Icon name="check" className={`mt-0.5 size-5 ${p.featured ? 'text-sky' : 'text-cobalt'}`} /> {f}
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={() => open({ kind: 'plan', id: p.id })} className={`btn mt-8 w-full ${p.featured ? 'btn-light' : 'btn-secondary'}`}>
                  {p.cta}
                </button>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-16 overflow-x-auto rounded-[1.5rem] bg-white ring-1 ring-line" data-reveal tabIndex={0} role="region" aria-label="Plan comparison table">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="sr-only">Plan comparison (illustrative)</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="p-4 font-semibold sm:px-6">
                  Compare plans
                </th>
                {plans.map((p) => (
                  <th key={p.id} scope="col" className={`p-4 font-semibold sm:px-6 ${p.featured ? 'bg-blue-soft/60' : ''}`}>
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.feature} className="border-b border-line last:border-0">
                  <th scope="row" className="p-4 font-medium sm:px-6">
                    {row.feature}
                  </th>
                  {plans.map((p) => {
                    const v = row.values[p.id]
                    return (
                      <td key={p.id} className={`p-4 sm:px-6 ${p.featured ? 'bg-blue-soft/60' : ''}`}>
                        {v === true ? <Icon name="check" className="size-5 text-success-ink" label="Included" /> : v === false ? <Icon name="minus" className="size-5 text-muted" label="Not included" /> : <span className="text-muted">{v}</span>}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div id="teams" className="mt-16 grid scroll-mt-28 items-center gap-8 overflow-hidden rounded-[2rem] bg-violet-soft p-7 sm:p-10 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-7">
            <p className="label text-violet-ink">For teams · concept</p>
            <h3 className="heading mt-3 text-[clamp(1.625rem,1.3rem+1.2vw,2.25rem)]">Learning paths for a whole team.</h3>
            <p className="mt-3 max-w-xl text-muted">
              A team version could let a group follow shared paths, see collective progress and pick projects together. It is an idea within this concept — there is no team product, sales process or pricing.
            </p>
            <button type="button" onClick={() => open({ kind: 'teams' })} className="btn btn-ink mt-6">
              Learn about the concept <Icon name="arrow" className="arrow size-4" />
            </button>
          </div>
          <div className="lg:col-span-5" aria-hidden="true">
            <div className="rounded-2xl bg-white p-5 shadow-[var(--shadow-soft)]">
              <p className="text-xs font-semibold text-muted">Team path · Product Designer</p>
              {[0.72, 0.45, 0.3, 0.6].map((s, i) => (
                <div key={i} className="mt-3 flex items-center gap-3">
                  <span className="grid size-7 place-items-center rounded-full bg-violet-soft text-[0.625rem] font-semibold text-violet-ink">{['A', 'B', 'C', 'D'][i]}</span>
                  <div className="bar flex-1">
                    <span style={{ width: `${s * 100}%`, background: 'var(--color-violet-ink)' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
