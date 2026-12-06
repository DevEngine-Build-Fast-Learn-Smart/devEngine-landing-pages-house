import { courseById } from '../../data/courses.ts'
import { images } from '../../data/images.ts'
import { instructorById } from '../../data/instructors.ts'
import { courseMinutes, formatMinutes, lessonCount, levelsLabel } from '../../lib/catalog.ts'
import { courseProgress, percent } from '../../lib/progress.ts'
import { useProgress } from '../../lib/store.tsx'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { CourseCover } from '../art/CourseCover.tsx'
import { Icon } from '../art/Icon.tsx'
import { Ring } from '../art/Ring.tsx'
import { Picture } from '../ui/Picture.tsx'

const course = courseById.c03

/** Editorial split for the featured course — a magazine spread, not another card. */
export function Featured() {
  const { open } = useUi()
  const { completed } = useProgress()
  const inst = instructorById[course.instructor]
  const prog = courseProgress(course, completed)

  return (
    <section id="featured" aria-labelledby="featured-title" className="section on-dark relative overflow-hidden bg-ink">
      <div className="dot-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="wrap relative grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="marker" data-reveal>
            <span className="marker-num">05</span>
            Featured course
          </p>
          <h2 id="featured-title" className="h-section mt-5" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Go deeper into what inspires you.
          </h2>
          <div className="mt-10 overflow-hidden rounded-[1.5rem] ring-1 ring-white/10" data-reveal="scale" style={cssVars({ '--reveal-delay': 2 })}>
            <CourseCover course={course} className="aspect-[16/9]" />
          </div>
        </div>

        <div className="flex flex-col lg:col-span-5 lg:col-start-8 lg:pt-24">
          <p className="tag self-start bg-violet-soft whitespace-normal text-violet-ink" data-reveal>
            Design & Creativity · {levelsLabel(course.levels)}
          </p>
          <h3 className="display mt-5 text-[clamp(2rem,1.5rem+2vw,3rem)]" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            {course.title}
          </h3>
          <p className="lead mt-5 text-on-dark-muted" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            {course.description}
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-2xl bg-white/10" data-reveal style={cssVars({ '--reveal-delay': 3 })}>
            {[
              ['Duration', formatMinutes(courseMinutes(course))],
              ['Modules', String(course.modules.length)],
              ['Lessons', String(lessonCount(course))],
            ].map(([k, v]) => (
              <div key={k} className="bg-ink p-4">
                <dt className="text-xs text-on-dark-muted">{k}</dt>
                <dd className="num mt-1 font-display text-xl font-semibold">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex items-center gap-4" data-reveal style={cssVars({ '--reveal-delay': 3 })}>
            <span className="size-14 shrink-0 overflow-hidden rounded-full ring-2 ring-white/20">
              <Picture image={images[inst.image]} sizes="56px" alt="" className="size-full object-cover" />
            </span>
            <div>
              <p className="font-semibold">{inst.name}</p>
              <p className="text-sm text-on-dark-muted">{inst.focus} · Fictional instructor</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12">
          <div className="grid gap-6 rounded-[1.75rem] bg-white/[0.04] p-6 ring-1 ring-white/10 sm:p-8 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-4">
              <h4 className="label text-on-dark-muted">What you’ll be able to do</h4>
              <ul className="mt-4 space-y-3">
                {course.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 text-[0.9375rem]">
                    <Icon name="check" className="mt-0.5 size-5 text-sky" /> {o}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <h4 className="label text-on-dark-muted">Curriculum preview</h4>
              <ol className="mt-4 divide-y divide-white/10">
                {course.modules.map((m, i) => {
                  const done = m.lessons.filter((l) => completed.has(l.id)).length
                  return (
                    <li key={m.id} className="flex items-center gap-4 py-3">
                      <span className="num w-6 font-display text-sm font-semibold text-sky">{String(i + 1).padStart(2, '0')}</span>
                      <span className="flex-1 text-[0.9375rem] font-medium">{m.title}</span>
                      <span className="num text-xs text-on-dark-muted">
                        {done}/{m.lessons.length}
                      </span>
                    </li>
                  )
                })}
              </ol>
            </div>
            <div className="flex flex-col justify-between gap-6 rounded-2xl bg-white p-6 text-ink lg:col-span-3">
              <div className="flex items-center gap-4">
                <Ring share={prog.share} size={64}>
                  <span className="num text-sm font-semibold">{percent(prog.share)}%</span>
                </Ring>
                <p className="text-sm text-muted">Sample learner progress in this demo</p>
              </div>
              <button type="button" onClick={() => open({ kind: 'course', id: course.id })} className="btn btn-primary w-full">
                Explore Course <Icon name="arrow" className="arrow size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
