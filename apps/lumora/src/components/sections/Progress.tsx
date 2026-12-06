import { courseById } from '../../data/courses.ts'
import { learner } from '../../data/learner.ts'
import { pathById } from '../../data/learning-paths.ts'
import { categoryMastery, courseProgress, masteryLabel, masteryOrder, pathProgress, percent, weekMinutes } from '../../lib/progress.ts'
import { useProgress } from '../../lib/store.tsx'
import { cssVars } from '../../lib/style.ts'
import { CategoryGlyph } from '../art/CategoryGlyph.tsx'
import { Icon } from '../art/Icon.tsx'
import { Bar, Ring } from '../art/Ring.tsx'
import { SectionHead } from '../ui/SectionHead.tsx'
import { WeekChart } from './Dashboard.tsx'

/** Progress & mastery: bento of rings, a weekly chart, skill-area states and path stations. */
export function Progress() {
  const { state, completed } = useProgress()
  const mastery = categoryMastery(state)
  const enrolled = state.enrolled.map((id) => courseById[id]).filter(Boolean)
  const path = pathById[learner.activePath]
  const pp = pathProgress(path, completed)
  const week = weekMinutes(state.activity).reduce((s, d) => s + d.minutes, 0)
  const finished = enrolled.filter((c) => courseProgress(c, completed).share === 1).length

  return (
    <section id="progress" aria-labelledby="progress-title" className="section bg-white">
      <div className="wrap">
        <SectionHead
          num="09"
          label="Progress & mastery"
          id="progress-title"
          title="See your progress. Keep growing."
          align="split"
          intro="Progress is calculated from the lessons you complete. Skill-area states describe activity in this demo — they are encouragement, not a measure of competence."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {[
            { k: 'Lessons completed', v: String(completed.size), icon: 'check' as const },
            { k: 'Courses in progress', v: String(enrolled.length - finished), icon: 'book' as const },
            { k: 'Courses completed', v: String(finished), icon: 'flag' as const },
            { k: 'Minutes this week', v: String(week), icon: 'clock' as const },
          ].map((s, i) => (
            <div key={s.k} className="rounded-2xl bg-paper p-5 ring-1 ring-line" data-reveal style={cssVars({ '--reveal-delay': i })}>
              <Icon name={s.icon} className="size-5 text-cobalt" />
              <p className="num mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight">{s.v}</p>
              <p className="mt-1 text-sm text-muted">{s.k}</p>
            </div>
          ))}

          <div className="rounded-[1.5rem] bg-paper p-6 ring-1 ring-line col-span-2" data-reveal>
            <h3 className="heading text-lg">Course completion</h3>
            <ul className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3">
              {enrolled.map((c) => {
                const p = courseProgress(c, completed)
                return (
                  <li key={c.id} className="flex flex-col items-center text-center">
                    <Ring share={p.share} size={92} stroke={8} color={p.share === 1 ? '#237a59' : '#3156d8'}>
                      <span className="num text-base font-semibold">{percent(p.share)}%</span>
                    </Ring>
                    <p className="mt-3 text-sm leading-snug font-medium">{c.title}</p>
                    <p className="num text-xs text-muted">
                      {p.done}/{p.total} lessons
                    </p>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="rounded-[1.5rem] bg-paper p-6 ring-1 ring-line col-span-2" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            <div className="flex items-baseline justify-between">
              <h3 className="heading text-lg">Weekly activity</h3>
              <p className="num text-sm text-muted">
                {week} / {learner.weeklyGoalMinutes} min goal
              </p>
            </div>
            <div className="mt-6">
              <WeekChart />
            </div>
          </div>

          <div className="rounded-[1.5rem] bg-paper p-6 ring-1 ring-line col-span-2 xl:col-span-3" data-reveal>
            <h3 className="heading text-lg">Skill areas</h3>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted" aria-hidden="true">
              {masteryOrder.map((m, i) => (
                <span key={m} className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full" style={{ background: i === 0 ? '#d9dbe5' : `rgb(49 86 216 / ${0.25 + i * 0.19})` }} /> {masteryLabel[m]}
                </span>
              ))}
            </div>
            <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {mastery.map((m) => {
                const level = masteryOrder.indexOf(m.state)
                return (
                  <li key={m.category.id} className="flex items-center gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl" style={{ background: m.category.tone }}>
                      <CategoryGlyph id={m.category.id} className="size-6" color={m.category.ink} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="truncate text-sm font-semibold">{m.category.short}</p>
                        <p className={`text-xs font-semibold ${m.state === 'completed' ? 'text-success-ink' : m.state === 'not-started' ? 'text-muted' : 'text-cobalt'}`}>{masteryLabel[m.state]}</p>
                      </div>
                      <div className="mt-2 grid grid-cols-4 gap-1" aria-hidden="true">
                        {[1, 2, 3, 4].map((step) => (
                          <span key={step} className={`h-1.5 rounded-full transition-colors duration-500 ${step <= level ? (m.state === 'completed' ? 'bg-success-ink' : 'bg-cobalt') : 'bg-line'}`} />
                        ))}
                      </div>
                      <p className="mt-1.5 text-xs text-muted">
                        {m.courses ? (
                          <>
                            <span className="num">
                              {m.done}/{m.total}
                            </span>{' '}
                            lessons across {m.courses} {m.courses === 1 ? 'course' : 'courses'}
                          </>
                        ) : (
                          'No courses started yet'
                        )}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="on-dark rounded-[1.5rem] bg-ink p-6 col-span-2 xl:col-span-1" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            <p className="text-xs font-semibold text-on-dark-muted">Active path</p>
            <h3 className="heading mt-1 text-lg">{path.title}</h3>
            <div className="mt-4 flex items-center gap-3">
              <Bar share={pp.share} className="flex-1" label={`${path.title} path progress`} />
              <span className="num text-sm font-semibold">{percent(pp.share)}%</span>
            </div>
            <ol className="relative mt-6 space-y-5">
              <span className="path-line-v absolute top-2 bottom-2 left-[0.6875rem] w-0.5 opacity-40" aria-hidden="true" />
              {pp.steps.map((s, i) => {
                const st = s.progress.share === 1 ? 'done' : s.progress.share > 0 ? 'active' : 'todo'
                return (
                  <li key={s.courseId} className="relative flex gap-3">
                    <span className={`relative z-10 grid size-6 shrink-0 place-items-center rounded-full text-[0.6875rem] font-semibold ${st === 'done' ? 'bg-success text-white' : st === 'active' ? 'bg-sky text-ink' : 'bg-ink-soft text-on-dark-muted ring-1 ring-line-dark'}`}>
                      {st === 'done' ? <Icon name="check" className="size-3.5" strokeWidth={3} /> : i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm leading-snug font-medium">{s.course.title}</p>
                      <p className="num text-xs text-on-dark-muted">{percent(s.progress.share)}% · milestone {i + 1}</p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
