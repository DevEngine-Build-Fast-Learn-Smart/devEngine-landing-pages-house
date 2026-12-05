import { philosophy } from '../data/content.ts'
import { cssVars } from '../lib/style.ts'

/** Section 14 — principles as a typographic index (no cards). */
export function PhilosophySection() {
  return (
    <section aria-labelledby="philosophy-title" className="section bg-charcoal text-paper">
      <div className="wrap">
        <p className="caps text-mist" data-reveal>
          The approach
        </p>
        <h2 id="philosophy-title" className="display-xl mt-6 max-w-4xl" data-reveal>
          Less, but more <em>meaningful.</em>
        </h2>

        <ol className="mt-16 border-t border-paper/20 sm:mt-20">
          {philosophy.map((p, i) => (
            <li
              key={p.word}
              className="group grid items-baseline gap-2 border-b border-paper/20 py-6 transition-colors duration-500 hover:bg-paper/[0.03] sm:grid-cols-12 sm:gap-6 sm:py-8"
              data-reveal
              style={cssVars({ '--reveal-delay': i })}
            >
              <span className="caps text-mist sm:col-span-1">0{i + 1}</span>
              <span className="font-display text-[clamp(2.6rem,1.6rem+4.5vw,6.5rem)] leading-[0.95] transition-[letter-spacing] duration-700 group-hover:tracking-[0.02em] sm:col-span-6">
                {p.word}
              </span>
              <span className="text-paper/75 sm:col-span-4 sm:col-start-9">{p.line}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
