import { useState } from 'react'
import { categoryById } from '../../data/categories.ts'
import { pathById, type PathId } from '../../data/learning-paths.ts'
import { useLatest } from '../../hooks/useLatest.ts'
import { courseMinutes, formatMinutes, levelsLabel, pathMinutes } from '../../lib/catalog.ts'
import { pathProgress, percent } from '../../lib/progress.ts'
import { useProgress } from '../../lib/store.tsx'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { CourseCover } from '../art/CourseCover.tsx'
import { Icon } from '../art/Icon.tsx'
import { PathArt } from '../art/PathArt.tsx'
import { Bar } from '../art/Ring.tsx'
import { Modal } from '../ui/Modal.tsx'

/** Path explorer: step through the courses in order (prev/next), open any course. */
export function PathDialog() {
  const { dialog, close, open } = useUi()
  const { completed } = useProgress()
  const id = useLatest<PathId>(dialog?.kind === 'path' ? dialog.id : null)
  const [step, setStep] = useState(0)
  const [lastId, setLastId] = useState(id)
  if (id !== lastId) {
    setLastId(id)
    if (id) {
      const pp = pathProgress(pathById[id], completed)
      setStep(pp.nextStep ? pp.steps.indexOf(pp.nextStep) : 0)
    }
  }
  if (!id) return <Modal open={false} onClose={close} labelledBy="path-title">
        {null}
      </Modal>

  const path = pathById[id]
  const cat = categoryById[path.category]
  const pp = pathProgress(path, completed)
  const s = pp.steps[step]

  return (
    <Modal open={dialog?.kind === 'path'} onClose={close} labelledBy="path-title">
      <div className="drawer" style={cssVars({ '--drawer-w': '48rem' })}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper/95 px-5 py-3 backdrop-blur sm:px-8">
          <p className="text-sm font-semibold text-muted">Learning path {path.number}</p>
          <button type="button" onClick={close} className="icon-btn" aria-label="Close learning path">
            <Icon name="close" />
          </button>
        </div>
        <div className="px-5 pt-6 pb-10 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-5 sm:items-center">
            <div className="sm:col-span-3">
              <span className="tag" style={{ background: cat.tone, color: cat.ink }}>
                {path.skillArea}
              </span>
              <h2 id="path-title" className="display mt-3 text-[clamp(1.875rem,1.4rem+2vw,2.75rem)]">
                {path.title}
              </h2>
              <p className="mt-3 text-muted">{path.description}</p>
            </div>
            <PathArt path={path} doneSteps={pp.coursesDone} className="sm:col-span-2" />
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['Courses', String(path.steps.length)],
              ['Total duration', formatMinutes(pathMinutes(path))],
              ['Level', path.level],
              ['Progress', `${percent(pp.share)}%`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-white p-3 ring-1 ring-line">
                <dt className="text-xs text-muted">{k}</dt>
                <dd className="num mt-0.5 text-sm font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <Bar share={pp.share} className="mt-4" label={`${path.title} progress`} />

          {/* Sequential navigator */}
          <section className="mt-10" aria-labelledby="path-seq">
            <h3 id="path-seq" className="heading text-xl">
              Course sequence
            </h3>
            <ol className="mt-4 grid grid-cols-4 gap-2" aria-label="Steps">
              {pp.steps.map((st, i) => (
                <li key={st.courseId}>
                  <button
                    type="button"
                    onClick={() => setStep(i)}
                    aria-current={i === step ? 'step' : undefined}
                    className={`w-full rounded-xl p-2.5 text-left transition-colors ${i === step ? 'bg-ink text-white' : 'bg-white ring-1 ring-line hover:ring-ink'}`}
                  >
                    <span className="num block text-[0.6875rem] font-semibold opacity-80">Step {i + 1}</span>
                    <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-current/15">
                      <span className="block h-full rounded-full bg-current" style={{ width: `${percent(st.progress.share)}%` }} />
                    </span>
                    <span className="sr-only">
                      : {st.course.title}, {percent(st.progress.share)}% complete
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            <article key={s.courseId} className="swap-in mt-4 overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-line">
              <div className="grid sm:grid-cols-5">
                <div className="sm:col-span-2">
                  <CourseCover course={s.course} className="aspect-[16/10] h-full" />
                </div>
                <div className="p-5 sm:col-span-3">
                  <p className="text-xs font-semibold text-muted">
                    Step {step + 1} · {s.stage}
                  </p>
                  <h4 className="heading mt-1 text-lg">{s.course.title}</h4>
                  <p className="mt-1 text-sm text-muted">{s.why}</p>
                  <p className="num mt-3 text-xs text-muted">
                    {levelsLabel(s.course.levels)} · {formatMinutes(courseMinutes(s.course))} · {percent(s.progress.share)}% complete
                  </p>
                  <button type="button" onClick={() => open({ kind: 'course', id: s.courseId })} className="btn btn-primary btn-sm mt-4">
                    View course <Icon name="arrow" className="arrow size-4" />
                  </button>
                </div>
              </div>
            </article>
            <div className="mt-4 flex justify-between">
              <button type="button" className="btn btn-secondary btn-sm" disabled={step === 0} onClick={() => setStep(step - 1)}>
                <Icon name="arrowLeft" className="size-4" /> Previous course
              </button>
              <button type="button" className="btn btn-secondary btn-sm" disabled={step === pp.steps.length - 1} onClick={() => setStep(step + 1)}>
                Next course <Icon name="arrow" className="size-4" />
              </button>
            </div>
          </section>

          <section className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
              <h3 className="label text-muted">Outcomes</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {path.outcomes.map((o) => (
                  <li key={o} className="flex gap-2">
                    <Icon name="check" className="mt-0.5 size-4 text-success-ink" /> {o}
                  </li>
                ))}
              </ul>
              <h3 className="label mt-5 text-muted">Prerequisites</h3>
              <p className="mt-1 text-sm">{path.prerequisites.join(' · ')}</p>
            </div>
            <div className="rounded-2xl p-5" style={{ background: cat.tone }}>
              <h3 className="label" style={{ color: cat.ink }}>
                Final project
              </h3>
              <p className="heading mt-2 text-lg">{path.finalProject.title}</p>
              <p className="mt-1 text-sm text-ink/80">{path.finalProject.output}</p>
            </div>
            <p className="text-xs text-muted sm:col-span-2">Learning paths are illustrative sequences. They do not lead to jobs, accreditation or certification.</p>
          </section>
        </div>
      </div>
    </Modal>
  )
}
