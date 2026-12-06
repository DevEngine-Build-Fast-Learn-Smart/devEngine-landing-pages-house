import { useState } from 'react'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowRight, CloseIcon, PlusIcon } from '../components/ui/Icons.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { articles, faqs } from '../data/journal.ts'
import { go } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

export function Journal() {
  const { dispatch } = useStore()
  const [lead, ...rest] = articles
  return (
    <section id="journal" aria-labelledby="journal-title" className="section bg-soft">
      <div className="wrap">
        <Heading
          id="journal-title"
          eyebrow="Journal"
          title={
            <>
              Notes from <em>the kitchen.</em>
            </>
          }
          intro="Short reflections on ingredients, technique and the craft of an evening."
        />
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <article className="group relative lg:col-span-6" data-reveal="">
            <div className="frame zoom aspect-[4/3] lg:aspect-[5/6]">
              <Picture image={lead.image} sizes="(min-width: 1024px) 44vw, 92vw" alt="" />
            </div>
            <p className="mt-6 flex items-center gap-3 text-[0.75rem] font-semibold tracking-[0.16em] text-copper-ink uppercase">
              {lead.category} <span className="mono font-normal tracking-normal text-muted normal-case">{lead.readingTime}</span>
            </p>
            <h3 className="display d-md mt-3">
              <button type="button" onClick={() => dispatch({ type: 'article', id: lead.id })} aria-haspopup="dialog" className="min-h-7 text-left after:absolute after:inset-0 after:content-[''] group-hover:text-burgundy">
                {lead.title}
              </button>
            </h3>
            <p className="muted mt-3 max-w-lg">{lead.excerpt}</p>
            <span aria-hidden="true" className="text-link mt-4">
              <span>Read the note</span> <ArrowRight />
            </span>
          </article>
          <ul className="grid content-start lg:col-span-6">
            {rest.map((a, i) => (
              <li key={a.id} className="group relative grid grid-cols-[minmax(0,1fr)_6.5rem] gap-5 border-t border-line py-6 last:border-b sm:grid-cols-[minmax(0,1fr)_9rem]" data-reveal="" style={cssVars({ '--reveal-delay': i })}>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-x-3 text-[0.6875rem] font-semibold tracking-[0.16em] text-copper-ink uppercase">
                    {a.category} <span className="mono font-normal tracking-normal text-muted normal-case">{a.readingTime}</span>
                  </p>
                  <h3 className="display mt-2 text-[1.5rem] leading-tight sm:text-[1.75rem]">
                    <button type="button" onClick={() => dispatch({ type: 'article', id: a.id })} aria-haspopup="dialog" className="min-h-7 text-left after:absolute after:inset-0 after:content-[''] group-hover:text-burgundy">
                      {a.title}
                    </button>
                  </h3>
                  <p className="muted mt-2 text-[0.9375rem]">{a.excerpt}</p>
                </div>
                <div className="frame zoom aspect-square self-start">
                  <Picture image={a.image} sizes="144px" alt="" />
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
  const [lastId, setLastId] = useState(state.articleId)
  if (state.articleId && state.articleId !== lastId) setLastId(state.articleId)
  const article = articles.find((a) => a.id === lastId)
  const close = () => dispatch({ type: 'article', id: null })
  return (
    <Modal open={Boolean(state.articleId)} onClose={close} labelledBy="article-title" className="is-scroll">
      {article && (
        <div className="dialog-center">
          <article className="dialog-card relative w-full max-w-3xl bg-soft">
            <button type="button" onClick={close} className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-soft/90 hover:text-burgundy" aria-label="Close article">
              <CloseIcon />
            </button>
            <div className="frame aspect-[16/9] rounded-none">
              <Picture image={article.image} sizes="(min-width: 768px) 48rem, 100vw" />
            </div>
            <div className="px-6 py-8 sm:px-12 sm:py-12">
              <p className="flex items-center gap-3 text-[0.75rem] font-semibold tracking-[0.16em] text-copper-ink uppercase">
                Journal · {article.category} <span className="mono font-normal tracking-normal text-muted normal-case">{article.readingTime}</span>
              </p>
              <h2 id="article-title" className="display d-lg mt-4">
                {article.title}
              </h2>
              <p className="lede mt-6 text-ink">{article.excerpt}</p>
              <div className="mt-6 space-y-5 text-[1.0625rem] leading-[1.75]">
                {article.body.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <div className="ornament mt-10">
                <span className="mono text-[0.6875rem] tracking-[0.3em] uppercase">SAVORÉ</span>
              </div>
              <div className="mt-8 flex justify-center">
                <button type="button" className="btn btn-line" onClick={close}>
                  Back to the journal
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </Modal>
  )
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section grain">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Heading
            id="faq-title"
            eyebrow="Questions"
            title={
              <>
                Before <em>you visit.</em>
              </>
            }
            intro="Honest answers about this concept, its menu and the reservation preview."
          />
        </div>
        <div className="lg:col-span-8 lg:col-start-5">
          {faqs.map((f, i) => (
            <details key={f.q} className="faq-item group border-t border-line last:border-b" data-reveal="" style={cssVars({ '--reveal-delay': i % 3 })}>
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5">
                <span className="display text-[1.3rem] leading-snug sm:text-[1.5rem]">{f.q}</span>
                <span className="plus grid size-10 shrink-0 place-items-center rounded-full border border-line text-burgundy group-hover:border-burgundy">
                  <PlusIcon size={16} />
                </span>
              </summary>
              <div className="faq-body muted max-w-2xl pr-14 pb-6">
                <p>{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="on-dark relative isolate overflow-hidden bg-wine">
      <div className="absolute inset-0 -z-10">
        <Picture image={images.finalCta} sizes="100vw" alt="" className="size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(40_19_24/0.72)_0%,rgb(40_19_24/0.9)_70%)]" />
      </div>
      <div className="wrap py-[calc(var(--section-space)*1.15)] text-center">
        <p className="eyebrow justify-center" data-reveal="">
          The Evening Awaits
        </p>
        <h2 id="final-title" className="display d-xl mx-auto mt-6 max-w-4xl" data-reveal="" style={cssVars({ '--reveal-delay': 1 })}>
          Let the evening become <em className="text-gold">a story.</em>
        </h2>
        <p className="lede mx-auto mt-7 max-w-2xl text-ivory/85" data-reveal="" style={cssVars({ '--reveal-delay': 2 })}>
          Discover a thoughtful expression of contemporary dining, where every detail contributes to the experience.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3" data-reveal="" style={cssVars({ '--reveal-delay': 3 })}>
          <a href="#menu" onClick={go('menu')} className="btn btn-ivory">
            Explore the Menu <ArrowRight className="arrow" />
          </a>
          <a href="#reservation" onClick={go('reservation')} className="btn btn-line-light">
            Plan a Dining Experience
          </a>
        </div>
      </div>
    </section>
  )
}
