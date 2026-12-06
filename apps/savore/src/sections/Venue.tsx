import { useRef, useState, type KeyboardEvent } from 'react'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowLeft, ArrowRight, CloseIcon, ExpandIcon, Lozenge } from '../components/ui/Icons.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { experiences, gallery, guestSteps, spaceNotes } from '../data/experiences.ts'
import { images } from '../data/images.ts'
import { scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

export function Space() {
  return (
    <section id="space" aria-labelledby="space-title" className="section bg-soft">
      <div className="wrap">
        <Heading
          id="space-title"
          eyebrow="Our Space"
          title={
            <>
              A setting designed <em>for the moment.</em>
            </>
          }
          intro="An intimate dining room of warm light, soft textures and generous space — composed so that attention stays on the table and the company around it."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="frame zoom aspect-[4/3] lg:col-span-8 lg:aspect-auto lg:min-h-[36rem]" data-reveal="mask">
            <Picture image={images.interiorRoom} sizes="(min-width: 1024px) 60vw, 92vw" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            <div className="frame zoom arch aspect-[4/5] sm:aspect-auto sm:h-full lg:aspect-[4/5] lg:h-auto" data-reveal="" style={cssVars({ '--reveal-delay': 1 })}>
              <Picture image={images.interiorTable} sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw" />
            </div>
            <ul className="grid content-start gap-5" data-reveal="" style={cssVars({ '--reveal-delay': 2 })}>
              {spaceNotes.map((n) => (
                <li key={n.title} className="border-t border-line pt-4">
                  <h3 className="display text-[1.35rem]">{n.title}</h3>
                  <p className="muted mt-1 text-[0.9375rem]">{n.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PrivateDining() {
  const { dispatch } = useStore()
  const [index, setIndex] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const item = experiences[index]
  const total = experiences.length

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const map: Record<string, number> = { ArrowDown: index + 1, ArrowRight: index + 1, ArrowUp: index - 1, ArrowLeft: index - 1, Home: 0, End: total - 1 }
    if (!(e.key in map)) return
    e.preventDefault()
    const next = (map[e.key] + total) % total
    setIndex(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="experiences" aria-labelledby="experiences-title" className="section on-dark bg-wine">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Heading
            id="experiences-title"
            eyebrow="Private Dining & Experiences"
            title={
              <>
                Some moments deserve <em className="text-gold">their own setting.</em>
              </>
            }
          />
          <p className="demo-note shrink-0" data-reveal="">
            <Lozenge size={6} /> Capacities are illustrative
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div role="tablist" aria-label="Experiences" aria-orientation="vertical" className="lg:col-span-5">
            {experiences.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`exp-tab-${x.id}`}
                aria-selected={i === index}
                aria-controls="exp-panel"
                tabIndex={i === index ? 0 : -1}
                onClick={() => setIndex(i)}
                onKeyDown={onKey}
                className="group flex w-full items-baseline gap-5 border-t border-line-dark py-5 text-left last:border-b"
              >
                <span className="mono text-[0.75rem] text-mist group-aria-selected:text-gold">0{i + 1}</span>
                <span className="display flex-1 text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-tight text-ivory/60 transition-colors group-hover:text-ivory group-aria-selected:text-ivory">
                  {x.title}
                </span>
                <ArrowRight className="text-gold opacity-0 transition-opacity group-aria-selected:opacity-100" />
              </button>
            ))}
          </div>

          <div id="exp-panel" role="tabpanel" aria-labelledby={`exp-tab-${item.id}`} className="lg:col-span-7">
            <div key={item.id} className="swap-in">
              <div className="frame aspect-[16/10]">
                <Picture image={item.image} sizes="(min-width: 1024px) 52vw, 92vw" />
              </div>
              <div className="mt-7 grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                <div>
                  <h3 className="display d-sm">{item.title}</h3>
                  <p className="muted mt-3 max-w-lg">{item.text}</p>
                  <p className="mono mt-4 text-[0.75rem] text-gold">{item.capacity}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-ivory self-start sm:self-end"
                  onClick={() => {
                    dispatch({ type: 'preset', experience: 'private' })
                    scrollToSection('reservation')
                  }}
                >
                  Make an Inquiry <ArrowRight className="arrow" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function GuestExperience() {
  return (
    <section id="guest" aria-labelledby="guest-title" className="section grain">
      <div className="wrap">
        <Heading
          id="guest-title"
          eyebrow="The Guest Experience"
          align="center"
          title={
            <>
              Every detail <em>matters.</em>
            </>
          }
          intro="An evening at SAVORÉ unfolds in five quiet movements."
        />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
          <span aria-hidden="true" className="absolute top-[1.4rem] right-[10%] left-[10%] hidden h-px bg-line md:block" />
          {guestSteps.map((s, i) => (
            <li key={s.number} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-4 md:block md:text-center" data-reveal="" style={cssVars({ '--reveal-delay': i })}>
              <span className="mono relative grid size-11 place-items-center rounded-full border border-copper bg-ivory text-[0.8125rem] text-copper-ink md:mx-auto">
                {s.number}
              </span>
              <div>
                <h3 className="display text-[1.5rem] md:mt-6">{s.title}</h3>
                <p className="muted mt-2 text-[0.9375rem] md:mx-auto md:max-w-[15rem]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const SHAPE = { tall: 'aspect-[4/5] md:row-span-2 md:aspect-auto', wide: 'col-span-2 aspect-[16/9] md:aspect-auto', square: 'aspect-square md:aspect-auto' }

export function Gallery() {
  const { dispatch } = useStore()
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section on-dark bg-charcoal">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Heading
            id="gallery-title"
            eyebrow="The Table"
            title={
              <>
                Moments from <em className="text-gold">the evening.</em>
              </>
            }
          />
          <p className="muted max-w-xs text-[0.875rem]" data-reveal="">
            Select any image to view it larger. Use the arrow keys or swipe to move between photographs.
          </p>
        </div>
        <ul className="mt-12 grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 md:auto-rows-[13rem] md:grid-cols-4 lg:auto-rows-[15rem]">
          {gallery.map((g, i) => (
            <li key={g.image.src + i} className={SHAPE[g.shape]} data-reveal="fade" style={cssVars({ '--reveal-delay': i % 4 })}>
              <button
                type="button"
                onClick={() => dispatch({ type: 'gallery', index: i })}
                aria-haspopup="dialog"
                className="frame zoom group block size-full"
              >
                <Picture image={g.image} sizes="(min-width: 768px) 25vw, 50vw" alt="" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-charcoal/85 to-transparent p-3 pt-10 text-left text-[0.8125rem] text-ivory opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                  <span>{g.caption}</span>
                  <ExpandIcon className="shrink-0" />
                </span>
                <span className="sr-only">— open photo {i + 1} of {gallery.length}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Lightbox() {
  const { state, dispatch } = useStore()
  const [last, setLast] = useState(state.galleryIndex ?? 0)
  if (state.galleryIndex !== null && state.galleryIndex !== last) setLast(state.galleryIndex)
  const touch = useRef<number | null>(null)
  const total = gallery.length
  const item = gallery[last]
  const close = () => dispatch({ type: 'gallery', index: null })
  const step = (d: number) => dispatch({ type: 'gallery', index: (last + d + total) % total })

  return (
    <Modal open={state.galleryIndex !== null} onClose={close} labelledBy="lightbox-title" className="is-dark">
      <div
        className="sheet on-dark flex h-full flex-col"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        onTouchStart={(e) => {
          touch.current = e.touches[0]?.clientX ?? null
        }}
        onTouchEnd={(e) => {
          if (touch.current === null) return
          const dx = (e.changedTouches[0]?.clientX ?? touch.current) - touch.current
          touch.current = null
          if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1)
        }}
      >
        <div className="wrap flex h-(--header-h) shrink-0 items-center justify-between pt-[env(safe-area-inset-top)]">
          <p className="mono text-[0.8125rem] text-mist" aria-live="polite">
            {String(last + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </p>
          <button type="button" onClick={close} className="grid size-11 place-items-center text-ivory" aria-label="Close gallery">
            <CloseIcon size={22} />
          </button>
        </div>
        <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
          <figure key={last} className="swap-in flex h-full max-h-full w-full max-w-6xl flex-col items-center justify-center">
            <Picture image={item.image} sizes="(min-width: 1280px) 72rem, 100vw" className="max-h-[calc(100dvh-11rem)] w-auto max-w-full object-contain" />
            <figcaption id="lightbox-title" className="mt-4 text-center text-[0.9375rem] text-ivory/90">
              {item.caption}
            </figcaption>
          </figure>
          <button type="button" onClick={() => step(-1)} className="absolute top-1/2 left-2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-line-dark bg-charcoal/60 text-ivory hover:border-ivory sm:left-5 sm:grid" aria-label="Previous photo">
            <ArrowLeft />
          </button>
          <button type="button" onClick={() => step(1)} className="absolute top-1/2 right-2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-line-dark bg-charcoal/60 text-ivory hover:border-ivory sm:right-5 sm:grid" aria-label="Next photo">
            <ArrowRight />
          </button>
        </div>
        <div className="wrap flex shrink-0 justify-center gap-3 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:hidden">
          <button type="button" onClick={() => step(-1)} className="grid size-12 place-items-center rounded-full border border-line-dark text-ivory" aria-label="Previous photo">
            <ArrowLeft />
          </button>
          <button type="button" onClick={() => step(1)} className="grid size-12 place-items-center rounded-full border border-line-dark text-ivory" aria-label="Next photo">
            <ArrowRight />
          </button>
        </div>
      </div>
    </Modal>
  )
}
