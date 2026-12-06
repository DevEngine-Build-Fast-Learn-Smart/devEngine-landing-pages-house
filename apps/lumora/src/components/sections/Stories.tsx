import { images } from '../../data/images.ts'
import { cssVars } from '../../lib/style.ts'
import { Picture } from '../ui/Picture.tsx'

/**
 * "Learner stories" as an editorial composition rather than testimonials: a journey told as
 * four moments every learner recognises. No people, quotes or outcomes are invented.
 */
const moments = [
  { n: 'Day 1', title: 'A question you can’t stop thinking about.', text: 'Most journeys begin with curiosity, not a plan.' },
  { n: 'Week 2', title: 'The first thing you make that works.', text: 'Small, finished pieces build real confidence.' },
  { n: 'Month 2', title: 'The middle, where it feels slow.', text: 'Plateaus are often where foundations set.' },
  { n: 'Later', title: 'Looking back at how far you’ve come.', text: 'Progress is easiest to see in the rear-view.' },
]

export function Stories() {
  return (
    <section id="stories" aria-labelledby="stories-title" className="section relative overflow-hidden">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="marker" data-reveal>
            <span className="marker-num">16</span>
            Learning journeys
          </p>
          <h2 id="stories-title" className="h-section mt-5" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Every learning journey starts somewhere.
          </h2>
          <div className="relative mt-10 overflow-hidden rounded-[1.75rem]" data-reveal="scale" style={cssVars({ '--reveal-delay': 2 })}>
            <Picture image={images.stories} sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-[3/2] w-full object-cover" />
          </div>
          <p className="mt-4 text-sm text-muted">An editorial reflection — not testimonials from real learners.</p>
        </div>
        <ol className="relative lg:col-span-6 lg:col-start-7">
          <span className="path-line-v absolute top-4 bottom-4 left-[1.1875rem] w-0.5" aria-hidden="true" />
          {moments.map((m, i) => (
            <li key={m.n} className="relative flex gap-6 pb-10 last:pb-0" data-reveal style={cssVars({ '--reveal-delay': i })}>
              <span className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-full ${i === moments.length - 1 ? 'bg-cobalt text-white' : 'bg-white ring-1 ring-line-strong'}`} aria-hidden="true">
                <span className={`size-2.5 rounded-full ${i === moments.length - 1 ? 'bg-white' : 'bg-cobalt'}`} />
              </span>
              <div>
                <p className="label text-cobalt">{m.n}</p>
                <h3 className="mt-2 font-display text-[clamp(1.375rem,1.1rem+1vw,2rem)] leading-tight font-semibold tracking-tight">{m.title}</h3>
                <p className="mt-2 text-muted">{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
