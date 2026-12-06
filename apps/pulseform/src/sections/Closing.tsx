import { useRef, useState } from 'react'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowLeft, ArrowRight, CloseIcon, ExpandIcon, InfoIcon, PlusIcon } from '../components/ui/Icons.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { Picture, type ImageAsset } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { articleById, articles } from '../data/journal.ts'
import { faqs, site } from '../data/site.ts'
import { go } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

/* ==========================================================================
   16 — Gallery + lightbox
   ========================================================================== */
type Shape = 'big' | 'tall' | 'sq'
const gallery: { image: ImageAsset; caption: string; shape: Shape }[] = [
  { image: images.gallery5, caption: 'Balance work in a mixed-ability class', shape: 'big' },
  { image: images.gallery1, caption: 'Chalk, grip and focus', shape: 'tall' },
  { image: images.gallery3, caption: 'The dumbbell rack in the strength zone', shape: 'tall' },
  { image: images.gallery2, caption: 'Rope detail on the functional floor', shape: 'sq' },
  { image: images.coachJordan, caption: 'Coaching in action', shape: 'sq' },
  { image: images.gallery4, caption: 'Kettlebells ready for BASE', shape: 'sq' },
  { image: images.gallery6, caption: 'A FLOW class in the movement studio', shape: 'sq' },
]
const SHAPE: Record<Shape, string> = {
  big: 'col-span-2 row-span-2 aspect-square md:aspect-auto',
  tall: 'row-span-2 aspect-[1/2] md:aspect-auto',
  sq: 'aspect-square md:aspect-auto',
}

export function Gallery() {
  const { dispatch } = useStore()
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section bg-carbon">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Heading id="gallery-title" eyebrow="Studio gallery" title="Inside the rhythm." />
          <p className="max-w-xs text-[0.875rem] text-grey" data-reveal="">
            Select any image to view it larger. Use the arrow keys or swipe to move between photographs.
          </p>
        </div>
        <ul className="mt-12 grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 md:auto-rows-[13rem] md:grid-cols-4 lg:auto-rows-[16rem]">
          {gallery.map((g, i) => (
            <li key={g.image.src} className={SHAPE[g.shape]} data-reveal="fade" style={cssVars({ '--reveal-delay': i % 4 })}>
              <button type="button" onClick={() => dispatch({ type: 'gallery', index: i })} aria-haspopup="dialog" className="frame zoom group block size-full">
                <Picture image={g.image} sizes={g.shape === 'big' ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'} alt="" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-carbon/90 to-transparent p-3 pt-10 text-left text-[0.8125rem] font-semibold text-white transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                  <span>{g.caption}</span>
                  <ExpandIcon className="shrink-0 text-lime" />
                </span>
                <span className="sr-only">
                  — open photo {i + 1} of {gallery.length}
                </span>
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
  const navBtn = 'grid size-12 place-items-center rounded-full border border-line bg-carbon/70 text-white hover:border-lime hover:text-lime'

  return (
    <Modal open={state.galleryIndex !== null} onClose={close} labelledBy="lightbox-title" className="is-dark">
      <div
        className="sheet flex h-full flex-col"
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
          <p className="num text-[0.875rem] font-bold text-grey" aria-live="polite">
            <span className="text-lime">{String(last + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
          </p>
          <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10" aria-label="Close gallery">
            <CloseIcon size={22} />
          </button>
        </div>
        <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
          <figure key={last} className="swap-in flex h-full max-h-full w-full max-w-6xl flex-col items-center justify-center">
            <Picture image={item.image} sizes="(min-width: 1280px) 72rem, 100vw" className="max-h-[calc(100dvh-11rem)] w-auto max-w-full rounded-[var(--radius)] object-contain" />
            <figcaption id="lightbox-title" className="mt-4 text-center text-[0.9375rem] text-white/90">
              {item.caption}
            </figcaption>
          </figure>
          <button type="button" onClick={() => step(-1)} className={`${navBtn} absolute top-1/2 left-2 hidden -translate-y-1/2 sm:left-5 sm:grid`} aria-label="Previous photo">
            <ArrowLeft />
          </button>
          <button type="button" onClick={() => step(1)} className={`${navBtn} absolute top-1/2 right-2 hidden -translate-y-1/2 sm:right-5 sm:grid`} aria-label="Next photo">
            <ArrowRight />
          </button>
        </div>
        <div className="wrap flex shrink-0 justify-center gap-3 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:hidden">
          <button type="button" onClick={() => step(-1)} className={navBtn} aria-label="Previous photo">
            <ArrowLeft />
          </button>
          <button type="button" onClick={() => step(1)} className={navBtn} aria-label="Next photo">
            <ArrowRight />
          </button>
        </div>
      </div>
    </Modal>
  )
}

/* ==========================================================================
   17 — Journal
   ========================================================================== */
export function Journal() {
  const { dispatch } = useStore()
  const [lead, ...rest] = articles
  const open = (id: string) => dispatch({ type: 'article', id })
  return (
    <section id="journal" aria-labelledby="journal-title" className="section bg-charcoal">
      <div className="wrap">
        <Heading id="journal-title" eyebrow="Fitness stories" title="Movement has many stories." intro="General reading on strength, rhythm, recovery and consistency — informational only, not personal medical advice." />
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <article className="group lg:col-span-6" data-reveal="">
            <div className="frame zoom aspect-[4/3]">
              <Picture image={lead.image} sizes="(min-width: 1024px) 45vw, 100vw" alt="" />
            </div>
            <p className="mt-5 flex items-center gap-3 text-[0.75rem] font-bold tracking-[0.1em] uppercase">
              <span className="text-lime">{lead.category}</span>
              <span className="text-grey">Undated · {lead.readMinutes} min read</span>
            </p>
            <h3 className="display d-md mt-2">{lead.title}</h3>
            <p className="mt-3 max-w-xl text-white/80">{lead.description}</p>
            <button type="button" onClick={() => open(lead.id)} aria-haspopup="dialog" className="text-link mt-3">
              <span>Read article</span> <ArrowRight size={14} />
              <span className="sr-only">: {lead.title}</span>
            </button>
          </article>
          <ul className="divide-y divide-line border-y border-line lg:col-span-6">
            {rest.map((a, i) => (
              <li key={a.id} className="group grid grid-cols-[6rem_minmax(0,1fr)] gap-4 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6" data-reveal="" style={cssVars({ '--reveal-delay': i })}>
                <div className="frame zoom aspect-square sm:aspect-[4/3]">
                  <Picture image={a.image} sizes="9rem" alt="" />
                </div>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-x-3 text-[0.6875rem] font-bold tracking-[0.1em] uppercase">
                    <span className="text-lime">{a.category}</span>
                    <span className="text-grey">Undated · {a.readMinutes} min</span>
                  </p>
                  <h3 className="mt-1.5 text-[1.0625rem] leading-snug font-bold sm:text-[1.1875rem]">{a.title}</h3>
                  <p className="mt-1 hidden text-[0.875rem] text-grey sm:block">{a.description}</p>
                  <button type="button" onClick={() => open(a.id)} aria-haspopup="dialog" className="text-link min-h-9 text-[0.75rem]">
                    <span>Read</span> <ArrowRight size={13} />
                    <span className="sr-only">: {a.title}</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function ArticleDialog() {
  const { state, dispatch } = useStore()
  const [last, setLast] = useState(state.articleId)
  if (state.articleId && state.articleId !== last) setLast(state.articleId)
  const close = () => dispatch({ type: 'article', id: null })
  const a = last ? articleById[last] : null
  return (
    <Modal open={state.articleId !== null} onClose={close} labelledBy="article-title" className="is-scroll">
      {a && (
        <div className="dialog-center">
          <article className="dialog-card card relative w-full max-w-3xl overflow-hidden bg-charcoal">
            <button type="button" onClick={close} className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-carbon/80 text-white hover:bg-carbon" aria-label="Close article">
              <CloseIcon />
            </button>
            <div className="frame aspect-[16/8] rounded-none">
              <Picture image={a.image} sizes="(min-width: 768px) 48rem, 100vw" />
            </div>
            <div className="p-5 sm:p-10">
              <p className="flex items-center gap-3 text-[0.75rem] font-bold tracking-[0.1em] uppercase">
                <span className="text-lime">{a.category}</span>
                <span className="text-grey">Undated editorial sample · {a.readMinutes} min read</span>
              </p>
              <h2 id="article-title" className="display d-lg mt-3">
                {a.title}
              </h2>
              <p className="lede mt-4 text-white/90">{a.description}</p>
              <div className="mt-6 space-y-4 text-white/80">
                {a.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-8 flex items-start gap-2 border-t border-line pt-5 text-[0.8125rem] text-grey">
                <InfoIcon size={14} className="mt-0.5 shrink-0" />
                {site.healthNote}
              </p>
            </div>
          </article>
        </div>
      )}
    </Modal>
  )
}

/* ==========================================================================
   18 — FAQ
   ========================================================================== */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="on-light section bg-neutral">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Heading id="faq-title" eyebrow="FAQ" title="Questions, answered." />
          <p className="mt-6 max-w-sm text-slate" data-reveal="">
            The schedule, booking and membership on this page are demonstrations. For anything health-related, please speak to a qualified professional.
          </p>
        </div>
        <div className="divide-y divide-line-light border-y border-line-light lg:col-span-8">
          {faqs.map((f, i) => (
            <details key={f.q} className="faq-item group">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 text-left text-[1.0625rem] font-bold sm:text-[1.125rem]">
                <span className="flex gap-4">
                  <span className="num w-6 shrink-0 text-[0.875rem] text-lime-ink">{String(i + 1).padStart(2, '0')}</span>
                  {f.q}
                </span>
                <span className="plus grid size-9 shrink-0 place-items-center rounded-full border border-line-light group-hover:border-charcoal">
                  <PlusIcon size={16} />
                </span>
              </summary>
              <div className="faq-body pb-5 pl-10 pr-12 text-slate">
                <p>{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   19 — Final CTA
   ========================================================================== */
export function FinalCta() {
  return (
    <section id="start" aria-labelledby="final-title" className="relative isolate overflow-hidden bg-carbon">
      <div className="absolute inset-0 -z-10" data-reveal="fade">
        <Picture image={images.finalCta} sizes="100vw" className="h-full w-full object-cover" alt="" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgb(9_11_9/0.95)_10%,rgb(9_11_9/0.55)_60%,rgb(9_11_9/0.7)_100%)]" />
      </div>
      <div className="wrap flex min-h-[38rem] flex-col justify-end py-20 sm:min-h-[44rem] sm:py-28">
        <p className="eyebrow" data-reveal="">
          Find your stronger
        </p>
        <h2 id="final-title" className="display d-xl mt-5 max-w-[14ch] text-white" data-reveal="" style={cssVars({ '--reveal-delay': 1 })}>
          Your next chapter starts with <span className="text-lime">movement.</span>
        </h2>
        <p className="lede mt-6 max-w-xl text-white/85" data-reveal="" style={cssVars({ '--reveal-delay': 2 })}>
          Find a training experience that fits your rhythm. Show up, move with intention, and keep building.
        </p>
        <div className="mt-9 flex flex-wrap gap-3" data-reveal="" style={cssVars({ '--reveal-delay': 3 })}>
          <a href="#schedule" onClick={go('schedule')} className="btn btn-lime group">
            Explore the Class Schedule <ArrowRight className="arrow" />
          </a>
          <a href="#first-visit" onClick={go('first-visit')} className="btn btn-line">
            Start Your First Session
          </a>
        </div>
      </div>
    </section>
  )
}
