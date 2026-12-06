import { useState } from 'react'
import { categoryById } from '../../data/categories.ts'
import { courseById } from '../../data/courses.ts'
import { images } from '../../data/images.ts'
import { instructorById } from '../../data/instructors.ts'
import { learningPaths } from '../../data/learning-paths.ts'
import { useLatest } from '../../hooks/useLatest.ts'
import { courseMinutes, formatMinutes, lessonCount, levelsLabel, priceLabel } from '../../lib/catalog.ts'
import { typeIcon, typeLabel } from '../../lib/lesson-types.ts'
import { courseProgress, percent } from '../../lib/progress.ts'
import { useProgress } from '../../lib/store.tsx'
import { useUi } from '../../lib/ui.tsx'
import { CourseCover } from '../art/CourseCover.tsx'
import { Icon } from '../art/Icon.tsx'
import { Bar } from '../art/Ring.tsx'
import { Modal } from '../ui/Modal.tsx'
import { Picture } from '../ui/Picture.tsx'

/** Course detail drawer — opened from every course card, path step, dashboard row, etc. */
export function CourseDialog() {
  const { dialog, close, open, exploreInstructor } = useUi()
  const { completed, state, enroll, toggleWishlist, toggleLesson, announce } = useProgress()
  const id = useLatest(dialog?.kind === 'course' ? dialog.id : null)
  const [openModules, setOpenModules] = useState<Set<string>>(new Set())
  const [lastId, setLastId] = useState(id)
  const course = id ? courseById[id] : null

  // Reset expanded modules when a different course opens (first module open by default).
  if (id !== lastId) {
    setLastId(id)
    setOpenModules(new Set(course ? [course.modules[0].id] : []))
  }

  if (!course) return <Modal open={false} onClose={close} labelledBy="course-title">
        {null}
      </Modal>

  const cat = categoryById[course.category]
  const inst = instructorById[course.instructor]
  const prog = courseProgress(course, completed)
  const enrolled = state.enrolled.includes(course.id)
  const saved = state.wishlist.includes(course.id)
  const inPaths = learningPaths.filter((p) => p.steps.some((s) => s.courseId === course.id))
  const allOpen = openModules.size === course.modules.length

  const toggleModule = (mid: string) =>
    setOpenModules((s) => {
      const n = new Set(s)
      if (n.has(mid)) n.delete(mid)
      else n.add(mid)
      return n
    })

  return (
    <Modal open={dialog?.kind === 'course'} onClose={close} labelledBy="course-title">
      <div className="drawer">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-paper/95 px-5 py-3 backdrop-blur sm:px-8">
          <p className="truncate text-sm font-semibold text-muted">
            {course.code} · {cat.name}
          </p>
          <button type="button" onClick={close} className="icon-btn" aria-label="Close course details">
            <Icon name="close" />
          </button>
        </div>

        <div className="px-5 pt-6 pb-10 sm:px-8">
          {/* 1. Introduction */}
          <div className="overflow-hidden rounded-[1.5rem]">
            <CourseCover course={course} className="aspect-[16/7]" />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="tag" style={{ background: cat.tone, color: cat.ink }}>
              {cat.short}
            </span>
            <span className="tag tag-outline">{levelsLabel(course.levels)}</span>
            <span className="concept-tag">Concept course</span>
          </div>
          <h2 id="course-title" className="display mt-4 text-[clamp(1.875rem,1.4rem+2vw,2.75rem)]">
            {course.title}
          </h2>
          <p className="lead mt-3 text-ink">{course.short}</p>
          <p className="mt-3 text-muted">{course.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['Duration', formatMinutes(courseMinutes(course))],
              ['Modules', String(course.modules.length)],
              ['Lessons', String(lessonCount(course))],
              ['Sample price', priceLabel(course.price)],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-white p-3 ring-1 ring-line">
                <dt className="text-xs text-muted">{k}</dt>
                <dd className="num mt-0.5 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (!enrolled) {
                  enroll(course.id)
                  announce(`Enrolled in ${course.title} (demo). It now appears on your dashboard.`)
                }
              }}
              className={`btn ${enrolled ? 'bg-mint text-success-ink' : 'btn-primary'}`}
              aria-disabled={enrolled}
            >
              <Icon name={enrolled ? 'check' : 'plus'} className="size-4" /> {enrolled ? 'Enrolled in demo' : 'Enroll in Demo'}
            </button>
            <button type="button" onClick={() => toggleWishlist(course.id)} aria-pressed={saved} className="btn btn-secondary">
              <Icon name="heart" className={`size-4 ${saved ? 'fill-cobalt text-cobalt' : ''}`} /> {saved ? 'Saved to wishlist' : 'Save to Wishlist'}
            </button>
          </div>
          {enrolled && (
            <div className="mt-5 rounded-2xl bg-white p-4 ring-1 ring-line">
              <div className="mb-2 flex justify-between text-sm font-medium">
                <span>Your demo progress</span>
                <span className="num">
                  {percent(prog.share)}% · {prog.done}/{prog.total}
                </span>
              </div>
              <Bar share={prog.share} label={`${course.title} progress`} />
            </div>
          )}

          {/* 2. Instructor */}
          <section className="mt-10 grid gap-5 rounded-[1.5rem] bg-white p-5 ring-1 ring-line sm:grid-cols-[7rem_1fr]" aria-labelledby="cd-inst">
            <div className="w-24 overflow-hidden rounded-2xl sm:w-28">
              <Picture image={images[inst.image]} sizes="112px" alt="" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div>
              <p className="text-xs font-semibold text-muted">Instructor · fictional</p>
              <h3 id="cd-inst" className="heading mt-1 text-lg">
                {inst.name}
              </h3>
              <p className="text-sm text-cobalt-deep">{inst.focus}</p>
              <p className="mt-2 text-sm text-muted">{inst.bio}</p>
              <button
                type="button"
                className="link mt-2 text-sm"
                onClick={() => {
                  close()
                  window.setTimeout(() => exploreInstructor(inst.id), 360)
                }}
              >
                More courses by {inst.name.split(' ')[0]}
              </button>
            </div>
          </section>

          {/* 3. Outcomes */}
          <section className="mt-10" aria-labelledby="cd-out">
            <h3 id="cd-out" className="heading text-xl">
              What you’ll learn
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
                <h4 className="label text-muted">Outcomes</h4>
                <ul className="mt-3 space-y-2 text-sm">
                  {course.outcomes.map((o) => (
                    <li key={o} className="flex gap-2">
                      <Icon name="check" className="mt-0.5 size-4 text-success-ink" /> {o}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
                <h4 className="label text-muted">Skills</h4>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {course.skills.map((s) => (
                    <li key={s} className="tag tag-outline">
                      {s}
                    </li>
                  ))}
                </ul>
                <h4 className="label mt-5 text-muted">Practice</h4>
                <ul className="mt-2 space-y-1 text-sm">
                  {course.practice.map((p) => (
                    <li key={p}>· {p}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl p-5 sm:col-span-2" style={{ background: cat.tone }}>
                <h4 className="label" style={{ color: cat.ink }}>
                  Course project
                </h4>
                <p className="heading mt-2 text-lg">{course.project.title}</p>
                <p className="mt-1 text-sm text-ink/80">{course.project.output}</p>
              </div>
            </div>
          </section>

          {/* 4. Curriculum */}
          <section className="mt-10" aria-labelledby="cd-cur">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 id="cd-cur" className="heading text-xl">
                Curriculum
              </h3>
              <button type="button" className="text-sm font-semibold text-cobalt hover:underline" onClick={() => setOpenModules(allOpen ? new Set() : new Set(course.modules.map((m) => m.id)))}>
                {allOpen ? 'Collapse all' : 'Expand all'}
              </button>
            </div>
            {!enrolled && <p className="mt-1 text-sm text-muted">Enroll in the demo to mark lessons complete.</p>}
            <ol className="mt-4 space-y-2">
              {course.modules.map((m, mi) => {
                const isOpen = openModules.has(m.id)
                const done = m.lessons.filter((l) => completed.has(l.id)).length
                const panelId = `cd-mod-${m.id}`
                return (
                  <li key={m.id} className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
                    <h4>
                      <button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggleModule(m.id)} className="flex w-full items-center gap-4 p-4 text-left hover:bg-paper/60">
                        <span className="num font-display text-sm font-semibold text-cobalt">{String(mi + 1).padStart(2, '0')}</span>
                        <span className="flex-1">
                          <span className="block font-semibold">{m.title}</span>
                          <span className="num text-xs text-muted">
                            {m.lessons.length} lessons · {formatMinutes(m.lessons.reduce((s, l) => s + l.minutes, 0))} · {done}/{m.lessons.length} done
                          </span>
                        </span>
                        <Icon name="chevron" className={`size-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </h4>
                    <div id={panelId} className="curriculum-panel" data-open={isOpen} inert={!isOpen}>
                      <div>
                        <ul className="border-t border-line">
                          {m.lessons.map((l) => {
                            const isDone = completed.has(l.id)
                            return (
                              <li key={l.id} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-0">
                                <Icon name={typeIcon[l.type]} className="size-4 text-muted" />
                                <span className="min-w-0 flex-1">
                                  <span className="block text-sm font-medium">{l.title}</span>
                                  <span className="text-xs text-muted">
                                    {typeLabel[l.type]} · <span className="num">{l.minutes} min</span>
                                  </span>
                                </span>
                                {enrolled ? (
                                  <label className="flex cursor-pointer items-center gap-2 text-xs font-medium">
                                    <input type="checkbox" className="check" checked={isDone} onChange={() => toggleLesson(l.id)} aria-label={`Mark “${l.title}” complete`} />
                                    <span className="hidden sm:inline">{isDone ? 'Done' : 'Mark done'}</span>
                                  </label>
                                ) : (
                                  <span className={`tag ${isDone ? 'bg-mint text-success-ink' : 'tag-outline'}`}>{isDone ? 'Done' : 'Demo'}</span>
                                )}
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>
          </section>

          {/* 5. Additional information */}
          <section className="mt-10 grid gap-4 sm:grid-cols-2" aria-labelledby="cd-info">
            <h3 id="cd-info" className="sr-only">
              Additional information
            </h3>
            <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
              <h4 className="label text-muted">Prerequisites</h4>
              <ul className="mt-2 space-y-1 text-sm">
                {course.prerequisites.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <h4 className="label mt-5 text-muted">Language</h4>
              <p className="mt-1 text-sm">{course.language}</p>
            </div>
            <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
              <h4 className="label text-muted">Resources</h4>
              <ul className="mt-2 space-y-1 text-sm">
                {course.resources.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              {inPaths.length > 0 && (
                <>
                  <h4 className="label mt-5 text-muted">Part of</h4>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {inPaths.map((p) => (
                      <li key={p.id}>
                        <button type="button" className="chip !min-h-9 text-xs" onClick={() => open({ kind: 'path', id: p.id })}>
                          {p.title} path
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            <p className="flex gap-2 rounded-2xl bg-yellow-soft p-4 text-sm text-[#6b4a00] sm:col-span-2">
              <Icon name="info" className="mt-0.5 size-4" /> This is a fictional concept course. The price is illustrative, enrolment is a local demonstration, and no certificate or credential is offered.
            </p>
          </section>
        </div>
      </div>
    </Modal>
  )
}
