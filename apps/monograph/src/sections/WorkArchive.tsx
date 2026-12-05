import { useMemo, useState } from 'react'
import { ProjectArt } from '../components/art/ProjectArt.tsx'
import { disciplineLabels, projects, type ArtKey, type Discipline } from '../data/projects.ts'
import { go } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'

type Filter = 'all' | Discipline
type View = 'grid' | 'index'

const FILTERS: Filter[] = ['all', 'branding', 'digital', 'campaigns', 'motion']
const label = (f: Filter) => (f === 'all' ? 'All' : disciplineLabels[f])

interface WorkArchiveProps {
  onOpen: (id: ArtKey) => void
}

export function WorkArchive({ onOpen }: WorkArchiveProps) {
  const [filter, setFilter] = useState<Filter>('all')
  const [view, setView] = useState<View>('grid')

  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((f) => [f, f === 'all' ? projects.length : projects.filter((p) => p.disciplines.includes(f)).length])) as Record<Filter, number>,
    [],
  )
  const visible = filter === 'all' ? projects : projects.filter((p) => p.disciplines.includes(filter))

  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="label text-muted" data-reveal>
              (01) Selected work
            </p>
            <h2 id="work-title" className="display-xl mt-4" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Work <span className="serif text-[1.08em]">archive</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted md:col-span-4 md:justify-self-end" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            Five concept studies and self-initiated explorations — a record of how we think, not a list of clients.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-y border-ink py-4 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter projects by discipline" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {label(f)}
                <span className="count">{String(counts[f]).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-4 md:justify-end">
            <p className="mono text-muted" aria-live="polite">
              Showing {visible.length} of {projects.length}
              {filter !== 'all' && ` · ${label(filter)}`}
            </p>
            <div role="group" aria-label="Archive layout" className="flex">
              {(['grid', 'index'] as View[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className="chip -ml-px capitalize first:ml-0"
                >
                  <ViewIcon view={v} />
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="py-20 text-center">
            <p className="display-md">Nothing filed under {label(filter)} yet.</p>
            <button type="button" className="btn btn-line mt-6" onClick={() => setFilter('all')}>
              Show all work
            </button>
          </div>
        ) : view === 'grid' ? (
          <ul key={`g-${filter}`} className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-12 md:gap-y-10">
            {visible.map((p, i) => (
              <li
                key={p.id}
                className={`swap-in md:col-span-6 lg:col-span-5 ${i % 2 ? 'md:mt-28 lg:col-start-8' : ''}`}
                style={cssVars({ '--i': i })}
              >
                <button type="button" onClick={() => onOpen(p.id)} className="project-card group block w-full text-left" data-cursor="Case study">
                  <div className="media aspect-[4/5]">
                    <div className="cover-art size-full">
                      <ProjectArt id={p.id} />
                    </div>
                  </div>
                  <div className="mt-4 flex items-start gap-4">
                    <span className="card-index mono pt-1.5 text-muted">{p.number}</span>
                    <div className="min-w-0 flex-1">
                      <h3 className="display-md">
                        <span className="card-title">{p.title}</span>
                      </h3>
                      <p className="mono mt-2 text-muted">{p.category}</p>
                      <p className="concept-tag mt-3 text-cobalt">{p.status}</p>
                    </div>
                    <span aria-hidden="true" className="mono pt-1.5 transition-transform duration-500 group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>
                </button>
              </li>
            ))}
            {visible.length % 2 === 1 && (
              <li className="swap-in hidden md:col-span-6 md:block lg:col-span-5 lg:col-start-8 md:mt-28" style={cssVars({ '--i': visible.length })}>
                <div className="flex aspect-[4/5] flex-col justify-between border border-dashed border-ink p-8">
                  <p className="label text-muted">No. {String(projects.length + 1).padStart(2, '0')} — In progress</p>
                  <div>
                    <p className="display-lg">
                      Your idea <span className="serif text-[1.08em] text-cobalt">could be next.</span>
                    </p>
                    <a href="#contact" onClick={go('contact')} className="btn btn-ink mt-8" data-cursor="Inquire">
                      Start a project <span aria-hidden="true" className="arrow">→</span>
                    </a>
                  </div>
                </div>
              </li>
            )}
          </ul>
        ) : (
          <ul key={`i-${filter}`} className="mt-6">
            {visible.map((p, i) => (
              <li key={p.id} className="swap-in border-b border-rule" style={cssVars({ '--i': i })}>
                <button
                  type="button"
                  onClick={() => onOpen(p.id)}
                  className="project-card grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 py-5 text-left transition-colors hover:bg-pale/60 md:grid-cols-12 md:gap-x-6"
                  data-cursor="Case study"
                >
                  <span className="card-index mono text-muted md:col-span-1">{p.number}</span>
                  <span className="hidden md:col-span-1 md:block">
                    <span className="media block aspect-[4/5] w-12">
                      <ProjectArt id={p.id} />
                    </span>
                  </span>
                  <span className="display-md md:col-span-3">
                    <span className="card-title">{p.title}</span>
                  </span>
                  <span aria-hidden="true" className="mono md:order-last md:col-span-1 md:text-right">
                    ↗
                  </span>
                  <span className="mono col-span-3 col-start-2 text-muted md:col-span-3 md:col-start-auto">{p.disciplines.map((d) => disciplineLabels[d]).join(' · ')}</span>
                  <span className="label col-span-3 col-start-2 md:col-span-2 md:col-start-auto">{p.status}</span>
                  <span className="mono hidden text-muted md:col-span-1 md:block">{p.year}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

function ViewIcon({ view }: { view: View }) {
  return view === 'grid' ? (
    <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3" fill="currentColor">
      <rect width="5" height="5" />
      <rect x="7" width="5" height="5" />
      <rect y="7" width="5" height="5" />
      <rect x="7" y="7" width="5" height="5" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3" fill="currentColor">
      <rect width="12" height="2" />
      <rect y="5" width="12" height="2" />
      <rect y="10" width="12" height="2" />
    </svg>
  )
}
