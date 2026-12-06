import { useRef, useState, type KeyboardEvent } from 'react'
import { categoryById } from '../../data/categories.ts'
import { courseById, courses } from '../../data/courses.ts'
import { learner, milestones } from '../../data/learner.ts'
import { learningPaths, pathById } from '../../data/learning-paths.ts'
import { projects } from '../../data/projects.ts'
import { courseMinutes, formatMinutes, levelsLabel, lessonsOf } from '../../lib/catalog.ts'
import { typeIcon } from '../../lib/lesson-types.ts'
import { achievements, courseProgress, pathProgress, percent, weekMinutes, type AchievementId } from '../../lib/progress.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { useProgress } from '../../lib/store.tsx'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { CategoryGlyph } from '../art/CategoryGlyph.tsx'
import { CourseCover } from '../art/CourseCover.tsx'
import { Icon, type IconName } from '../art/Icon.tsx'
import { Bar, Ring } from '../art/Ring.tsx'
import { SectionHead } from '../ui/SectionHead.tsx'

type TabId = 'overview' | 'learning' | 'paths' | 'projects' | 'achievements' | 'profile'
const tabs: { id: TabId; label: string; icon: IconName }[] = [
  { id: 'overview', label: 'Overview', icon: 'grid' },
  { id: 'learning', label: 'My Learning', icon: 'book' },
  { id: 'paths', label: 'Learning Paths', icon: 'path' },
  { id: 'projects', label: 'Projects', icon: 'project' },
  { id: 'achievements', label: 'Achievements', icon: 'trophy' },
  { id: 'profile', label: 'Profile', icon: 'user' },
]

const lessonLookup = new Map(courses.flatMap((c) => lessonsOf(c).map((l) => [l.id, { lesson: l, course: c }] as const)))

const badgeIcon: Record<AchievementId, IconName> = { 'first-lesson': 'check', explorer: 'compass', 'knowledge-check': 'quiz', 'first-course': 'flag', 'first-project': 'project', 'weekly-goal': 'target' }

function Panel({ title, children, action, className = '' }: { title: string; children: React.ReactNode; action?: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl bg-white p-5 ring-1 ring-line ${className}`} aria-label={title}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h4 className="heading text-base">{title}</h4>
        {action}
      </div>
      {children}
    </section>
  )
}

export function WeekChart({ compact = false }: { compact?: boolean }) {
  const { state } = useProgress()
  const week = weekMinutes(state.activity)
  const max = Math.max(60, ...week.map((d) => d.minutes))
  const total = week.reduce((s, d) => s + d.minutes, 0)
  return (
    <figure>
      <div className={`flex items-end gap-2 ${compact ? 'h-32' : 'h-44'}`} aria-hidden="true">
        {week.map((d, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center gap-1.5">
            <div className="flex w-full flex-1 flex-col items-center justify-end gap-1">
              <span className="num text-[0.625rem] text-muted">{d.minutes || ''}</span>
              <span className={`chart-bar block w-full max-w-8 rounded-md ${i === 6 ? 'bg-cobalt' : 'bg-[#c9d5ff]'}`} style={{ height: `${Math.max(4, (d.minutes / max) * 82)}%` }} />
            </div>
            <span className={`text-[0.6875rem] ${i === 6 ? 'font-semibold text-ink' : 'text-muted'}`}>{i === 6 ? 'Today' : d.date.toLocaleDateString('en', { weekday: 'short' })}</span>
          </div>
        ))}
      </div>
      <figcaption className="sr-only">
        Learning minutes over the last seven days, {total} minutes in total: {week.map((d) => `${d.date.toLocaleDateString('en', { weekday: 'long' })} ${d.minutes}`).join(', ')}.
      </figcaption>
    </figure>
  )
}



export function Dashboard() {
  const [tab, setTab] = useState<TabId>('overview')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const { state, completed, toggleProject, reset, announce } = useProgress()
  const { open } = useUi()

  const enrolled = state.enrolled.map((id) => courseById[id]).filter(Boolean)
  const inProgress = enrolled.map((c) => ({ course: c, p: courseProgress(c, completed) })).sort((a, b) => b.p.share - a.p.share)
  const lastLessonId = state.recent[0]
  const last = lastLessonId ? lessonLookup.get(lastLessonId) : undefined
  const week = weekMinutes(state.activity).reduce((s, d) => s + d.minutes, 0)
  const badges = achievements(state)
  const activePath = pathById[learner.activePath]
  const ap = pathProgress(activePath, completed)
  const recommended = courses.filter((c) => !state.enrolled.includes(c.id) && learner.interests.includes(c.category)).slice(0, 3)

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    let next: number | null = null
    if (e.key in keys) next = (i + keys[e.key] + tabs.length) % tabs.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = tabs.length - 1
    if (next === null) return
    e.preventDefault()
    setTab(tabs[next].id)
    tabRefs.current[next]?.focus()
  }

  const milestoneDone = (m: (typeof milestones)[number]) => {
    if ('project' in m) return state.submitted.length > 0
    const course = courseById[m.courseId]
    if ('moduleId' in m) return course.modules.find((x) => x.id === m.moduleId)!.lessons.every((l) => completed.has(l.id))
    return m.id === 'm3' ? courseProgress(course, completed).done > 0 : courseProgress(course, completed).share === 1
  }

  return (
    <section id="dashboard" aria-labelledby="dashboard-title" className="section">
      <div className="wrap">
        <SectionHead
          num="08"
          label="Learning dashboard"
          id="dashboard-title"
          title="Your learning, all in one place."
          align="split"
          intro="A live demonstration with a fictional sample learner. Complete lessons, finish the knowledge check or enrol in a course and watch everything here update."
        />

        <div className="mt-12 overflow-hidden rounded-[2rem] bg-ink p-2 shadow-[var(--shadow-lift)] sm:p-3" data-reveal>
          <div className="grid lg:grid-cols-[15rem_minmax(0,1fr)]">
            {/* Sidebar (desktop) / scrollable tab strip (mobile) */}
            <div className="on-dark flex flex-col gap-4 p-3 lg:p-4">
              <div className="flex items-center gap-3 px-1">
                <span className="grid size-10 place-items-center rounded-full bg-sky font-display font-semibold text-ink">{learner.initials}</span>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{learner.name}</p>
                  <p className="text-xs text-on-dark-muted">{learner.label}</p>
                </div>
                <span className="concept-tag ml-auto lg:hidden">Demo</span>
              </div>
              <div role="tablist" aria-label="Dashboard sections" aria-orientation="vertical" className="no-scrollbar -mx-3 flex gap-1 overflow-x-auto px-3 lg:mx-0 lg:flex-col lg:px-0">
                {tabs.map((t, i) => (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[i] = el
                    }}
                    role="tab"
                    id={`tab-${t.id}`}
                    aria-selected={tab === t.id}
                    aria-controls={`panel-${t.id}`}
                    tabIndex={tab === t.id ? 0 : -1}
                    onClick={() => setTab(t.id)}
                    onKeyDown={(e) => onKey(e, i)}
                    className="tab shrink-0"
                  >
                    <Icon name={t.icon} className="size-[1.125rem]" /> {t.label}
                  </button>
                ))}
              </div>
              <div className="mt-auto hidden rounded-2xl bg-white/[0.06] p-4 text-sm lg:block">
                <span className="concept-tag">Demo data</span>
                <p className="mt-2 text-on-dark-muted">Progress is stored only in this browser.</p>
                <button
                  type="button"
                  onClick={() => {
                    reset()
                    announce('Demo progress reset to the sample learner.')
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 font-semibold text-sky hover:underline"
                >
                  <Icon name="reset" className="size-4" /> Reset demo
                </button>
              </div>
            </div>

            {/* Panels */}
            <div className="min-h-[34rem] rounded-[1.5rem] bg-paper p-4 text-ink sm:p-6 lg:p-8">
              {tab === 'overview' && (
                <div role="tabpanel" id="panel-overview" aria-labelledby="tab-overview" tabIndex={0} className="fade-in grid gap-5 xl:grid-cols-3">
                  <div className="xl:col-span-3">
                    <p className="text-sm text-muted">Welcome back</p>
                    <h3 className="heading mt-1 text-2xl sm:text-3xl">Good to see you, {learner.name}.</h3>
                  </div>
                  {last && (
                    <Panel title="Continue learning" className="xl:col-span-2">
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <span className="w-full shrink-0 overflow-hidden rounded-xl sm:w-44">
                          <CourseCover course={last.course} className="aspect-[16/10]" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-muted">{last.course.title}</p>
                          <p className="heading mt-1 text-lg">{courseProgress(last.course, completed).next.title}</p>
                          <div className="mt-3 flex items-center gap-3">
                            <Bar share={courseProgress(last.course, completed).share} className="flex-1" />
                            <span className="num text-sm font-semibold">{percent(courseProgress(last.course, completed).share)}%</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => (last.course.id === 'c03' ? scrollToSection('lesson') : open({ kind: 'course', id: last.course.id }))}
                            className="btn btn-primary btn-sm mt-4"
                          >
                            Continue <Icon name="arrow" className="arrow size-4" />
                          </button>
                        </div>
                      </div>
                    </Panel>
                  )}
                  <Panel title="Weekly goal">
                    <div className="flex items-center gap-5">
                      <Ring share={week / learner.weeklyGoalMinutes} size={96} stroke={9}>
                        <span className="num text-lg font-semibold">{percent(Math.min(1, week / learner.weeklyGoalMinutes))}%</span>
                      </Ring>
                      <div>
                        <p className="num font-display text-2xl font-semibold">{week}</p>
                        <p className="text-sm text-muted">of {learner.weeklyGoalMinutes} minutes in the last 7 days</p>
                      </div>
                    </div>
                  </Panel>
                  <Panel title="Current courses" className="xl:col-span-2">
                    <ul className="space-y-4">
                      {inProgress.map(({ course, p }) => (
                        <li key={course.id} className="flex items-center gap-4">
                          <span className="grid size-10 shrink-0 place-items-center rounded-xl" style={{ background: categoryById[course.category].tone }}>
                            <CategoryGlyph id={course.category} className="size-5" color={categoryById[course.category].ink} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <button type="button" onClick={() => open({ kind: 'course', id: course.id })} className="block w-full truncate text-left text-sm font-semibold hover:text-cobalt">
                              {course.title}
                            </button>
                            <Bar share={p.share} className="mt-2" />
                          </div>
                          <span className="num w-10 text-right text-sm font-semibold">{percent(p.share)}%</span>
                        </li>
                      ))}
                    </ul>
                  </Panel>
                  <Panel title="Recently viewed">
                    <ul className="space-y-3">
                      {state.recent.slice(0, 4).map((id) => {
                        const item = lessonLookup.get(id)
                        if (!item) return null
                        return (
                          <li key={id} className="flex items-start gap-3 text-sm">
                            <Icon name={typeIcon[item.lesson.type]} className="mt-0.5 size-4 text-muted" />
                            <span>
                              <span className="block font-medium">{item.lesson.title}</span>
                              <span className="text-xs text-muted">{item.course.title}</span>
                            </span>
                            {completed.has(id) && <Icon name="check" className="ml-auto size-4 text-success-ink" label="Completed" />}
                          </li>
                        )
                      })}
                    </ul>
                  </Panel>
                  <Panel title="This week" className="xl:col-span-2">
                    <WeekChart compact />
                  </Panel>
                  <Panel title="Upcoming milestones">
                    <ol className="space-y-3">
                      {milestones.map((m) => {
                        const done = milestoneDone(m)
                        return (
                          <li key={m.id} className="flex items-start gap-3 text-sm">
                            <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${done ? 'bg-success-ink text-white' : 'ring-1 ring-line-strong'}`}>{done && <Icon name="check" className="size-3" strokeWidth={3} />}</span>
                            <span className={done ? 'text-muted line-through' : ''}>{m.label}</span>
                            <span className="sr-only">{done ? '(done)' : '(to do)'}</span>
                          </li>
                        )
                      })}
                    </ol>
                  </Panel>
                  <Panel title="Recommended for you" className="xl:col-span-3">
                    <ul className="grid gap-3 sm:grid-cols-3">
                      {recommended.map((c) => (
                        <li key={c.id}>
                          <button type="button" onClick={() => open({ kind: 'course', id: c.id })} className="group flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-paper">
                            <span className="w-20 shrink-0 overflow-hidden rounded-lg">
                              <CourseCover course={c} className="aspect-[16/10]" />
                            </span>
                            <span>
                              <span className="block text-sm leading-snug font-semibold group-hover:text-cobalt">{c.title}</span>
                              <span className="num text-xs text-muted">{formatMinutes(courseMinutes(c))}</span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </Panel>
                </div>
              )}

              {tab === 'learning' && (
                <div role="tabpanel" id="panel-learning" aria-labelledby="tab-learning" tabIndex={0} className="fade-in">
                  <h3 className="heading text-2xl">My Learning</h3>
                  <ul className="mt-6 grid gap-4 md:grid-cols-2">
                    {inProgress.map(({ course, p }, i) => {
                      const lastHere = state.recent.map((id) => lessonLookup.get(id)).find((x) => x?.course.id === course.id)
                      return (
                        <li key={course.id} className="rise-in rounded-2xl bg-white p-5 ring-1 ring-line" style={cssVars({ '--i': i })}>
                          <div className="flex gap-4">
                            <span className="w-24 shrink-0 overflow-hidden rounded-xl">
                              <CourseCover course={course} className="aspect-[16/10]" />
                            </span>
                            <div className="min-w-0">
                              <p className="heading text-base leading-snug">{course.title}</p>
                              <p className="mt-1 text-xs text-muted">{levelsLabel(course.levels)}</p>
                            </div>
                          </div>
                          <div className="mt-4 flex items-center gap-3">
                            <Bar share={p.share} className="flex-1" label={`${course.title} progress`} />
                            <span className="num text-sm font-semibold">{percent(p.share)}%</span>
                          </div>
                          <p className="mt-3 text-xs text-muted">
                            <span className="num">
                              {p.done}/{p.total}
                            </span>{' '}
                            lessons · Last lesson: {lastHere ? lastHere.lesson.title : '—'}
                          </p>
                          <button type="button" onClick={() => (course.id === 'c03' ? scrollToSection('lesson') : open({ kind: 'course', id: course.id }))} className="btn btn-secondary btn-sm mt-4">
                            {p.share === 1 ? 'Review course' : 'Continue'}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                  {state.wishlist.length > 0 && (
                    <>
                      <h4 className="heading mt-10 text-lg">Wishlist</h4>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {state.wishlist.map((id) => (
                          <li key={id}>
                            <button type="button" onClick={() => open({ kind: 'course', id })} className="chip">
                              <Icon name="heart" className="size-4 fill-cobalt text-cobalt" /> {courseById[id].title}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              )}

              {tab === 'paths' && (
                <div role="tabpanel" id="panel-paths" aria-labelledby="tab-paths" tabIndex={0} className="fade-in">
                  <h3 className="heading text-2xl">Learning Paths</h3>
                  <ul className="mt-6 space-y-4">
                    {learningPaths.map((path) => {
                      const pp = pathProgress(path, completed)
                      const isActive = path.id === learner.activePath
                      return (
                        <li key={path.id} className={`rounded-2xl bg-white p-5 ring-1 ${isActive ? 'ring-2 ring-cobalt' : 'ring-line'}`}>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <p className="text-xs font-semibold text-muted">
                                Path {path.number} {isActive && <span className="tag ml-1 bg-blue-soft text-cobalt-deep">Active</span>}
                              </p>
                              <p className="heading mt-1 text-lg">{path.title}</p>
                            </div>
                            <span className="num text-sm font-semibold">{percent(pp.share)}%</span>
                          </div>
                          <ol className="mt-4 grid gap-2 sm:grid-cols-4" aria-label={`${path.title} sequence`}>
                            {pp.steps.map((s, i) => (
                              <li key={s.courseId} className="rounded-xl bg-paper p-3">
                                <span className="num text-[0.6875rem] font-semibold text-muted">Step {i + 1}</span>
                                <p className="mt-0.5 text-sm leading-snug font-medium">{s.course.title}</p>
                                <Bar share={s.progress.share} className="mt-2 !h-1.5" />
                              </li>
                            ))}
                          </ol>
                          {pp.nextStep && (
                            <p className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                              <span className="text-muted">Next course:</span> <span className="font-semibold">{pp.nextStep.course.title}</span>
                              <button type="button" onClick={() => open({ kind: 'path', id: path.id })} className="link ml-auto">
                                Open path
                              </button>
                            </p>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}

              {tab === 'projects' && (
                <div role="tabpanel" id="panel-projects" aria-labelledby="tab-projects" tabIndex={0} className="fade-in">
                  <h3 className="heading text-2xl">Projects</h3>
                  <p className="mt-2 text-sm text-muted">Sample briefs. “Mark submitted” is a demonstration toggle — nothing is uploaded.</p>
                  <ul className="mt-6 divide-y divide-line overflow-hidden rounded-2xl bg-white ring-1 ring-line">
                    {projects.map((p) => {
                      const submitted = state.submitted.includes(p.id)
                      const started = courseProgress(courseById[p.courseId], completed).done > 0
                      const status = submitted ? 'Submitted' : started ? 'In progress' : 'Not started'
                      return (
                        <li key={p.id} className="flex flex-wrap items-center gap-4 p-4 sm:p-5">
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold">{p.title}</p>
                            <p className="text-xs text-muted">{courseById[p.courseId].title}</p>
                          </div>
                          <span className={`tag ${submitted ? 'bg-mint text-success-ink' : started ? 'bg-blue-soft text-cobalt-deep' : 'tag-outline'}`}>{status}</span>
                          <div className="flex gap-2">
                            <button type="button" onClick={() => open({ kind: 'project', id: p.id })} className="btn btn-secondary btn-sm">
                              View
                            </button>
                            <button type="button" aria-pressed={submitted} onClick={() => toggleProject(p.id)} className="btn btn-ink btn-sm">
                              {submitted ? 'Undo' : 'Mark submitted'}
                            </button>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}

              {tab === 'achievements' && (
                <div role="tabpanel" id="panel-achievements" aria-labelledby="tab-achievements" tabIndex={0} className="fade-in">
                  <h3 className="heading text-2xl">Achievements</h3>
                  <p className="mt-2 text-sm text-muted">
                    <span className="num font-semibold text-ink">{badges.filter((b) => b.unlocked).length}</span> of {badges.length} demo badges unlocked. Badges celebrate activity in this demo — they are not credentials.
                  </p>
                  <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {badges.map((b, i) => (
                      <li key={b.id} className={`rise-in relative overflow-hidden rounded-2xl p-5 ring-1 ${b.unlocked ? 'bg-white ring-line' : 'border border-dashed border-line-strong bg-paper ring-0'}`} style={cssVars({ '--i': i })}>
                        <span className={`grid size-14 place-items-center rounded-2xl ${b.unlocked ? 'pop bg-ink text-sky' : 'bg-white text-muted ring-1 ring-line-strong'}`}>
                          <Icon name={b.unlocked ? badgeIcon[b.id] : 'lock'} className="size-6" />
                        </span>
                        <p className="heading mt-4 text-base">{b.title}</p>
                        <p className="mt-1 text-sm text-muted">{b.unlocked ? b.text : b.hint}</p>
                        <span className={`tag mt-3 ${b.unlocked ? 'bg-mint text-success-ink' : 'tag-outline'}`}>{b.unlocked ? 'Unlocked' : 'Locked'}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {tab === 'profile' && (
                <div role="tabpanel" id="panel-profile" aria-labelledby="tab-profile" tabIndex={0} className="fade-in grid gap-5 md:grid-cols-2">
                  <div className="rounded-2xl bg-white p-6 ring-1 ring-line md:col-span-2">
                    <div className="flex flex-wrap items-center gap-5">
                      <span className="grid size-20 place-items-center rounded-full bg-ink font-display text-3xl font-semibold text-sky">{learner.initials}</span>
                      <div>
                        <h3 className="heading text-2xl">{learner.name}</h3>
                        <p className="text-sm text-muted">{learner.label} · fictional profile for this demonstration</p>
                      </div>
                    </div>
                  </div>
                  <Panel title="Learning goal">
                    <p className="text-[0.9375rem]">{learner.goal}</p>
                    <p className="mt-3 text-sm text-muted">
                      Following: <span className="font-semibold text-ink">{activePath.title}</span> · <span className="num">{percent(ap.share)}%</span>
                    </p>
                  </Panel>
                  <Panel title="Interests">
                    <ul className="flex flex-wrap gap-2">
                      {learner.interests.map((id) => (
                        <li key={id} className="tag py-1.5" style={{ background: categoryById[id].tone, color: categoryById[id].ink }}>
                          <CategoryGlyph id={id} className="size-4" color={categoryById[id].ink} /> {categoryById[id].short}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm text-muted">
                      Weekly goal: <span className="num font-semibold text-ink">{learner.weeklyGoalMinutes} minutes</span>
                    </p>
                  </Panel>
                  <div className="rounded-2xl bg-yellow-soft p-5 text-sm text-[#6b4a00] md:col-span-2">
                    <p className="flex gap-2">
                      <Icon name="info" className="mt-0.5 size-4" /> There is no account behind this profile. Demo progress lives only in your browser’s local storage.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        reset()
                        announce('Demo progress reset to the sample learner.')
                      }}
                      className="mt-3 inline-flex items-center gap-1.5 font-semibold underline"
                    >
                      <Icon name="reset" className="size-4" /> Reset demo progress
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
