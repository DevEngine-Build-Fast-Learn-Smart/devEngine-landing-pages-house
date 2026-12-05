import { useState } from 'react'
import { Picture } from '../components/ui/Picture.tsx'
import { destinationById } from '../data/destinations.ts'
import { experiences, type Experience } from '../data/experiences.ts'
import { images } from '../data/images.ts'
import type { ExperienceId } from '../data/properties.ts'
import { scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

function useExplore() {
  const { dispatch } = useStore()
  return (id: ExperienceId) => {
    dispatch({ type: 'filter', patch: { experience: id, type: 'all', destination: null } })
    scrollToSection('stays')
  }
}

const places = (e: Experience) => e.destinations.map((id) => destinationById(id)?.name).join(' · ')

export function Experiences() {
  const [active, setActive] = useState<ExperienceId>('private')
  const explore = useExplore()

  return (
    <section id="experiences" aria-labelledby="exp-title" className="section bg-sand/60">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="marker eyebrow text-gold-ink" data-reveal>
              <span>05</span>
              <span>Signature experiences</span>
            </p>
            <h2 id="exp-title" className="display d-xl mt-6" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Travel beyond <span className="italic-accent">the itinerary.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted md:col-span-5 md:justify-self-end" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            AEROLUX is about what happens beyond the room: the reef at dawn, a long table at dusk, a garden at its quietest hour.
          </p>
        </div>

        {/* Desktop: expanding panels */}
        <div className="mt-12 hidden h-[34rem] gap-3 lg:flex xl:h-[38rem]" role="list">
          {experiences.map((e) => {
            const isActive = active === e.id
            return (
              <div
                key={e.id}
                role="listitem"
                className="exp-panel on-dark group relative min-w-0 overflow-hidden text-ivory"
                style={{ flexGrow: isActive ? 5 : 1, flexBasis: 0 }}
                onMouseEnter={() => setActive(e.id)}
              >
                <div className="media grade absolute inset-0">
                  <Picture image={images[e.image]} sizes="50vw" className="size-full object-cover transition-transform duration-[1.6s] group-hover:scale-105" />
                </div>
                <div className={`absolute inset-0 transition-colors duration-700 ${isActive ? 'bg-[linear-gradient(to_top,rgba(10,25,29,0.85),rgba(10,25,29,0.1)_60%)]' : 'bg-ocean/55'}`} />
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={`exp-${e.id}`}
                  onClick={() => setActive(e.id)}
                  onFocus={() => setActive(e.id)}
                  className="absolute inset-0 z-10 flex flex-col justify-between p-6 text-left"
                >
                  <span className="coord text-pearl">{e.index}</span>
                  <span className={`display whitespace-nowrap transition-all duration-700 ${isActive ? 'd-md' : '-rotate-90 self-start text-[1.35rem] [transform-origin:0_0] translate-y-[1rem]'}`}>
                    {isActive ? null : e.title}
                  </span>
                </button>
                <div
                  id={`exp-${e.id}`}
                  className={`absolute inset-x-0 bottom-0 z-20 p-8 transition-[opacity,transform] duration-700 ${isActive ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
                  inert={!isActive}
                >
                  <p className="coord text-gold-soft">{places(e)}</p>
                  <h3 className="display d-md mt-2">{e.title}</h3>
                  <p className="mt-3 max-w-md text-pearl">{e.description}</p>
                  <p className="mt-2 max-w-md text-mist">{e.detail}</p>
                  <button type="button" className="action mt-5 text-ivory" onClick={() => explore(e.id)}>
                    Explore stays for this <span aria-hidden="true" className="arrow">→</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Mobile & tablet: swipeable strip */}
        <ul className="snap-strip -mx-(--gutter) mt-10 flex gap-4 overflow-x-auto px-(--gutter) pb-4 lg:hidden" aria-label="Signature experiences">
          {experiences.map((e) => (
            <li key={e.id} className="w-[82%] max-w-sm shrink-0 sm:w-[46%]">
              <article className="flex h-full flex-col">
                <div className="media grade aspect-[4/5]">
                  <Picture image={images[e.image]} sizes="(min-width: 640px) 46vw, 82vw" />
                  <span className="coord absolute top-4 left-4 bg-ivory/90 px-2 py-1 text-charcoal">{e.index}</span>
                </div>
                <p className="coord mt-4 text-gold-ink">{places(e)}</p>
                <h3 className="display d-sm mt-1">{e.title}</h3>
                <p className="mt-2 flex-1 text-muted">{e.description}</p>
                <button type="button" className="action mt-4 self-start" onClick={() => explore(e.id)}>
                  Explore <span aria-hidden="true" className="arrow">→</span>
                </button>
              </article>
            </li>
          ))}
        </ul>
        <p className="meta mt-2 text-muted lg:hidden" aria-hidden="true">
          Swipe to see all five →
        </p>
      </div>
    </section>
  )
}
