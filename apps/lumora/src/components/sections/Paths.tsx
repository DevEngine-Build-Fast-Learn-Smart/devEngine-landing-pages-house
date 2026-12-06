import { useState } from 'react'
import { categoryById } from '../../data/categories.ts'
import { learningPaths, type PathId } from '../../data/learning-paths.ts'
import { formatMinutes, pathMinutes, pathLessons } from '../../lib/catalog.ts'
import { pathProgress, percent } from '../../lib/progress.ts'
import { useProgress } from '../../lib/store.tsx'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { CourseCover } from '../art/CourseCover.tsx'
import { Icon } from '../art/Icon.tsx'
import { PathArt } from '../art/PathArt.tsx'
import { Bar } from '../art/Ring.tsx'
import { SectionHead } from '../ui/SectionHead.tsx'

/** Featured learning paths — a selector rail plus a "route map" of the chosen path. */
export function Paths() {
  const [selected, setSelected] = useState<PathId>('frontend')
  const { completed } = useProgress()
  const { open } = useUi()
  const path = learningPaths.find((p) => p.id === selected)!
  const prog = pathProgress(path, completed)
  const cat = categoryById[path.category]

  return (
    <section id="paths" aria-labelledby="paths-title" className="section bg-white">
      <div className="wrap">
        <SectionHead
          num="03"
          label="Learning paths"
          id="paths-title"
          title="Build a journey, not just a skill."
          align="split"
          intro="Paths arrange courses into a sensible order towards a broader skill area. Each step explains why it comes where it does."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4" data-reveal>
            <p id="paths-pick" className="sr-only">
              Choose a learning path
            </p>
            <ul className="no-scrollbar -mx-[var(--gutter)] flex snap-x gap-3 overflow-x-auto px-[var(--gutter)] pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0" aria-labelledby="paths-pick">
              {learningPaths.map((p) => {
                const pp = pathProgress(p, completed)
                const on = p.id === selected
                return (
                  <li key={p.id} className="w-[16.5rem] shrink-0 snap-start lg:w-auto">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSelected(p.id)}
                      className={`flex h-full w-full flex-col rounded-2xl p-5 text-left transition-all duration-300 ${on ? 'bg-ink text-white shadow-[var(--shadow-lift)]' : 'bg-paper ring-1 ring-line hover:ring-ink'}`}
                    >
                      <span className="flex items-center justify-between">
                        <span className={`num font-display text-sm font-semibold ${on ? 'text-sky' : 'text-cobalt'}`}>Path {p.number}</span>
                        <span className={`num text-xs ${on ? 'text-on-dark-muted' : 'text-muted'}`}>{percent(pp.share)}% done</span>
                      </span>
                      <span className="heading mt-2 text-lg">{p.title}</span>
                      <span className={`mt-1 text-sm ${on ? 'text-on-dark-muted' : 'text-muted'}`}>
                        {p.steps.length} courses · {formatMinutes(pathMinutes(p))}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          <div key={path.id} className="swap-in card overflow-hidden lg:col-span-8">
            <div className="grid gap-0 md:grid-cols-5">
              <div className="p-6 sm:p-8 md:col-span-3">
                <p className="tag" style={{ background: cat.tone, color: cat.ink }}>
                  {path.skillArea}
                </p>
                <h3 className="heading mt-4 text-2xl sm:text-3xl">{path.title}</h3>
                <p className="mt-3 text-muted">{path.description}</p>
                <dl className="mt-6 grid grid-cols-3 gap-3 text-sm">
                  {[
                    ['Courses', String(path.steps.length)],
                    ['Duration', formatMinutes(pathMinutes(path))],
                    ['Lessons', String(pathLessons(path))],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-xl bg-paper p-3">
                      <dt className="text-xs text-muted">{k}</dt>
                      <dd className="num mt-0.5 font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-sm">
                  <span className="text-muted">Level:</span> <span className="font-medium">{path.level}</span>
                </p>
              </div>
              <div className="hidden p-6 md:col-span-2 md:block md:pl-0">
                <PathArt path={path} doneSteps={prog.coursesDone} />
                <div className="mt-4">
                  <div className="mb-1.5 flex justify-between text-xs font-medium">
                    <span>Path progress</span>
                    <span className="num">{percent(prog.share)}%</span>
                  </div>
                  <Bar share={prog.share} />
                </div>
              </div>
            </div>

            <ol className="grid border-t border-line sm:grid-cols-2 xl:grid-cols-4" aria-label={`${path.title} course sequence`}>
              {prog.steps.map((s, i) => (
                <li key={s.courseId} className="rise-in border-line p-5 not-last:border-b sm:[&:nth-child(odd)]:border-r xl:border-b-0 xl:not-last:border-r" style={cssVars({ '--i': i })}>
                  <div className="flex items-center gap-3">
                    <span className={`grid size-8 shrink-0 place-items-center rounded-full font-display text-sm font-semibold ${s.progress.share === 1 ? 'bg-success-ink text-white' : s.progress.share > 0 ? 'bg-cobalt text-white' : 'bg-paper ring-1 ring-line-strong'}`}>
                      {s.progress.share === 1 ? <Icon name="check" className="size-4" /> : i + 1}
                    </span>
                    <span className="text-xs font-medium text-muted">{s.stage}</span>
                  </div>
                  <button type="button" onClick={() => open({ kind: 'course', id: s.courseId })} className="group mt-3 flex w-full items-center gap-3 text-left">
                    <span className="w-16 shrink-0 overflow-hidden rounded-lg">
                      <CourseCover course={s.course} className="aspect-[16/10]" />
                    </span>
                    <span className="text-sm leading-snug font-semibold group-hover:text-cobalt">{s.course.title}</span>
                  </button>
                  <p className="mt-2 text-xs text-muted">{s.why}</p>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line bg-paper px-6 py-4 sm:px-8">
              <p className="text-sm text-muted">
                Final project: <span className="font-medium text-ink">{path.finalProject.title}</span>
              </p>
              <button type="button" onClick={() => open({ kind: 'path', id: path.id })} className="btn btn-primary btn-sm">
                Explore Path <Icon name="arrow" className="arrow size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
