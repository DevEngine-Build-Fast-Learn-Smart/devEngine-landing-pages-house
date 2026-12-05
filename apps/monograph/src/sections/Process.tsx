import { process } from '../data/content.ts'
import { useActiveSection } from '../hooks/useActiveSection.ts'
import { cssVars } from '../lib/style.ts'

const STAGE_IDS = process.map((s) => `stage-${s.title.toLowerCase()}`)

/** Scroll-aware process: the stage crossing the middle of the viewport becomes the current one. */
export function Process() {
  const active = useActiveSection(STAGE_IDS, 'last')
  const activeIndex = active ? STAGE_IDS.indexOf(active) : -1
  const progress = activeIndex < 0 ? 0 : (activeIndex + 1) / STAGE_IDS.length

  return (
    <section id="process" aria-labelledby="process-title" className="section border-t border-ink bg-paper-2">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-height)+2rem)]">
            <p className="label text-muted" data-reveal>
              (04) Process
            </p>
            <h2 id="process-title" className="display-xl mt-4" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              How it <span className="serif text-[1.08em]">unfolds</span>
            </h2>
            <p className="mt-6 max-w-sm text-muted">Five stages, each with a clear output — so everyone always knows where the work stands.</p>
            <div className="mt-10 hidden lg:block" aria-hidden="true">
              <p className="mono">
                Stage <span className="text-cobalt">{String(Math.max(activeIndex + 1, 1)).padStart(2, '0')}</span> / {String(STAGE_IDS.length).padStart(2, '0')}
              </p>
              <div className="mt-3 h-px w-full max-w-xs bg-rule">
                <div className="h-px origin-left bg-cobalt transition-transform duration-700" style={{ transform: `scaleX(${progress})` }} />
              </div>
            </div>
          </div>
        </div>

        <ol className="lg:col-span-8">
          {process.map((stage, i) => {
            const current = active === STAGE_IDS[i]
            return (
              <li
                key={stage.title}
                id={STAGE_IDS[i]}
                aria-current={current ? 'step' : undefined}
                className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-ink py-8 md:gap-x-10 md:py-12"
              >
                <span
                  className={`text-[clamp(3rem,2rem+4vw,6.5rem)] leading-[0.8] font-extrabold tracking-[-0.05em] transition-[color,font-variation-settings] duration-700 ${
                    current ? 'text-cobalt [font-variation-settings:"wdth"_125]' : 'text-ink/55 [font-variation-settings:"wdth"_62]'
                  }`}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="display-lg">
                    <span className="sr-only">Stage {i + 1}: </span>
                    {stage.title}
                  </h3>
                  <p className="lede mt-3 max-w-md text-ink-2">{stage.body}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
