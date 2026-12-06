import { useState } from 'react'
import { articles } from '../data/journal.ts'
import { images } from '../data/images.ts'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowRight, CloseIcon, PlusIcon } from '../components/ui/Icons.tsx'
import { InquiryForm, type FieldDef } from '../components/ui/InquiryForm.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { go } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

/* ==========================================================================
   Sell / present your property
   ========================================================================== */

const SELLER_FIELDS: FieldDef[] = [
  {
    name: 'type',
    label: 'Property type',
    type: 'select',
    required: true,
    options: [
      { value: 'villa', label: 'Villa' },
      { value: 'apartment', label: 'Apartment' },
      { value: 'penthouse', label: 'Penthouse' },
      { value: 'townhouse', label: 'Townhouse' },
      { value: 'residence', label: 'Residence' },
      { value: 'development', label: 'Development project' },
    ],
  },
  { name: 'region', label: 'City or region', type: 'text', required: true, placeholder: 'e.g. Lisbon', hint: 'A city or region is enough — please don’t share an address.' },
  {
    name: 'intention',
    label: 'Intention',
    type: 'radio',
    required: true,
    options: [
      { value: 'sale', label: 'Present for sale' },
      { value: 'rent', label: 'Present for rent' },
      { value: 'exploring', label: 'Just exploring' },
    ],
  },
  { name: 'area', label: 'Estimated area (m²)', type: 'number', required: true, min: 20, max: 10000, placeholder: 'e.g. 180' },
  { name: 'description', label: 'About the property', type: 'textarea', required: true, minLength: 20, placeholder: 'Architecture, setting, what makes it distinctive…' },
  { name: 'name', label: 'Full name', type: 'text', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', placeholder: 'name@example.com' },
]

export function Sell() {
  return (
    <section id="sell" aria-labelledby="sell-title" className="section border-t border-line bg-limestone">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Heading
            id="sell-title"
            eyebrow="Sell with us"
            title={
              <>
                Every remarkable property deserves <em>the right presentation.</em>
              </>
            }
            intro="A conceptual seller and developer inquiry. Share a few details about a home or project you would like presented with the same care as the collection."
          />
          <div className="frame corners mt-10 aspect-[5/3]" data-reveal="mask">
            <Picture image={images.seller} sizes="(min-width: 1024px) 38vw, 94vw" className="h-full w-full" />
          </div>
          <ul className="mt-8 grid gap-3 text-[0.9375rem]">
            {['Architectural photography direction', 'Considered written presentation', 'Illustrative plans and specifications'].map((t, i) => (
              <li key={t} className="flex items-baseline gap-4 border-t border-line pt-3" data-reveal="" style={cssVars({ '--reveal-delay': i })}>
                <span className="ref">{String(i + 1).padStart(2, '0')}</span> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <div className="border border-line bg-ivory p-5 sm:p-8" data-reveal="">
            <p className="demo-note">Seller inquiry · demonstration</p>
            <h3 className="display d-md mt-2">Tell us about your property</h3>
            <p className="muted mt-2 mb-7 text-[0.9375rem]">No valuation, agent assignment or listing is created — this form only prepares a preview.</p>
            <InquiryForm
              id="seller"
              fields={SELLER_FIELDS}
              submitLabel="Preview seller inquiry"
              afterNote="No valuation has been made, no agent has been assigned and no listing has been created."
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   Journal
   ========================================================================== */

export function Journal() {
  const { dispatch } = useStore()
  return (
    <section id="journal" aria-labelledby="journal-title" className="section">
      <div className="wrap">
        <Heading
          id="journal-title"
          eyebrow="Journal"
          title={
            <>
              Perspective on places, spaces, <em>and living.</em>
            </>
          }
        />
        <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-8">
          {articles.map((a, i) => (
            <li key={a.id} className={i === 0 ? 'md:col-span-2 lg:row-span-2' : ''}>
              <article aria-labelledby={`art-${a.id}`} className="group flex h-full flex-col">
                <div className={`frame zoom cursor-pointer ${i === 0 ? 'aspect-[4/3] lg:aspect-auto lg:flex-1' : 'aspect-[3/2]'}`} data-reveal="mask" style={cssVars({ '--reveal-delay': i % 3 })} onClick={() => dispatch({ type: 'article', id: a.id })}>
                  <Picture image={images[a.image]} sizes={i === 0 ? '(min-width: 1024px) 62vw, (min-width: 768px) 94vw, 94vw' : '(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 94vw'} className="h-full w-full" />
                </div>
                <div className="pt-5" data-reveal="" style={cssVars({ '--reveal-delay': (i % 3) + 1 })}>
                  <p className="meta muted">
                    <span className="bronze">{a.category}</span> · <span className="num">{a.minutes} min read</span>
                  </p>
                  <h3 id={`art-${a.id}`} className={`display mt-2 ${i === 0 ? 'd-md' : 'd-sm'}`}>
                    {a.title}
                  </h3>
                  <p className="muted mt-2 max-w-xl">{a.excerpt}</p>
                  <button type="button" className="text-link mt-2" onClick={() => dispatch({ type: 'article', id: a.id })} aria-describedby={`art-${a.id}`}>
                    <span>Read article</span>
                    <ArrowRight size={15} className="arrow" />
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ArticleDialog() {
  const { state, dispatch } = useStore()
  const [last, setLast] = useState(state.articleId)
  if (state.articleId && state.articleId !== last) setLast(state.articleId)
  const a = articles.find((x) => x.id === (state.articleId ?? last))
  const close = () => dispatch({ type: 'article', id: null })
  return (
    <Modal open={state.articleId !== null} onClose={close} labelledBy="article-title" className="is-scroll">
      <div className="dialog-center">
        {a && (
          <article className="dialog-card w-full max-w-3xl border border-line bg-ivory">
            <div className="relative">
              <div className="frame aspect-[16/9]">
                <Picture image={images[a.image]} sizes="(min-width: 48rem) 48rem, 100vw" className="h-full w-full" />
              </div>
              <button type="button" onClick={close} className="icon-btn absolute top-3 right-3" aria-label="Close article">
                <CloseIcon size={18} />
              </button>
            </div>
            <div className="px-5 py-7 sm:px-10 sm:py-10">
              <p className="meta muted">
                <span className="bronze">{a.category}</span> · <span className="num">{a.minutes} min read</span> · VESTORA Journal
              </p>
              <h2 id="article-title" className="display d-lg mt-3">
                {a.title}
              </h2>
              <p className="italic-serif mt-4 text-[1.35rem] leading-snug text-slate">{a.excerpt}</p>
              <div className="mt-6 grid gap-4 leading-relaxed">
                {a.body.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
              <p className="muted mt-8 border-t border-line pt-4 text-[0.8125rem]">Editorial perspective for a fictional brand — not financial, investment or legal advice.</p>
            </div>
          </article>
        )}
      </div>
    </Modal>
  )
}

/* ==========================================================================
   FAQ
   ========================================================================== */

const FAQS = [
  { q: 'What is VESTORA?', a: 'VESTORA is a fictional property and development brand created as a design concept. It presents imagined residences, developments and services to demonstrate a considered real-estate experience.' },
  { q: 'Are the displayed properties real?', a: 'No. Every residence, development, price, specification and floor plan is a concept created for this demonstration. Photographs are licensed stock imagery used to illustrate the concepts.' },
  { q: 'Can I explore properties by location?', a: 'Yes. Use the location filter in the search, choose a city in the Locations section, or select a marker on the illustrative map to see the residences imagined there.' },
  { q: 'Can I compare residences?', a: 'Yes. Add up to three residences to the comparison from any card or detail panel. Sale prices, monthly rents and development starting prices are labelled separately and never treated as equivalent.' },
  { q: 'How do property viewing inquiries work?', a: 'You can choose a residence, a preferred date and a time window. Submitting prepares a preview only — no appointment is booked and no inquiry is sent.' },
  { q: 'Are the property prices actual offers?', a: 'No. Prices are sample asking prices, sample monthly rents or sample starting prices in a single demonstration currency (USD). They are not offers, valuations or indications of value.' },
  { q: 'What is a new development?', a: 'In this concept, a new development is an imagined residential project shown through its architectural idea, unit configurations and an illustrative stage. No construction, approval or completion is claimed.' },
  { q: 'Can I submit my property?', a: 'The seller inquiry lets you describe a property and preview the result. Nothing is sent, no valuation is made and no listing is created.' },
  { q: 'Are the floor plans actual construction plans?', a: 'No. Floor plans are original illustrative drawings — conceptual, not to scale and not suitable for construction. Areas are approximate.' },
  { q: 'Is live property availability connected?', a: 'No. There is no live listing feed, map service or availability data. Saved residences are kept only on your device as a list of residence IDs.' },
]

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section border-t border-line">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Heading id="faq-title" eyebrow="Questions" title="Good to know." />
        </div>
        <div className="lg:col-span-8">
          {FAQS.map((f, i) => (
            <details key={f.q} className="faq-item group border-b border-line first:border-t" data-reveal="" style={cssVars({ '--reveal-delay': i % 4 })}>
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4">
                <h3 className="display text-[clamp(1.25rem,1.1rem+0.6vw,1.65rem)] leading-snug">{f.q}</h3>
                <span className="plus grid size-10 shrink-0 place-items-center rounded-full border border-field">
                  <PlusIcon size={16} />
                </span>
              </summary>
              <div className="faq-body muted max-w-2xl pb-6">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   Final CTA
   ========================================================================== */

export function FinalCta() {
  const { dispatch } = useStore()
  return (
    <section aria-labelledby="final-title" className="on-dark relative isolate overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10">
        <Picture image={images.finalCta} sizes="100vw" className="h-full w-full object-cover" alt="" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(26_29_26/0.88)_0%,rgb(26_29_26/0.65)_55%,rgb(26_29_26/0.35)_100%)]" />
      </div>
      <div className="wrap py-[clamp(6rem,4rem+10vw,12rem)]">
        <p className="eyebrow" data-reveal="">
          Begin here
        </p>
        <h2 id="final-title" className="display d-xl mt-5 max-w-4xl" data-reveal="" style={cssVars({ '--reveal-delay': 1 })}>
          Find a place that <em>moves you forward.</em>
        </h2>
        <p className="lede mt-6 max-w-xl text-ivory/90" data-reveal="" style={cssVars({ '--reveal-delay': 2 })}>
          Discover a more thoughtful way to explore architecture, residences, and the spaces we call home.
        </p>
        <div className="mt-9 flex flex-wrap gap-3" data-reveal="" style={cssVars({ '--reveal-delay': 3 })}>
          <a href="#search" onClick={go('search')} className="btn btn-ivory">
            Explore Properties <ArrowRight className="arrow" />
          </a>
          <button type="button" className="btn btn-line-light" onClick={() => dispatch({ type: 'inquiry', inquiry: { kind: 'property', propertyId: null } })}>
            Request a Private Consultation
          </button>
        </div>
      </div>
    </section>
  )
}
