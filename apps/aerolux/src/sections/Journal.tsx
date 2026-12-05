import { useEffect, useRef, useState } from 'react'
import { CloseIcon } from '../components/ui/Icons.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { journal } from '../data/stories.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

function StoryDialog() {
  const { state, dispatch } = useStore()
  const id = state.storyId
  const [shown, setShown] = useState(id ?? journal[0].id)
  if (id && id !== shown) setShown(id)
  const index = Math.max(0, journal.findIndex((s) => s.id === (id ?? shown)))
  const story = journal[index]
  const next = journal[(index + 1) % journal.length]
  const ref = useRef<HTMLElement>(null)
  const close = () => dispatch({ type: 'open-story', id: null })

  useEffect(() => {
    if (id) ref.current?.closest('dialog')?.scrollTo({ top: 0 })
  }, [id])

  return (
    <Modal open={id !== null} onClose={close} labelledBy="story-title" className="is-scroll">
      <article ref={ref} className="panel-sheet bg-ivory">
        <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-sand bg-ivory/95 px-5 backdrop-blur sm:px-8">
          <p className="eyebrow text-gold-ink">The AEROLUX Journal</p>
          <button type="button" onClick={close} className="flex size-11 items-center justify-center" aria-label="Close article">
            <CloseIcon />
          </button>
        </div>
        <div className="media grade aspect-[16/9] max-h-[60svh] w-full sm:aspect-[21/9]">
          <Picture image={images[story.cover]} alt="" sizes="100vw" />
        </div>
        <div className="wrap max-w-3xl py-12 sm:py-16">
          <p className="coord text-muted">
            {story.category} · {story.readTime}
          </p>
          <h2 id="story-title" className="display d-lg mt-3">
            {story.title}
          </h2>
          <p className="lede mt-5 text-muted">{story.description}</p>
          <div className="mt-8 space-y-5 text-[1.125rem] leading-relaxed">
            {story.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <p className="mt-10 border-l-2 border-gold pl-4 text-[0.875rem] text-muted">
            Editorial preview written for this design demonstration.
          </p>
          <button type="button" onClick={() => dispatch({ type: 'open-story', id: next.id })} className="mt-10 block w-full border-y border-stone py-6 text-left">
            <span className="eyebrow text-muted">Next story →</span>
            <span className="display d-sm mt-2 block">
              <span className="link">{next.title}</span>
            </span>
          </button>
        </div>
      </article>
    </Modal>
  )
}

export function Journal() {
  const { dispatch } = useStore()
  const [lead, ...rest] = journal
  const open = (id: string) => dispatch({ type: 'open-story', id })

  return (
    <section id="journal" aria-labelledby="journal-title" className="section">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="marker eyebrow text-gold-ink" data-reveal>
              <span>09</span>
              <span>The AEROLUX Journal</span>
            </p>
            <h2 id="journal-title" className="display d-xl mt-6" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Stories for the <span className="italic-accent">curious traveller.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted md:col-span-5 md:justify-self-end" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            Notes on islands, mountains, slow travel and the design of places worth staying in.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <article className="stay-card group relative lg:col-span-7" data-reveal>
            <div className="stay-img media grade aspect-[4/3]">
              <Picture image={images[lead.cover]} alt="" sizes="(min-width: 1024px) 55vw, 100vw" className="main-img size-full object-cover" />
            </div>
            <p className="coord mt-5 text-gold-ink">
              {lead.category} · {lead.readTime}
            </p>
            <h3 className="display d-md mt-2">
              <span className="stay-title">{lead.title}</span>
            </h3>
            <p className="lede mt-3 max-w-xl text-muted">{lead.description}</p>
            <button type="button" onClick={() => open(lead.id)} className="action mt-4 after:absolute after:inset-0 after:content-['']" aria-label={`Read: ${lead.title}`}>
              Read the story <span aria-hidden="true" className="arrow">→</span>
            </button>
          </article>

          <ul className="grid content-start gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-0">
            {rest.map((s, i) => (
              <li key={s.id} className="lg:border-t lg:border-stone lg:py-6 lg:first:border-t-0 lg:first:pt-0" data-reveal style={cssVars({ '--reveal-delay': i })}>
                <article className="stay-card group relative grid gap-4 lg:grid-cols-[8.5rem_1fr] lg:items-center">
                  <div className="stay-img media grade aspect-[3/2] lg:aspect-square">
                    <Picture image={images[s.cover]} alt="" sizes="(min-width: 1024px) 8.5rem, 50vw" className="main-img size-full object-cover" />
                  </div>
                  <div>
                    <p className="coord text-muted">
                      {s.category} · {s.readTime}
                    </p>
                    <h3 className="display mt-1 text-[1.3rem] leading-snug">
                      <span className="stay-title">{s.title}</span>
                    </h3>
                    <button type="button" onClick={() => open(s.id)} className="action mt-2 after:absolute after:inset-0 after:content-['']" aria-label={`Read: ${s.title}`}>
                      Read <span aria-hidden="true" className="arrow">→</span>
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <StoryDialog />
    </section>
  )
}
