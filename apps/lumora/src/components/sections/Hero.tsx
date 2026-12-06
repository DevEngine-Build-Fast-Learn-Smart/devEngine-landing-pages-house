import { categories } from '../../data/categories.ts'
import { courseById } from '../../data/courses.ts'
import { learner } from '../../data/learner.ts'
import { quiz } from '../../data/quizzes.ts'
import { site } from '../../data/site.ts'
import { courseProgress, percent, weekMinutes } from '../../lib/progress.ts'
import { go, scrollToSection } from '../../lib/scroll.ts'
import { useProgress } from '../../lib/store.tsx'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { CategoryGlyph } from '../art/CategoryGlyph.tsx'
import { CourseCover } from '../art/CourseCover.tsx'
import { Icon } from '../art/Icon.tsx'
import { Bar, Ring } from '../art/Ring.tsx'

const featured = courseById.c03
const headline = ['Learn', 'Without', 'Limits.']

export function Hero() {
  const { completed, state } = useProgress()
  const { exploreCategory, open } = useUi()
  const progress = courseProgress(featured, completed)
  const week = weekMinutes(state.activity).reduce((s, d) => s + d.minutes, 0)
  const sample = quiz[0]

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-8 pb-20 sm:pt-12 sm:pb-40 lg:pt-16 lg:pb-44">
      <div className="dot-grid pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] [mask-image:linear-gradient(to_left,black_40%,transparent)] lg:block" aria-hidden="true" />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 xl:col-span-6">
          <p className="enter inline-flex items-center gap-2 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-sm font-medium shadow-[var(--shadow-soft)] ring-1 ring-line" style={cssVars({ '--i': 0 })}>
            <span className="rounded-full bg-blue-soft px-2.5 py-0.5 text-xs font-semibold text-cobalt-deep">Concept</span>
            {site.statement.split('. ')[0]}.
          </p>
          <h1 id="hero-title" className="display mt-7 text-[clamp(3rem,1.6rem+6.4vw,6.75rem)]">
            {headline.map((w, i) => (
              <span key={w} className="hero-word mr-[0.22em] last:mr-0" style={cssVars({ '--i': i })}>
                {i === 2 ? (
                  <span className="relative inline-block">
                    {w}
                    <svg viewBox="0 0 300 24" className="absolute -bottom-[0.12em] left-0 h-[0.2em] w-full" aria-hidden="true" preserveAspectRatio="none">
                      <path className="grow-x" d="M4 18C80 6 200 4 296 12" stroke="#4777f5" strokeWidth="7" strokeLinecap="round" fill="none" />
                    </svg>
                  </span>
                ) : (
                  w
                )}
              </span>
            ))}
          </h1>
          <p className="lead enter mt-7 max-w-xl text-muted" style={cssVars({ '--i': 2 })}>
            Discover new skills, explore your curiosity, and build the knowledge to move forward — one meaningful lesson at a time.
          </p>
          <div className="enter mt-9 flex flex-wrap gap-3" style={cssVars({ '--i': 3 })}>
            <a href="#explore" onClick={go('explore')} className="btn btn-primary">
              Explore Courses <Icon name="arrow" className="arrow size-4" />
            </a>
            <a href="#paths" onClick={go('paths')} className="btn btn-secondary">
              Discover Learning Paths
            </a>
          </div>
          <div className="enter mt-10" style={cssVars({ '--i': 4 })}>
            <p className="text-sm font-medium text-muted" id="hero-cats">
              Jump into a category
            </p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-labelledby="hero-cats">
              {categories.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => exploreCategory(c.id)} className="chip">
                    <CategoryGlyph id={c.id} className="size-4" color={c.ink} />
                    {c.short}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Product composition: real components fed by the live demo state */}
        <div className="relative lg:col-span-6 xl:col-span-5 xl:col-start-8" aria-label="Preview of the LUMORA learning experience" role="group">
          <div className="pointer-events-none absolute -top-10 -right-6 size-72 rounded-full bg-violet-soft blur-2xl lg:-right-16" aria-hidden="true" />
          <svg viewBox="0 0 200 200" className="pointer-events-none absolute -bottom-10 -left-10 size-44 text-electric opacity-60" aria-hidden="true">
            <path d="M20 180A160 160 0 0 1 180 20" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="3 9" strokeLinecap="round" />
          </svg>

          <div className="enter card relative overflow-hidden sm:mr-12 xl:mr-6" style={cssVars({ '--i': 2 })}>
            <div className="relative">
              <CourseCover course={featured} className="aspect-[16/8]" />
              <span className="tag absolute top-4 left-4 bg-white text-ink">
                <Icon name="play" className="size-3 text-cobalt" /> Continue learning
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-xs font-semibold tracking-wide text-violet-ink uppercase">Design & Creativity · Module 3</p>
              <p className="heading mt-1.5 text-xl">{featured.title}</p>
              <p className="mt-1 text-sm text-muted">Next: {progress.next.title}</p>
              <div className="mt-5 flex items-center gap-4">
                <Bar share={progress.share} className="flex-1" />
                <span className="num text-sm font-semibold">{percent(progress.share)}%</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" onClick={() => scrollToSection('lesson')} className="btn btn-ink btn-sm">
                  Resume lesson
                </button>
                <button type="button" onClick={() => open({ kind: 'course', id: featured.id })} className="btn btn-secondary btn-sm">
                  Course details
                </button>
              </div>
            </div>
          </div>

          <div className="float-a card absolute -top-8 right-0 hidden w-52 items-center gap-3 p-3.5 sm:flex xl:-right-8">
            <Ring share={week / learner.weeklyGoalMinutes} size={52} stroke={6}>
              <Icon name="target" className="size-5 text-cobalt" />
            </Ring>
            <div>
              <p className="text-xs text-muted">Weekly goal</p>
              <p className="num text-sm font-semibold">
                {week} / {learner.weeklyGoalMinutes} min
              </p>
            </div>
          </div>

          <div className="float-b card absolute right-0 -bottom-32 hidden w-[16.5rem] p-4 sm:block xl:-right-8">
            <p className="flex items-center gap-2 text-xs font-semibold text-success-ink">
              <Icon name="quiz" className="size-4" /> Knowledge check
            </p>
            <p className="mt-2 text-sm leading-snug font-medium">{sample.question}</p>
            <p className="mt-3 flex items-center gap-2 rounded-xl bg-mint px-3 py-2 text-[0.8125rem] font-medium text-success-ink">
              <Icon name="check" className="size-4" /> {sample.options[sample.answer]}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
