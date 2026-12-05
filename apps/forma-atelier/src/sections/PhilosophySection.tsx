import { useRef, useState, type KeyboardEvent } from 'react'
import { SectionLabel } from '../components/ui/SectionLabel.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { principles } from '../data/content.ts'
import { images } from '../data/images.ts'

/**
 * An interactive index of five principles. Implemented as an accessible tab set
 * (arrow keys, Home/End), and on pointer devices hovering a word previews it.
 * All five images are rendered and cross-faded, so switching never waits on a download.
 */
export function PhilosophySection() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const focusTab = (index: number) => {
    const next = (index + principles.length) % principles.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: principles.length - 1,
    }
    if (event.key in keys) {
      event.preventDefault()
      focusTab(keys[event.key])
    }
  }

  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="section relative">
      <div className="container-wide">
        <SectionLabel index="04">Philosophy</SectionLabel>
        <h2 id="philosophy-title" className="display-lg mt-8 max-w-5xl text-balance" data-reveal>
          Designing with intention. <em className="text-bronze-deep">Building with meaning.</em>
        </h2>

        <div className="mt-16 grid gap-12 sm:mt-24 lg:grid-cols-12 lg:gap-x-8">
          <div role="tablist" aria-label="Design principles" aria-orientation="vertical" className="lg:col-span-5">
            {principles.map((principle, index) => {
              const selected = active === index
              return (
                <button
                  key={principle.word}
                  ref={(el) => {
                    tabs.current[index] = el
                  }}
                  role="tab"
                  type="button"
                  id={`principle-tab-${index}`}
                  aria-selected={selected}
                  aria-controls={`principle-panel-${index}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`principle-tab group flex w-full items-baseline gap-5 border-b hairline py-4 text-left transition-colors duration-500 sm:py-5 ${
                    selected ? 'text-ink' : 'text-ink/60 hover:text-ink/85'
                  }`}
                >
                  <span className="label w-6 shrink-0 text-bronze-deep">{String(index + 1).padStart(2, '0')}</span>
                  <span className="font-display text-[clamp(2.25rem,1.6rem+3vw,4.5rem)] leading-none transition-transform duration-700 group-aria-selected:translate-x-2 group-aria-selected:italic">
                    {principle.word}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="lg:sticky lg:top-[calc(var(--nav-height)+2rem)]">
              <div className="media relative aspect-[4/3] lg:aspect-[5/4]">
                {principles.map((principle, index) => (
                  <div
                    key={principle.word}
                    aria-hidden={active !== index}
                    className={`absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-[var(--ease-architect)] ${
                      active === index ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                    }`}
                  >
                    <Picture image={images[principle.image]} sizes="(min-width: 1024px) 45vw, 100vw" className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
              {principles.map((principle, index) => (
                <div
                  key={principle.word}
                  role="tabpanel"
                  id={`principle-panel-${index}`}
                  aria-labelledby={`principle-tab-${index}`}
                  hidden={active !== index}
                  className="principle-panel mt-8"
                >
                  <h3 className="display-sm">{principle.title}</h3>
                  <p className="measure mt-4 text-olive">{principle.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
