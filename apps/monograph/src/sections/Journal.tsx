import { ProjectArt } from '../components/art/ProjectArt.tsx'
import { journal } from '../data/content.ts'
import { cssVars } from '../lib/style.ts'

interface JournalProps {
  onOpen: (id: string) => void
}

export function Journal({ onOpen }: JournalProps) {
  const [lead, ...rest] = journal

  return (
    <section id="journal" aria-labelledby="journal-title" className="section border-t border-ink bg-paper-2">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="label text-muted" data-reveal>
              (08) Journal
            </p>
            <h2 id="journal-title" className="display-xl mt-4" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Notes from <span className="serif text-[1.08em]">the studio</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted md:col-span-4 md:justify-self-end" data-reveal>
            Short essays on systems, type and the craft of being recognisable.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <article className="lg:col-span-6" data-reveal>
            <button type="button" onClick={() => onOpen(lead.id)} className="project-card group block w-full text-left" data-cursor="Read">
              <div className="media aspect-square">
                <div className="cover-art size-full">
                  <ProjectArt id={lead.art} />
                </div>
              </div>
              <p className="label mt-5 flex gap-3">
                <span className="text-muted">{lead.number}</span>
                {lead.category}
              </p>
              <h3 className="display-lg mt-3">
                <span className="card-title">{lead.title}</span>
              </h3>
              <p className="lede mt-3 max-w-lg text-ink-2">{lead.summary}</p>
              <span className="mono mt-5 inline-flex items-center gap-2">
                Read note <span aria-hidden="true">→</span>
              </span>
            </button>
          </article>

          <ul className="border-t border-ink lg:col-span-6">
            {rest.map((a, i) => (
              <li key={a.id} className="border-b border-ink" data-reveal style={cssVars({ '--reveal-delay': i })}>
                <article>
                  <button
                    type="button"
                    onClick={() => onOpen(a.id)}
                    className="project-card group grid w-full grid-cols-[1fr_auto] items-center gap-5 py-5 text-left sm:grid-cols-[5.5rem_1fr_auto]"
                    data-cursor="Read"
                  >
                    <span className="media hidden aspect-square sm:block" aria-hidden="true">
                      <span className="cover-art block size-full">
                        <ProjectArt id={a.art} />
                      </span>
                    </span>
                    <span>
                      <span className="label flex gap-3">
                        <span className="text-muted">{a.number}</span>
                        {a.category}
                      </span>
                      <span className="display-md mt-2 block">
                        <span className="card-title">{a.title}</span>
                      </span>
                      <span className="mt-1 block text-muted">{a.summary}</span>
                    </span>
                    <span aria-hidden="true" className="mono transition-transform duration-500 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
