import { Picture } from '../components/ui/Picture.tsx'
import { credits, images } from '../data/images.ts'
import { cssVars } from '../lib/style.ts'

const WAYS = [
  { k: 'Team', v: 'A small senior core, joined by trusted specialists when a project calls for them.' },
  { k: 'Engagements', v: 'A few at a time, so every project gets the people who pitched it.' },
  { k: 'Collaboration', v: 'Working sessions, not big reveals. You see the thinking while it is still soft.' },
  { k: 'Outcome', v: 'Systems your own team can run with — documented, flexible and built for real use.' },
]

export function About() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="section">
      <div className="wrap">
        <p className="label text-muted" data-reveal>
          (07) Studio
        </p>
        <h2 id="studio-title" className="display-xl mt-4 max-w-5xl" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
          Small by intention. <span className="serif text-[1.08em] text-cobalt">Ambitious by nature.</span>
        </h2>

        <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-8">
          <figure className="md:col-span-7">
            <div className="media aspect-[3/2]" data-reveal="plate">
              <Picture image={images.studioSketch} sizes="(min-width: 768px) 55vw, 100vw" />
            </div>
            <figcaption className="mono mt-2 text-muted">
              Thumbnails before pixels · Photo: {credits.studioSketch.name} / {credits.studioSketch.source}
            </figcaption>
          </figure>
          <div className="flex flex-col gap-8 md:col-span-5">
            <div className="space-y-5 text-[1.0625rem] md:text-lg" data-reveal>
              <p>
                MONOGRAPH is an independent creative practice working across brand identity, digital experience, art direction and motion.
                We stay deliberately small so the people who shape the idea are the ones who finish it.
              </p>
              <p className="text-ink-2">
                Our work starts with a point of view and ends with a system — a set of decisions clear enough to be repeated and flexible
                enough to stay alive.
              </p>
            </div>
            <figure className="mt-auto">
              <div className="media aspect-[3/2]" data-reveal="plate" style={cssVars({ '--reveal-delay': 2 })}>
                <Picture image={images.studioSwatch} sizes="(min-width: 768px) 38vw, 100vw" />
              </div>
              <figcaption className="mono mt-2 text-muted">
                Material first · Photo: {credits.studioSwatch.name} / {credits.studioSwatch.source}
              </figcaption>
            </figure>
          </div>
        </div>

        <dl className="mt-16 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {WAYS.map((w, i) => (
            <div
              key={w.k}
              className="border-b border-rule py-6 sm:pr-6 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0"
              data-reveal
              style={cssVars({ '--reveal-delay': i })}
            >
              <dt className="label flex gap-2">
                <span className="text-cobalt">{String(i + 1).padStart(2, '0')}</span>
                {w.k}
              </dt>
              <dd className="mt-3 text-ink-2">{w.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
