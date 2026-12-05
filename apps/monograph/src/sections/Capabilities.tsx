import { useState } from 'react'
import { ProjectArt } from '../components/art/ProjectArt.tsx'
import { services } from '../data/content.ts'
import { projectById, type ArtKey } from '../data/projects.ts'
import { cssVars } from '../lib/style.ts'

interface CapabilitiesProps {
  onOpen: (id: ArtKey) => void
}

export function Capabilities({ onOpen }: CapabilitiesProps) {
  const [open, setOpen] = useState<string | null>(services[0].id)
  const current = services.find((s) => s.id === open) ?? services[0]

  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-height)+2rem)]">
            <p className="label text-muted" data-reveal>
              (03) Capabilities
            </p>
            <h2 id="services-title" className="display-xl mt-4" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              What we <span className="serif text-[1.08em]">make</span>
            </h2>
            <p className="mt-6 max-w-sm text-muted" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
              Five disciplines, one studio. Most projects move through several of them — the system is the point.
            </p>
            <div className="media mt-10 hidden aspect-[4/5] max-w-sm lg:block" aria-hidden="true">
              <div key={current.id} className="swap-in size-full">
                <ProjectArt id={current.related[0]} />
              </div>
            </div>
            <p className="label mt-3 hidden text-muted lg:block" aria-hidden="true">
              {current.number} — seen in {projectById(current.related[0])?.title}
            </p>
          </div>
        </div>

        <ul className="border-t border-ink lg:col-span-7">
          {services.map((s) => {
            const expanded = open === s.id
            return (
              <li key={s.id} className="border-b border-ink">
                <h3>
                  <button
                    type="button"
                    id={`svc-${s.id}-btn`}
                    aria-expanded={expanded}
                    aria-controls={`svc-${s.id}`}
                    onClick={() => setOpen(expanded ? null : s.id)}
                    className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-6 text-left md:grid-cols-[4rem_1fr_auto] md:py-8"
                  >
                    <span className={`mono transition-colors ${expanded ? 'text-cobalt' : 'text-muted'}`}>{s.number}</span>
                    <span>
                      <span className="display-md block transition-[font-variation-settings] duration-500 group-hover:[font-variation-settings:'wdth'_118]">
                        {s.title}
                      </span>
                      <span className="mt-1 block text-muted">{s.summary}</span>
                    </span>
                    <span aria-hidden="true" className="relative mt-2 size-4">
                      <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
                      <span className={`absolute inset-y-0 left-1/2 w-px bg-current transition-transform duration-500 ${expanded ? 'scale-y-0' : ''}`} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`svc-${s.id}`}
                  role="region"
                  aria-labelledby={`svc-${s.id}-btn`}
                  hidden={!expanded}
                  className="pb-8 pl-[calc(2.5rem+0.75rem)] md:pl-[calc(4rem+0.75rem)]"
                >
                  <p className="lede max-w-xl">{s.detail}</p>
                  <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {s.includes.map((item) => (
                      <li key={item} className="mono flex items-center gap-2">
                        <span aria-hidden="true" className="size-1.5 bg-cobalt" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="label mt-8 text-muted">Seen in</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.related.map((id) => (
                      <button key={id} type="button" className="chip" onClick={() => onOpen(id)} data-cursor="Case study">
                        {projectById(id)?.title} <span aria-hidden="true">↗</span>
                      </button>
                    ))}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
