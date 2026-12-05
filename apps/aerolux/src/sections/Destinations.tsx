import { useState } from 'react'
import { Picture } from '../components/ui/Picture.tsx'
import { destinations, type DestinationId } from '../data/destinations.ts'
import { images } from '../data/images.ts'
import { properties, propertyById } from '../data/properties.ts'
import { scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { setDestination, useStore } from '../state/store.tsx'

export function Destinations() {
  const { state, dispatch } = useStore()
  const selected = state.filters.destination
  // When nothing is selected, the panel previews a destination without filtering anything.
  const [preview, setPreview] = useState<DestinationId>('maldives')
  const shownId = selected ?? preview
  const d = destinations.find((x) => x.id === shownId) ?? destinations[0]
  const featured = propertyById(d.propertyId)
  const stayCount = properties.filter((p) => p.destinationId === d.id).length

  const choose = (id: DestinationId) => {
    setPreview(id)
    dispatch(setDestination(selected === id ? null : id))
  }

  return (
    <section id="destinations" aria-labelledby="dest-title" className="section bg-sand/60">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="marker eyebrow text-gold-ink" data-reveal>
              <span>02</span>
              <span>Destinations</span>
            </p>
            <h2 id="dest-title" className="display d-xl mt-6" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Explore the <span className="italic-accent">extraordinary.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted md:col-span-5 md:justify-self-end" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            Six destinations, each with its own light, landscape and pace. Choose one to see its stay in the collection below.
          </p>
        </div>

        {/* Selection status */}
        <div className="mt-10 flex min-h-11 flex-wrap items-center justify-between gap-3 border-y border-stone py-2">
          <p className="meta text-muted" aria-live="polite">
            {selected ? (
              <>
                Showing stays in <strong className="font-medium text-charcoal">{d.name}</strong>
              </>
            ) : (
              'All destinations — select one to filter the stays'
            )}
          </p>
          {selected && (
            <button type="button" className="action" onClick={() => dispatch(setDestination(null))}>
              Clear selection <span aria-hidden="true">×</span>
            </button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Destination index */}
          <div className="lg:col-span-4">
            <ul className="snap-strip -mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) pb-2 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:pb-0" aria-label="Destinations">
              {destinations.map((x) => {
                const isSelected = selected === x.id
                const isShown = shownId === x.id
                return (
                  <li key={x.id} className="shrink-0 lg:border-b lg:border-stone">
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => choose(x.id)}
                      onMouseEnter={() => !selected && setPreview(x.id)}
                      onFocus={() => !selected && setPreview(x.id)}
                      className={`group flex w-full items-center gap-4 rounded-full border px-4 py-2 text-left transition-colors lg:rounded-none lg:border-0 lg:px-0 lg:py-5 ${
                        isSelected ? 'border-ocean bg-ocean text-ivory lg:bg-transparent lg:text-charcoal' : 'border-stone'
                      }`}
                    >
                      <span className={`coord hidden w-8 lg:block ${isShown ? 'text-gold-ink' : 'text-muted'}`}>{x.index}</span>
                      <span className="flex-1">
                        <span className={`display block whitespace-nowrap text-[1rem] leading-tight transition-[font-size,color] duration-500 lg:text-[1.65rem] ${isShown ? 'lg:text-ocean' : 'lg:text-charcoal/75'}`}>
                          {x.name}
                        </span>
                        <span className="meta hidden text-muted lg:block">{x.country}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`hidden h-px bg-gold transition-[width] duration-700 lg:block ${isShown ? 'w-12' : 'w-0'}`}
                      />
                      {isSelected && <span className="sr-only">(selected — press again to clear)</span>}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Feature panel */}
          <article className="lg:col-span-8" aria-labelledby="dest-panel-title">
            <div className="media grade relative aspect-[4/3] sm:aspect-[16/10]">
              <div key={d.id} className="crossfade absolute inset-0">
                <Picture image={images[d.image]} sizes="(min-width: 1024px) 60vw, 100vw" className="size-full object-cover" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(10,25,29,0.75),transparent)] p-5 pt-20 text-ivory sm:p-8 sm:pt-24">
                <p className="coord text-pearl">
                  {d.index} · {d.coordinates}
                </p>
                <h3 id="dest-panel-title" className="display d-lg mt-2">
                  {d.name}
                </h3>
              </div>
            </div>
            <div key={`t-${d.id}`} className="swap-in mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:gap-10">
              <div>
                <p className="eyebrow text-gold-ink">
                  {d.country} · {d.theme}
                </p>
                <p className="lede mt-3 max-w-2xl">{d.introduction}</p>
              </div>
              <div className="flex flex-col gap-3 border-t border-stone pt-4 md:min-w-60 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                <p className="eyebrow text-muted">Featured stay</p>
                <button
                  type="button"
                  className="display text-left text-[1.35rem] leading-tight"
                  onClick={() => dispatch({ type: 'open-property', id: d.propertyId })}
                >
                  <span className="link">{featured?.name}</span>
                </button>
                <p className="meta text-muted">
                  {stayCount} conceptual {stayCount === 1 ? 'stay' : 'stays'}
                </p>
                <button
                  type="button"
                  className="action self-start"
                  onClick={() => {
                    dispatch(setDestination(d.id))
                    scrollToSection('stays')
                  }}
                >
                  Explore {d.name} <span aria-hidden="true" className="arrow">→</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
