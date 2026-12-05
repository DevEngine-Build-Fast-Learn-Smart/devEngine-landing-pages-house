import { SectionHeader } from '../components/ui/SectionHeader.tsx'
import { useCases } from '../data/content.ts'
import { cssVars } from '../lib/style.ts'

/** Editorial matrix: each team's problem, its agent flow, and the outcome. */
export function UseCasesSection() {
  return (
    <section id="solutions" aria-labelledby="usecases-title" className="section">
      <div className="container-wide">
        <SectionHeader
          id="usecases-title"
          index="08"
          label="Industries & use cases"
          align="split"
          title={
            <>
              Built for <span className="text-signal">ambitious teams.</span>
            </>
          }
          lede="Six example workflows showing how different teams could put agents to work. Scenarios are illustrative."
        />

        <ul className="mt-12 border-t border-line sm:mt-16">
          {useCases.map((uc, i) => (
            <li
              key={uc.team}
              className="usecase group grid gap-4 border-b border-line py-7 transition-colors hover:bg-surface/40 md:grid-cols-12 md:items-center md:gap-6 md:px-4"
              data-reveal
              style={cssVars({ '--reveal-delay': i % 2 })}
            >
              <div className="flex items-baseline gap-4 md:col-span-3">
                <span className="num text-sm text-muted">0{i + 1}</span>
                <div>
                  <h3 className="display-sm transition-colors group-hover:text-lime">{uc.team}</h3>
                  <p className="mt-1 text-sm text-muted">{uc.problem}</p>
                </div>
              </div>
              <ol className="flex flex-wrap items-center gap-1.5 md:col-span-6" aria-label={`${uc.team} example workflow`}>
                {uc.flow.map((step, s) => (
                  <li key={step} className="flex items-center gap-1.5">
                    <span className={`rounded-lg border px-2.5 py-1.5 text-[0.8125rem] ${s === 0 ? 'border-lime/40 text-lime' : 'border-line bg-surface/70 text-fg-2'}`}>{step}</span>
                    {s < uc.flow.length - 1 && (
                      <span aria-hidden="true" className="text-muted">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>
              <p className="text-sm text-fg-2 md:col-span-3">{uc.outcome}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
