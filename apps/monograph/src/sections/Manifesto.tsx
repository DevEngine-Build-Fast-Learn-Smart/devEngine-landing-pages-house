import { principles } from '../data/content.ts'
import { cssVars } from '../lib/style.ts'

export function Manifesto() {
  return (
    <section id="manifesto" aria-labelledby="manifesto-title" className="section bg-ink text-paper">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="label text-dim md:col-span-3" data-reveal>
            (00) Manifesto
          </p>
          <h2 id="manifesto-title" className="display-xl md:col-span-9" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Good design is not decoration. <span className="serif text-[1.08em] text-cobalt-soft">It is direction.</span>
          </h2>
        </div>

        <ol className="mt-16 border-t border-white/20 md:mt-24">
          {principles.map((item, i) => (
            <li
              key={item.lead}
              className="group grid gap-3 border-b border-white/20 py-6 md:grid-cols-12 md:gap-8 md:py-8"
              data-reveal
              style={cssVars({ '--reveal-delay': i })}
            >
              <span className="mono text-dim transition-colors group-hover:text-cobalt-soft md:col-span-3">
                P—{String(i + 1).padStart(2, '0')}
              </span>
              <p className="display-md md:col-span-5">{item.lead}</p>
              <p className="max-w-md text-dim md:col-span-4">{item.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
