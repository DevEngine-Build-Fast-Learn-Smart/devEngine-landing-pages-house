import { images } from '../../data/images.ts'
import { articles } from '../../data/journal.ts'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { Icon } from '../art/Icon.tsx'
import { Picture } from '../ui/Picture.tsx'
import { SectionHead } from '../ui/SectionHead.tsx'

/** Journal: one lead story, two stacked, three compact — each opens a local reading preview. */
export function Journal() {
  const { open } = useUi()
  const [lead, ...rest] = articles

  return (
    <section id="journal" aria-labelledby="journal-title" className="section bg-white">
      <div className="wrap">
        <SectionHead num="17" label="Journal" id="journal-title" title="Ideas that keep us curious." align="split" intro="Short reflections on learning, practice and creativity." />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <article className="group relative lg:col-span-6" data-reveal>
            <div className="overflow-hidden rounded-[1.5rem]">
              <Picture image={images[lead.image]} sizes="(min-width: 1024px) 46vw, 100vw" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-muted">
              <span className="text-cobalt">{lead.category}</span> · <span className="num">{lead.minutes} min read</span>
            </p>
            <h3 className="heading mt-2 text-2xl sm:text-3xl">{lead.title}</h3>
            <p className="mt-2 max-w-xl text-muted">{lead.intro}</p>
            <button type="button" onClick={() => open({ kind: 'article', id: lead.id })} className="link mt-4 inline-flex items-center gap-1 after:absolute after:inset-0 after:content-['']" aria-label={`Read article: ${lead.title}`}>
              Read article <Icon name="arrow" className="size-4" />
            </button>
          </article>

          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
            {rest.map((a, i) => (
              <li key={a.id} data-reveal style={cssVars({ '--reveal-delay': i % 3 })}>
                <article className="group relative flex gap-5">
                  <div className="w-28 shrink-0 overflow-hidden rounded-xl sm:w-32 lg:w-40">
                    <Picture image={images[a.image]} sizes="160px" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-muted">
                      <span className="text-cobalt">{a.category}</span> · <span className="num">{a.minutes} min</span>
                    </p>
                    <h3 className="heading mt-1 text-base sm:text-lg">
                      <button type="button" onClick={() => open({ kind: 'article', id: a.id })} className="text-left after:absolute after:inset-0 after:content-[''] group-hover:text-cobalt">
                        {a.title}
                      </button>
                    </h3>
                    <p className="mt-1 line-clamp-2 hidden text-sm text-muted lg:block">{a.intro}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
