import { ProjectArt } from '../components/art/ProjectArt.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { credits, images } from '../data/images.ts'
import { projects, type ArtKey } from '../data/projects.ts'
import { cssVars } from '../lib/style.ts'

const kinfield = projects[0]
const HIGHLIGHTS = ['Context', 'Concept', 'Design direction', 'Identity system']

interface FeaturedCaseProps {
  onOpen: (id: ArtKey) => void
}

/** KINFIELD, told in-page: the archive's featured concept study. */
export function FeaturedCase({ onOpen }: FeaturedCaseProps) {
  const sections = kinfield.caseStudy.filter((s) => HIGHLIGHTS.includes(s.heading))

  return (
    <section id="featured" aria-labelledby="featured-title" className="section border-t border-ink bg-paper-2">
      <div className="wrap">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <p className="label text-muted" data-reveal>
            (02) Featured case study · {kinfield.number}
          </p>
          <p className="concept-tag text-cobalt" data-reveal>
            {kinfield.status}
          </p>
        </div>

        <h2 id="featured-title" className="display-mega mt-6 [font-variation-settings:'wdth'_125]" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
          {kinfield.title}
        </h2>
        <p className="mt-4 max-w-3xl text-[clamp(1.3rem,1rem+1.4vw,2.2rem)] leading-tight" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
          <span className="serif text-[1.1em]">Kept close.</span> {kinfield.summary}
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-12 md:gap-6">
          <figure className="md:col-span-7">
            <div className="media aspect-[4/5]" data-reveal="plate">
              <ProjectArt id="kinfield" title="Kinfield packaging lineup: three bottles in clay, sage and seed tones" />
            </div>
            <figcaption className="mono mt-2 text-muted">Fig. 01 — Packaging system, original artwork</figcaption>
          </figure>
          <div className="grid content-start gap-4 md:col-span-5 md:gap-6">
            <figure>
              <div className="media aspect-[4/5]" data-reveal="plate" style={cssVars({ '--reveal-delay': 2 })}>
                <Picture image={images.kinfield} sizes="(min-width: 768px) 40vw, 100vw" />
              </div>
              <figcaption className="mono mt-2 text-muted">
                Fig. 02 — Mood reference · Photo: {credits.kinfield.name} / {credits.kinfield.source}
              </figcaption>
            </figure>
            <blockquote className="border-t border-ink pt-5" data-reveal>
              <p className="serif text-[clamp(1.6rem,1.2rem+1.4vw,2.6rem)] leading-[1.1]">
                “Science and folklore, on the same label.”
              </p>
              <p className="mono mt-3 text-muted">From the Kinfield strategy</p>
            </blockquote>
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-12 md:gap-8">
          <aside className="md:col-span-4">
            <div className="md:sticky md:top-[calc(var(--nav-height)+2rem)]">
              <dl className="border-t border-ink">
                {[
                  ['Category', kinfield.category],
                  ['Deliverables', kinfield.deliverables.join(', ')],
                  ['Year', kinfield.year],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7rem_1fr] gap-3 border-b border-rule py-3">
                    <dt className="label text-muted">{k}</dt>
                    <dd className="text-[0.9375rem]">{v}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" onClick={() => onOpen('kinfield')} className="btn btn-ink mt-6 w-full" data-cursor="Read">
                Read the full case study <span aria-hidden="true" className="arrow">→</span>
              </button>
            </div>
          </aside>

          <div className="md:col-span-8">
            {sections.map((s, i) => (
              <div key={s.heading} className="grid gap-3 border-t border-ink py-6 sm:grid-cols-[10rem_1fr] sm:gap-8" data-reveal style={cssVars({ '--reveal-delay': i })}>
                <h3 className="label">
                  <span className="mr-2 text-muted">{String(i + 1).padStart(2, '0')}</span>
                  {s.heading}
                </h3>
                <p className="lede">{s.body}</p>
              </div>
            ))}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <figure>
                <div className="media aspect-[4/5]" data-reveal="plate">
                  <ProjectArt id="kinfield" variant="detail" title="Kinfield label: the kin mark stem above the botanical name Rosemary" />
                </div>
                <figcaption className="mono mt-2 text-muted">Fig. 03 — Label grid with the kin mark</figcaption>
              </figure>
              <div className="flex flex-col">
                <ul className="grid flex-1 grid-cols-2 gap-px bg-rule" aria-label="Kinfield palette">
                  {kinfield.palette.map((c) => (
                    <li key={c.hex} className="flex min-h-24 flex-col justify-end p-3" style={{ background: c.hex, color: c.ink ? '#f4f1ea' : '#171717' }}>
                      <span className="text-sm font-semibold">{c.name}</span>
                      <span className="mono">{c.hex}</span>
                    </li>
                  ))}
                </ul>
                <p className="mono mt-2 text-muted">Fig. 04 — Four earth tones</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
