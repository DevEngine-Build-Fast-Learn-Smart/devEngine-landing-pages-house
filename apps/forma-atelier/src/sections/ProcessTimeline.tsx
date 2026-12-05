import { useEffect, useRef, useState } from 'react'
import { SectionLabel } from '../components/ui/SectionLabel.tsx'
import { processSteps } from '../data/content.ts'
import { cssVars } from '../lib/style.ts'

/**
 * Five-stage process. As each stage crosses the middle of the viewport it becomes
 * the active stage, and the vertical datum line fills to it. Every stage is always
 * readable — the active state only adds emphasis.
 */
export function ProcessTimeline() {
  const [active, setActive] = useState(0)
  const items = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-48% 0px -48% 0px' },
    )
    items.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="process" aria-labelledby="process-title" className="section bg-ink text-ivory">
      <div className="container-wide grid gap-14 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-height)+3rem)]">
            <SectionLabel index="06" tone="light">
              Process
            </SectionLabel>
            <h2 id="process-title" className="display-lg mt-8 text-balance" data-reveal>
              From first walk <em>to final light.</em>
            </h2>
            <p className="mt-8 max-w-sm text-mist" data-reveal>
              A deliberate sequence, unhurried by design. Each stage closes only when the one before it feels resolved.
            </p>
            <p className="mt-10 hidden font-display text-[7rem] leading-none text-bronze/70 italic lg:block" aria-hidden="true">
              {String(active + 1).padStart(2, '0')}
              <span className="text-[2rem] text-ivory/60 not-italic"> / 05</span>
            </p>
          </div>
        </div>

        <ol
          className="process-list relative lg:col-span-7 lg:col-start-6"
          style={cssVars({ '--progress': (active + 1) / processSteps.length })}
        >
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[0.6875rem] w-px bg-ivory/15" />
          <span aria-hidden="true" className="process-fill absolute top-2 bottom-2 left-[0.6875rem] w-px origin-top bg-bronze" />
          {processSteps.map((step, index) => {
            const isActive = index === active
            const isPast = index < active
            return (
              <li
                key={step.title}
                ref={(el) => {
                  items.current[index] = el
                }}
                data-index={index}
                aria-current={isActive ? 'step' : undefined}
                className="relative grid grid-cols-[1.5rem_1fr] gap-x-6 pb-14 last:pb-0 sm:gap-x-10 sm:pb-20"
              >
                <span
                  aria-hidden="true"
                  className={`relative z-10 mt-2 size-[1.375rem] rounded-full border transition-all duration-700 ${
                    isActive || isPast ? 'border-bronze bg-bronze' : 'border-ivory/30 bg-ink'
                  } ${isActive ? 'scale-100 ring-8 ring-bronze/15' : 'scale-75'}`}
                />
                <div>
                  <p className="label text-bronze">Stage {String(index + 1).padStart(2, '0')}</p>
                  <h3 className={`display-md mt-3 transition-colors duration-700 ${isActive ? 'text-ivory' : 'text-ivory/60'}`}>
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-mist">{step.body}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
