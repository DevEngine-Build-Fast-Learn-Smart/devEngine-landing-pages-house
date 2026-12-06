import { steps } from '../../data/site.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { go } from '../../lib/scroll.ts'
import { cssVars } from '../../lib/style.ts'
import { Icon, type IconName } from '../art/Icon.tsx'

const icons: IconName[] = ['compass', 'path', 'book', 'practice', 'target']
const stepIds = steps.map((s) => `how-${s.n}`)
/** Desktop offsets so the stations climb the dashed route. */
const lift = ['lg:pt-[10.4rem]', 'lg:pt-[7.8rem]', 'lg:pt-[5.2rem]', 'lg:pt-[2.6rem]', 'lg:pt-0']

/**
 * A route, not five cards: big numerals on a rising dashed line (desktop), a vertical
 * timeline with a lit "current step" on mobile. Each stage links to the part of the page
 * that demonstrates it.
 */
export function HowItWorks() {
  const active = useActiveSection(stepIds, 'last')
  return (
    <section id="how" aria-labelledby="how-title" className="section relative overflow-hidden">
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="marker" data-reveal>
            <span className="marker-num">12</span>
            How it works
          </p>
          <h2 id="how-title" className="h-section mt-5" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            A thoughtful path from curiosity to capability.
          </h2>
        </div>

        <div className="relative mt-16">
          <svg viewBox="0 0 1200 260" className="pointer-events-none absolute inset-x-0 top-0 hidden h-[16rem] w-full lg:block" preserveAspectRatio="none" aria-hidden="true" data-reveal="draw">
            <path className="draw" pathLength={100} d="M20 240C300 230 520 170 700 110S1020 30 1180 20" stroke="#4777f5" strokeWidth="2" fill="none" strokeDasharray="100" />
          </svg>
          <ol className="relative grid gap-0 lg:grid-cols-5 lg:gap-6">
            {steps.map((s, i) => {
              const lit = active === `how-${s.n}`
              return (
                <li key={s.n} id={`how-${s.n}`} className={`group relative flex gap-5 pb-10 last:pb-0 lg:block lg:pb-0 ${lift[i]}`} data-reveal style={cssVars({ '--reveal-delay': i })}>
                  <span className="path-line-v absolute top-14 bottom-0 left-[1.6875rem] w-0.5 group-last:hidden lg:hidden" aria-hidden="true" />
                  <span className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl transition-colors duration-500 lg:mb-6 ${lit ? 'bg-cobalt text-white' : 'bg-white text-ink shadow-[var(--shadow-soft)] ring-1 ring-line'}`}>
                    <Icon name={icons[i]} className="size-6" />
                  </span>
                  <div>
                    <p className="num font-display text-[clamp(3rem,2rem+3vw,4.5rem)] leading-none font-semibold tracking-tighter text-cobalt" aria-hidden="true">
                      {s.n}
                    </p>
                    <h3 className="heading mt-2 text-2xl">
                      <span className="sr-only">Step {s.n}: </span>
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-muted">{s.text}</p>
                    <a href={`#${s.target}`} onClick={go(s.target)} className="link mt-3 inline-flex items-center gap-1 text-sm">
                      See it in action <Icon name="arrow" className="size-3.5" />
                    </a>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
