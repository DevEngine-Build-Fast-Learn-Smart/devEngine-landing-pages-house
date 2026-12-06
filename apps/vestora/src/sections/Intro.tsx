import { useState, type FormEvent } from 'react'
import { categories } from '../data/categories.ts'
import { developments, stages } from '../data/developments.ts'
import { images } from '../data/images.ts'
import { locationById, locations } from '../data/locations.ts'
import { formatRange, propertyById, type Property } from '../data/properties.ts'
import { site } from '../data/site.ts'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowRight, PinIcon, SearchIcon } from '../components/ui/Icons.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { Price, ShortlistToggles, Specs, StatusTag } from '../components/ui/PropertyBits.tsx'
import { formatBudget, modes, priceSteps, type Filters, type Mode } from '../lib/search.ts'
import { go, scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { placeOf } from '../lib/format.ts'
import { useStore } from '../state/store.tsx'

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

/* ==========================================================================
   Hero
   ========================================================================== */

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative pt-[calc(var(--header-h)+var(--announce-h)+1.5rem)] lg:pt-[calc(var(--header-h)+var(--announce-h)+2.5rem)]">
      <div className="wrap">
        <div className="enter flex items-center justify-between gap-6 border-b border-line pb-3" style={cssVars({ '--i': 0 })}>
          <p className="meta muted">
            <span className="text-ink">Collection 2026</span> · Concept residences &amp; developments
          </p>
          <p className="meta muted hidden md:block">Lisbon — Copenhagen — Dubai — Singapore</p>
        </div>

        <h1 id="hero-title" className="display d-hero mt-6 sm:mt-8">
          <span className="hero-line" style={cssVars({ '--i': 0 })}>
            Spaces That
          </span>
          <span className="hero-line" style={cssVars({ '--i': 1 })}>
            Shape <em>Tomorrow.</em>
          </span>
        </h1>

        <div className="mt-7 grid gap-6 md:grid-cols-12 md:items-end lg:mt-9">
          <p className="enter lede muted max-w-xl md:col-span-7 lg:col-span-6" style={cssVars({ '--i': 1 })}>
            Discover exceptional residences, considered architecture, and thoughtfully curated property developments.
          </p>
          <div className="enter flex flex-wrap gap-3 md:col-span-5 md:justify-end lg:col-span-6" style={cssVars({ '--i': 2 })}>
            <a href="#residences" onClick={go('residences')} className="btn btn-ink">
              Explore Residences <ArrowRight className="arrow" />
            </a>
            <a href="#developments" onClick={go('developments')} className="btn btn-line">
              Discover Developments
            </a>
          </div>
        </div>

        <div className="relative mt-9 lg:mt-12">
          <figure className="hero-image frame corners aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]">
            <Picture image={images.hero} mobile={images.heroMobile} sizes="(min-width: 92rem) 88rem, 94vw" mobileSizes="92vw" mobileQuery="(max-width: 639px)" priority className="h-full w-full" />
            <figcaption className="absolute bottom-0 left-0 z-[1] m-3 bg-ivory/92 lg:top-0 lg:right-0 lg:bottom-auto lg:left-auto px-3 py-2 text-[0.6875rem] font-semibold tracking-[0.12em] text-ink uppercase backdrop-blur sm:m-4">
              {site.statement}
            </figcaption>
          </figure>
          <HeroSearch />
        </div>

        <div className="hidden items-center gap-4 pt-10 pb-4 lg:flex">
          <span className="scroll-cue" aria-hidden="true" />
          <a href="#residences" onClick={go('residences')} className="meta muted hover:text-ink">
            Scroll to the collection
          </a>
        </div>
      </div>
    </section>
  )
}

function HeroSearch() {
  const { dispatch } = useStore()
  const [mode, setMode] = useState<Mode>('sale')
  const [location, setLocation] = useState<Filters['location']>('all')
  const [category, setCategory] = useState<Filters['category']>('all')
  const [maxPrice, setMaxPrice] = useState<number | null>(null)
  const [beds, setBeds] = useState(0)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    dispatch({ type: 'discover', preset: { mode, location, category: mode === 'development' ? 'all' : category, maxPrice, beds } })
    scrollToSection('results')
  }

  return (
    <form
      onSubmit={submit}
      role="search"
      aria-label="Find properties"
      className="enter relative z-[2] -mt-px border border-line bg-paper p-4 shadow-[0_30px_60px_-40px_rgb(34_37_34/0.45)] sm:p-5 lg:mx-8 lg:-mt-16 xl:mx-14"
      style={cssVars({ '--i': 3 })}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="segmented" role="group" aria-label="Listing type">
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => {
                setMode(m.id)
                setMaxPrice(null)
              }}
            >
              {m.label}
            </button>
          ))}
        </div>
        <p className="demo-note hidden sm:inline-flex">Illustrative collection</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-[1.3fr_1.1fr_1fr_0.8fr_auto] lg:items-end">
        <div className="col-span-2 lg:col-span-1">
          <label htmlFor="hs-location" className="field-label">
            Location
          </label>
          <select id="hs-location" className="field" value={location} onChange={(e) => setLocation(e.target.value as Filters['location'])}>
            <option value="all">All locations</option>
            {locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}, {l.country}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hs-type" className="field-label">
            Property type
          </label>
          <select
            id="hs-type"
            className="field"
            value={mode === 'development' ? 'all' : category}
            disabled={mode === 'development'}
            onChange={(e) => setCategory(e.target.value as Filters['category'])}
          >
            <option value="all">{mode === 'development' ? 'New developments' : 'All types'}</option>
            {categories
              .filter((c) => c.id !== 'development')
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
          </select>
        </div>
        <div>
          <label htmlFor="hs-price" className="field-label">
            {mode === 'rent' ? 'Monthly budget' : 'Budget'}
          </label>
          <select id="hs-price" className="field" value={maxPrice ?? ''} onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : null)}>
            <option value="">Any budget</option>
            {priceSteps[mode].map((v) => (
              <option key={v} value={v}>
                Up to {formatBudget(v, mode)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hs-beds" className="field-label">
            Bedrooms
          </label>
          <select id="hs-beds" className="field" value={beds} onChange={(e) => setBeds(Number(e.target.value))}>
            <option value={0}>Any</option>
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n}+
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn btn-ink max-lg:mt-auto">
          <SearchIcon size={17} /> Find Properties
        </button>
      </div>
    </form>
  )
}

/* ==========================================================================
   Curated residences — varied card compositions
   ========================================================================== */

type Variant = 'feature' | 'tall' | 'standard' | 'wide'

function ResidenceCard({ p, variant, index }: { p: Property; variant: Variant; index: number }) {
  const { dispatch } = useStore()
  const open = () => dispatch({ type: 'detail', id: p.id })
  const img = images[p.image]
  const ratio = { feature: 'aspect-[4/3] lg:aspect-[16/11]', tall: 'aspect-[4/3] lg:aspect-[4/5]', standard: 'aspect-[4/3]', wide: 'aspect-[4/3] md:aspect-auto md:h-full' }[variant]
  const sizes = { feature: '(min-width: 1024px) 56vw, 94vw', tall: '(min-width: 1024px) 38vw, 94vw', standard: '(min-width: 768px) 31vw, 94vw', wide: '(min-width: 768px) 55vw, 94vw' }[variant]
  const wide = variant === 'wide'
  return (
    <article aria-labelledby={`res-${p.id}`} className={`group ${wide ? 'grid gap-6 border-y border-line py-6 md:grid-cols-12 md:gap-10 md:py-8' : ''}`}>
      <div className={`relative ${wide ? 'md:col-span-7' : ''}`}>
        <div className={`frame zoom corners cursor-pointer ${ratio}`} data-reveal="mask" style={cssVars({ '--reveal-delay': index % 3 })} onClick={open}>
          <Picture image={img} sizes={sizes} className="h-full w-full" />
        </div>
        <div className="absolute top-3 left-3 z-[3] sm:top-4 sm:left-4">
          <StatusTag p={p} />
        </div>
        <ShortlistToggles p={p} className="absolute top-3 right-3 z-[3] sm:top-4 sm:right-4" />
      </div>
      <div className={wide ? 'flex flex-col justify-center md:col-span-5' : 'pt-5'} data-reveal="" style={cssVars({ '--reveal-delay': (index % 3) + 1 })}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="ref">
            {p.ref} · {p.type}
          </p>
          <p className="meta muted inline-flex items-center gap-1">
            <PinIcon size={13} /> {placeOf(p)}
          </p>
        </div>
        <h3 id={`res-${p.id}`} className={`display mt-2 ${variant === 'feature' || wide ? 'd-md' : 'd-sm'}`}>
          {p.name}
        </h3>
        {(variant === 'feature' || wide) && <p className="muted mt-3 max-w-lg">{p.summary}</p>}
        <div className="rule mt-4" />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <Specs p={p} />
          <Price p={p} className="text-[1.0625rem] font-semibold" />
        </div>
        <button type="button" onClick={open} className="text-link mt-3 self-start" aria-describedby={`res-${p.id}`}>
          <span>Explore Property</span>
          <ArrowRight size={16} className="arrow" />
        </button>
      </div>
    </article>
  )
}

const CURATED: { id: string; variant: Variant; span: string }[] = [
  { id: 'solis', variant: 'feature', span: 'md:col-span-12 lg:col-span-7' },
  { id: 'meridian', variant: 'tall', span: 'md:col-span-6 lg:col-span-5' },
  { id: 'alder', variant: 'standard', span: 'md:col-span-6 lg:col-span-4' },
  { id: 'verda', variant: 'standard', span: 'md:col-span-6 lg:col-span-4' },
  { id: 'rowan', variant: 'standard', span: 'md:col-span-6 lg:col-span-4' },
  { id: 'kora', variant: 'wide', span: 'md:col-span-12' },
]

export function CuratedResidences() {
  const { dispatch } = useStore()
  return (
    <section id="residences" aria-labelledby="residences-title" className="section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading id="residences-title" eyebrow="Curated residences" title="Exceptional homes, thoughtfully selected." />
          <button
            type="button"
            className="text-link"
            onClick={() => {
              dispatch({ type: 'discover', preset: { mode: 'sale' } })
              scrollToSection('results')
            }}
          >
            <span>View the full collection</span>
            <ArrowRight size={16} className="arrow" />
          </button>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-12 lg:mt-16 lg:gap-x-8 lg:gap-y-16">
          {CURATED.map((c, i) => (
            <div key={c.id} className={c.span}>
              <ResidenceCard p={propertyById[c.id]} variant={c.variant} index={i} />
            </div>
          ))}
        </div>
        <p className="muted mt-10 text-[0.8125rem]">
          All residences are concept properties with illustrative listings and sample asking prices in USD — not offers or availability.
        </p>
      </div>
    </section>
  )
}

/* ==========================================================================
   New developments — forest slate band
   ========================================================================== */

export function NewDevelopments() {
  const { dispatch } = useStore()
  return (
    <section id="developments" aria-labelledby="developments-title" className="section on-dark bg-slate">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Heading
            id="developments-title"
            eyebrow="New developments"
            title={
              <>
                Tomorrow’s residences, <em>taking shape</em> today.
              </>
            }
            className="lg:col-span-8"
          />
          <p className="muted lg:col-span-4" data-reveal="">
            Concept developments presented through architecture, unit configurations and illustrative plans. Stages describe
            design intent only — no construction, approval or completion is claimed.
          </p>
        </div>

        <div className="mt-14 grid gap-16 lg:mt-20 lg:gap-24">
          {developments.map((d, i) => {
            const p = propertyById[d.propertyId]
            const loc = locationById[d.location]
            const current = stages.indexOf(d.stage)
            return (
              <article key={d.id} aria-labelledby={`dev-${d.id}`} className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
                  <div className="grid grid-cols-6 gap-3">
                    <div className="frame corners col-span-6 aspect-[16/10] sm:col-span-4 sm:aspect-auto sm:h-full" data-reveal="mask">
                      <Picture image={images[d.gallery[0]]} sizes="(min-width: 1024px) 38vw, (min-width: 640px) 62vw, 94vw" className="h-full w-full" />
                    </div>
                    <div className="col-span-6 grid grid-cols-2 gap-3 sm:col-span-2 sm:grid-cols-1">
                      {d.gallery.slice(1, 3).map((k, j) => (
                        <div key={k} className="frame aspect-[4/5]" data-reveal="mask" style={cssVars({ '--reveal-delay': j + 1 })}>
                          <Picture image={images[k]} sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 46vw" className="h-full w-full" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className={`flex flex-col lg:col-span-5 ${i % 2 ? 'lg:order-1' : ''}`} data-reveal="">
                  <p className="ref">
                    {p.ref} · Concept Development
                  </p>
                  <h3 id={`dev-${d.id}`} className="display d-lg mt-3">
                    {d.name}
                  </h3>
                  <p className="meta muted mt-3 inline-flex items-center gap-1.5">
                    <PinIcon size={14} /> {loc.name}, {loc.country}
                  </p>
                  <p className="mt-5 max-w-lg">{d.concept}</p>

                  <div className="mt-7">
                    <p className="label muted">Illustrative stage</p>
                    <ol className="mt-3 grid grid-cols-4 gap-1.5" aria-label={`Stage: ${d.stage}`}>
                      {stages.map((s, si) => (
                        <li key={s} aria-current={si === current ? 'step' : undefined}>
                          <span className="block h-0.5 overflow-hidden bg-ivory/20">
                            {si <= current && <span className="stage-fill block h-full bg-sage" style={{ animationDelay: `${si * 0.25}s` }} />}
                          </span>
                          <span className={`mt-2 block text-[0.6875rem] leading-tight ${si === current ? 'font-bold text-ivory' : 'muted'}`}>{s}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <table className="num mt-8 w-full text-left text-[0.875rem]">
                    <caption className="label muted mb-2 text-left">Unit configurations</caption>
                    <thead className="sr-only">
                      <tr>
                        <th scope="col">Configuration</th>
                        <th scope="col">Area</th>
                        <th scope="col">Sample starting price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {d.units.map((u) => (
                        <tr key={u.id} className="border-t border-line-dark">
                          <th scope="row" className="py-3 pr-3 font-semibold">
                            {u.label}
                          </th>
                          <td className="muted py-3 pr-3 whitespace-nowrap">≈ {u.area} m²</td>
                          <td className="py-3 text-right whitespace-nowrap">from {usd.format(u.from)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line-dark pt-6">
                    <p>
                      <span className="label muted block">Sample starting price</span>
                      <span className="num d-sm display">{usd.format(d.startingPrice)}</span>
                    </p>
                    <p className="muted text-[0.8125rem]">
                      {formatRange(p.beds)} bedrooms · ≈ {formatRange(p.area, ' m²')}
                    </p>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <button type="button" className="btn btn-ivory" onClick={() => dispatch({ type: 'detail', id: p.id })}>
                      Explore Development <ArrowRight className="arrow" />
                    </button>
                    <button
                      type="button"
                      className="btn btn-line-light"
                      onClick={() => dispatch({ type: 'inquiry', inquiry: { kind: 'development', propertyId: p.id } })}
                    >
                      Development inquiry
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
