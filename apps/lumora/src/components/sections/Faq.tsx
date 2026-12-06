import { faq } from '../../data/site.ts'
import { cssVars } from '../../lib/style.ts'
import { Icon } from '../art/Icon.tsx'

export function Faq() {
  const half = Math.ceil(faq.length / 2)
  const cols = [faq.slice(0, half), faq.slice(half)]
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="marker" data-reveal>
            <span className="marker-num">18</span>
            FAQ
          </p>
          <h2 id="faq-title" className="h-section mt-5" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Questions, answered honestly.
          </h2>
        </div>
        <div className="mt-12 grid gap-x-10 lg:grid-cols-2">
          {cols.map((col, c) => (
            <div key={c} className="border-t border-line-strong">
              {col.map((item) => (
                <details key={item.q} className="faq-item group border-b border-line-strong">
                  <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-left font-display text-[1.0625rem] font-semibold tracking-tight hover:text-cobalt">
                    {item.q}
                    <span className="plus grid size-8 shrink-0 place-items-center rounded-full bg-white ring-1 ring-line group-open:bg-ink group-open:text-white">
                      <Icon name="plus" className="size-4" />
                    </span>
                  </summary>
                  <div className="faq-body max-w-xl pb-5 text-muted">{item.a}</div>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
