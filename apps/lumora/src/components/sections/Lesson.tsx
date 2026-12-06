import { useEffect, useId, useState } from 'react'
import { courseById } from '../../data/courses.ts'
import { images } from '../../data/images.ts'
import { lessonContent, PLAYER_MODULE, QUIZ_LESSON, type ChoiceActivity, type SpacingActivity } from '../../data/lessons.ts'
import { typeIcon, typeLabel } from '../../lib/lesson-types.ts'
import { courseProgress, percent } from '../../lib/progress.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { useProgress } from '../../lib/store.tsx'
import { Icon } from '../art/Icon.tsx'
import { LessonVisual } from '../art/LessonVisual.tsx'
import { Bar } from '../art/Ring.tsx'
import { Picture } from '../ui/Picture.tsx'
import { SectionHead } from '../ui/SectionHead.tsx'

const course = courseById.c03
const module = course.modules.find((m) => m.id === PLAYER_MODULE)!
const moduleIndex = course.modules.indexOf(module)


function ChoiceTask({ activity }: { activity: ChoiceActivity }) {
  const [pick, setPick] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  const name = useId()
  const chosen = activity.options.find((o) => o.id === pick)
  return (
    <div>
      <fieldset>
        <legend className="font-semibold">{activity.prompt}</legend>
        <div className="mt-4 space-y-2">
          {activity.options.map((o) => {
            const state = checked && pick === o.id ? (o.correct ? 'correct' : 'wrong') : undefined
            return (
              <label key={o.id} data-state={state} className="opt flex cursor-pointer items-start gap-3 rounded-xl bg-white p-3.5 ring-1 ring-line has-[:checked]:ring-2 has-[:checked]:ring-cobalt">
                <input
                  type="radio"
                  name={name}
                  className="check mt-0.5"
                  checked={pick === o.id}
                  onChange={() => {
                    setPick(o.id)
                    setChecked(false)
                  }}
                />
                <span className="text-[0.9375rem]">{o.label}</span>
              </label>
            )
          })}
        </div>
      </fieldset>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-ink btn-sm" disabled={!pick} onClick={() => setChecked(true)}>
          Check answer
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {checked && chosen && (
            <span className={`swap-in inline-flex gap-2 ${chosen.correct ? 'text-success-ink' : 'text-error-ink'}`}>
              <Icon name={chosen.correct ? 'check' : 'info'} className="mt-0.5 size-4" />
              <span>
                <strong>{chosen.correct ? 'Correct.' : 'Not quite.'}</strong> {chosen.feedback}
              </span>
            </span>
          )}
        </p>
      </div>
    </div>
  )
}

function SpacingTask({ activity }: { activity: SpacingActivity }) {
  const [gap, setGap] = useState(8)
  const id = useId()
  const good = gap >= activity.goodMin && gap <= activity.goodMax
  const field = <span className="block h-7 rounded-md bg-white ring-1 ring-field" />
  return (
    <div>
      <p className="font-semibold">{activity.prompt}</p>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 sm:items-center">
        <div className="rounded-xl bg-white p-4 ring-1 ring-line" aria-hidden="true">
          <div className="space-y-1.5">
            <span className="block text-[0.6875rem] font-semibold text-muted">Name</span>
            {field}
            <span className="block text-[0.6875rem] font-semibold text-muted">Email</span>
            {field}
          </div>
          <div className="space-y-1.5 transition-[margin] duration-300" style={{ marginTop: gap }}>
            <span className="block text-[0.6875rem] font-semibold text-muted">Card number</span>
            {field}
            <span className="block text-[0.6875rem] font-semibold text-muted">Expiry</span>
            {field}
          </div>
        </div>
        <div>
          <label htmlFor={id} className="flex justify-between text-sm font-medium">
            Space between groups <span className="num">{gap} px</span>
          </label>
          <input id={id} type="range" min={4} max={64} step={4} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="mt-3 w-full accent-[var(--color-cobalt)]" aria-valuetext={`${gap} pixels`} />
          <p role="status" aria-live="polite" className={`mt-3 text-sm ${good ? 'text-success-ink' : 'text-muted'}`}>
            {good ? '✓ Clear — the two groups read as separate, and each still holds together.' : gap < activity.goodMin ? 'Too tight: the groups blur together.' : 'Too loose: the groups start to feel unrelated.'}
          </p>
        </div>
      </div>
    </div>
  )
}

export function Lesson() {
  const { completed, toggleLesson, viewLesson } = useProgress()
  const [current, setCurrent] = useState(module.lessons[0].id)
  const [notes, setNotes] = useState(() => {
    try {
      return localStorage.getItem('lumora:lesson-notes') ?? ''
    } catch {
      return ''
    }
  })
  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        localStorage.setItem('lumora:lesson-notes', notes)
      } catch {
        /* ignore */
      }
    }, 400)
    return () => window.clearTimeout(t)
  }, [notes])

  const idx = module.lessons.findIndex((l) => l.id === current)
  const lesson = module.lessons[idx]
  const content = lessonContent[current]
  const done = completed.has(current)
  const moduleDone = module.lessons.filter((l) => completed.has(l.id)).length
  const cp = courseProgress(course, completed)

  const select = (id: string, focus = true) => {
    setCurrent(id)
    viewLesson(id)
    if (focus) window.setTimeout(() => document.getElementById('lesson-heading')?.focus({ preventScroll: false }), 20)
  }

  return (
    <section id="lesson" aria-labelledby="lesson-title" className="section">
      <div className="wrap">
        <SectionHead
          num="06"
          label="Lesson preview"
          id="lesson-title"
          title="Learning that keeps you involved."
          align="split"
          intro="A working lesson from Designing Digital Experiences. Read, try the activity, take notes and mark it complete — your progress updates across the page."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12" data-reveal>
          {/* Curriculum panel */}
          <aside className="lg:col-span-3" aria-label="Module curriculum">
            <div className="card p-5 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <p className="text-xs font-semibold text-muted">
                {course.title} · Module {moduleIndex + 1}
              </p>
              <p className="heading mt-1 text-lg">{module.title}</p>
              <div className="mt-4 flex items-center gap-3">
                <Bar share={moduleDone / module.lessons.length} className="flex-1" label="Module progress" />
                <span className="num text-xs font-semibold">
                  {moduleDone}/{module.lessons.length}
                </span>
              </div>
              <ol className="mt-5 space-y-1">
                {module.lessons.map((l, i) => {
                  const isDone = completed.has(l.id)
                  const isCurrent = l.id === current
                  return (
                    <li key={l.id}>
                      <button
                        type="button"
                        onClick={() => (l.id === QUIZ_LESSON ? scrollToSection('practice') : select(l.id))}
                        aria-current={isCurrent ? 'step' : undefined}
                        className={`flex w-full items-start gap-3 rounded-xl p-2.5 text-left transition-colors ${isCurrent ? 'bg-blue-soft' : 'hover:bg-paper'}`}
                      >
                        <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-[0.6875rem] font-semibold ${isDone ? 'bg-success-ink text-white' : isCurrent ? 'bg-cobalt text-white' : 'ring-1 ring-line-strong'}`}>
                          {isDone ? <Icon name="check" className="size-3.5" strokeWidth={2.5} /> : i + 1}
                        </span>
                        <span className="min-w-0">
                          <span className={`block text-sm leading-snug ${isCurrent ? 'font-semibold' : 'font-medium'}`}>
                            {l.title}
                            {isDone && <span className="sr-only"> (completed)</span>}
                          </span>
                          <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                            <Icon name={typeIcon[l.type]} className="size-3.5" /> {typeLabel[l.type]} · {l.minutes} min
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>
              <p className="mt-4 border-t border-line pt-4 text-xs text-muted">
                Course progress: <span className="num font-semibold text-ink">{percent(cp.share)}%</span> ({cp.done}/{cp.total} lessons)
              </p>
            </div>
          </aside>

          {/* Lesson body */}
          <article key={current} className="swap-in card overflow-hidden lg:col-span-9 xl:col-span-6" aria-labelledby="lesson-heading">
            <div className="border-b border-line p-6 sm:p-8">
              <p className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
                <span className="tag bg-violet-soft text-violet-ink">
                  Lesson {idx + 1} of {module.lessons.length}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Icon name={typeIcon[lesson.type]} className="size-3.5" /> {typeLabel[lesson.type]}
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Icon name="clock" className="size-3.5" /> {lesson.minutes} min
                </span>
              </p>
              <h3 id="lesson-heading" tabIndex={-1} className="display mt-4 text-[clamp(1.75rem,1.3rem+1.8vw,2.625rem)]">
                {lesson.title}
              </h3>
              <p className="prose-lesson mt-4 text-muted">{content.intro}</p>
            </div>

            {lesson.type === 'video' ? (
              <figure className="relative">
                <Picture image={images.lessonPoster} sizes="(min-width: 1280px) 46vw, (min-width: 1024px) 70vw, 100vw" className="aspect-[16/9] w-full object-cover" />
                <div className="absolute inset-0 grid place-items-center bg-ink/35">
                  <span className="grid size-16 place-items-center rounded-full bg-white/95 text-cobalt shadow-lg">
                    <Icon name="play" className="ml-1 size-6" />
                  </span>
                </div>
                <figcaption className="flex items-center gap-2 bg-yellow-soft px-6 py-3 text-sm text-[#6b4a00]">
                  <Icon name="info" className="size-4" /> Demonstration placeholder — no video plays in this concept. The written lesson below covers the full content.
                </figcaption>
              </figure>
            ) : null}

            <div className="space-y-10 p-6 sm:p-8">
              <section aria-labelledby="obj-h" className="rounded-2xl bg-blue-soft/60 p-5">
                <h4 id="obj-h" className="label text-cobalt-deep">
                  Learning objectives
                </h4>
                <ul className="mt-3 space-y-2">
                  {content.objectives.map((o) => (
                    <li key={o} className="flex gap-2.5 text-[0.9375rem]">
                      <Icon name="target" className="mt-0.5 size-[1.125rem] text-cobalt" /> {o}
                    </li>
                  ))}
                </ul>
              </section>

              {content.sections.map((s) => (
                <section key={s.heading} className="prose-lesson">
                  <h4 className="heading text-xl">{s.heading}</h4>
                  <div className="mt-3">
                    {s.body.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}

              <figure className="overflow-hidden rounded-2xl ring-1 ring-line">
                <LessonVisual id={content.example.visual} />
                <figcaption className="border-t border-line bg-white p-4 text-sm">
                  <span className="font-semibold">{content.example.title}.</span> <span className="text-muted">{content.example.caption}</span>
                </figcaption>
              </figure>

              <section aria-labelledby="concepts-h">
                <h4 id="concepts-h" className="heading text-xl">
                  Key concepts
                </h4>
                <dl className="mt-4 grid gap-3 sm:grid-cols-3">
                  {content.concepts.map((c) => (
                    <div key={c.term} className="rounded-xl bg-paper p-4 ring-1 ring-line">
                      <dt className="font-semibold">{c.term}</dt>
                      <dd className="mt-1 text-sm text-muted">{c.definition}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section aria-labelledby="try-h" className="rounded-2xl bg-mint/60 p-5 sm:p-6">
                <h4 id="try-h" className="label flex items-center gap-2 text-success-ink">
                  <Icon name="practice" className="size-4" /> Try it
                </h4>
                <div className="mt-4">{content.activity.kind === 'choice' ? <ChoiceTask key={current} activity={content.activity} /> : <SpacingTask key={current} activity={content.activity} />}</div>
              </section>

              <section aria-labelledby="take-h">
                <h4 id="take-h" className="heading text-xl">
                  Takeaways
                </h4>
                <ol className="mt-4 grid gap-3 sm:grid-cols-3">
                  {content.takeaways.map((t, i) => (
                    <li key={t} className="rounded-xl border-l-4 border-electric bg-white p-4 text-sm font-medium shadow-[var(--shadow-soft)]">
                      <span className="num block font-display text-xs text-cobalt">0{i + 1}</span>
                      {t}
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-paper p-5 sm:px-8">
              <button type="button" className="btn btn-secondary btn-sm" disabled={idx === 0} onClick={() => select(module.lessons[idx - 1].id)}>
                <Icon name="arrowLeft" className="size-4" /> Previous
              </button>
              <button
                type="button"
                aria-pressed={done}
                onClick={() => toggleLesson(current)}
                className={`btn btn-sm ${done ? 'bg-mint text-success-ink ring-1 ring-success-ink' : 'btn-ink'}`}
              >
                <Icon name="check" className="size-4" /> {done ? 'Completed' : 'Mark as complete'}
              </button>
              {module.lessons[idx + 1]?.id === QUIZ_LESSON ? (
                <button type="button" className="btn btn-primary btn-sm" onClick={() => scrollToSection('practice')}>
                  Knowledge check <Icon name="arrow" className="arrow size-4" />
                </button>
              ) : (
                <button type="button" className="btn btn-primary btn-sm" onClick={() => select(module.lessons[idx + 1].id)}>
                  Next <Icon name="arrow" className="arrow size-4" />
                </button>
              )}
            </div>
          </article>

          {/* Notes & resources */}
          <aside className="lg:col-span-9 lg:col-start-4 xl:col-span-3 xl:col-start-auto" aria-label="Notes and resources">
            <div className="space-y-5 xl:sticky xl:top-[calc(var(--header-h)+1.5rem)]">
              <div className="card p-5">
                <label htmlFor="lesson-notes" className="heading flex items-center gap-2 text-base">
                  <Icon name="practice" className="size-4 text-cobalt" /> Your notes
                </label>
                <textarea id="lesson-notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={6} className="field mt-3 resize-y text-sm" placeholder="Jot down ideas as you read…" aria-describedby="notes-hint" />
                <p id="notes-hint" className="mt-2 text-xs text-muted">
                  Saved only in this browser.
                </p>
              </div>
              <div className="card p-5">
                <h4 className="heading flex items-center gap-2 text-base">
                  <Icon name="book" className="size-4 text-cobalt" /> Resources
                </h4>
                <ul className="mt-3 space-y-2">
                  {content.resources.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-sm">
                      <Icon name="layers" className="mt-0.5 size-4 text-muted" /> {r}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-muted">Sample resource titles — no downloads in this concept.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
