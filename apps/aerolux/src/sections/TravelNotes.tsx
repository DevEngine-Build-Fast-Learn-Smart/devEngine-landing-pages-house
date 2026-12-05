import { travelNotes } from '../data/stories.ts'
import { cssVars } from '../lib/style.ts'

/** Guest perspectives, handled honestly: anonymous, illustrative notes — no names, stars or review counts. */
export function TravelNotes() {
  return (
    <section id="perspectives" aria-labelledby="notes-title" className="section bg-sand/60">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-gold-ink" data-reveal>
            Guest perspectives
          </p>
          <h2 id="notes-title" className="display d-lg mt-5" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            What stays with you <span className="italic-accent">long after.</span>
          </h2>
          <p className="mt-5 text-muted" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            Illustrative travel notes, written for this demonstration to evoke the feeling of a journey. They are not reviews from real guests.
          </p>
        </div>
        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {travelNotes.map((n, i) => (
            <li key={n.context} className="border-t border-gold/60 pt-6" data-reveal style={cssVars({ '--reveal-delay': i })}>
              <figure>
                <span aria-hidden="true" className="display block text-[3.5rem] leading-[0.6] text-gold">
                  “
                </span>
                <blockquote className="display d-sm mt-4">{n.text}</blockquote>
                <figcaption className="coord mt-5 text-muted">{n.context} · Illustrative note</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
