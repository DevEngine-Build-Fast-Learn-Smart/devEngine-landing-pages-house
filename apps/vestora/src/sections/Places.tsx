import { useState } from 'react'
import { images, type ImageKey } from '../data/images.ts'
import { locations, type Location } from '../data/locations.ts'
import { formatShortPrice, properties, type ListingType } from '../data/properties.ts'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowRight } from '../components/ui/Icons.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

/* ==========================================================================
   Locations — editorial index + feature panel
   ========================================================================== */

const MODE_ORDER: ListingType[] = ['sale', 'development', 'rent']

function related(l: Location) {
  return properties.filter((p) => p.location === l.id).sort((a, b) => MODE_ORDER.indexOf(a.listingType) - MODE_ORDER.indexOf(b.listingType))
}

export function Locations() {
  const { dispatch } = useStore()
  const [active, setActive] = useState(locations[0].id)
  const loc = locations.find((l) => l.id === active) ?? locations[0]
  const rel = related(loc)
  const explore = () => {
    dispatch({ type: 'discover', preset: { mode: rel[0]?.listingType ?? 'sale', location: loc.id } })
    scrollToSection('results')
  }
  return (
    <section id="locations" aria-labelledby="locations-title" className="section">
      <div className="wrap">
        <Heading
          id="locations-title"
          eyebrow="Locations"
          title={
            <>
              Discover places with <em>their own character.</em>
            </>
          }
          intro="Eight cities, each with its own light, materials and way of living. Choose a place to see the residences we have imagined there."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="no-scrollbar -mx-(--gutter) overflow-x-auto px-(--gutter) lg:mx-0 lg:overflow-visible lg:px-0">
              <ul className="flex w-max gap-2 lg:grid lg:w-auto lg:gap-0" aria-label="Choose a location">
                {locations.map((l, i) => (
                  <li key={l.id} className="lg:border-b lg:border-line">
                    <button
                      type="button"
                      aria-pressed={l.id === active}
                      onClick={() => setActive(l.id)}
                      className="chip lg:flex lg:min-h-0 lg:w-full lg:items-baseline lg:justify-between lg:gap-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-3.5 lg:text-left lg:aria-pressed:bg-transparent lg:aria-pressed:text-ink"
                    >
                      <span className="hidden lg:block ref">{String(i + 1).padStart(2, '0')}</span>
                      <span className={`lg:font-display lg:flex-1 lg:text-[1.75rem] lg:leading-tight lg:font-normal ${l.id === active ? '' : 'lg:text-ink/65'}`}>
                        {l.id === active ? <em className="max-lg:not-italic">{l.name}</em> : l.name}
                      </span>
                      <span className="meta muted hidden lg:block">{l.country}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div key={loc.id} className="swap-in grid gap-6 md:grid-cols-5">
              <div className="frame corners aspect-[4/3] md:col-span-3 md:aspect-[4/5]">
                <Picture image={images[loc.image]} sizes="(min-width: 1024px) 36vw, (min-width: 768px) 58vw, 94vw" className="h-full w-full" />
              </div>
              <div className="flex flex-col md:col-span-2">
                <p className="meta muted">{loc.country}</p>
                <h3 className="display d-lg mt-2">{loc.name}</h3>
                <p className="italic-serif mt-3 text-[1.35rem] leading-snug text-slate">{loc.line}</p>
                <p className="muted mt-4">{loc.description}</p>
                <div className="mt-6">
                  <p className="label muted">Residences here</p>
                  <ul className="mt-2 grid">
                    {rel.map((p) => (
                      <li key={p.id} className="border-t border-line">
                        <button type="button" className="group flex w-full items-center justify-between gap-3 py-2.5 text-left" onClick={() => dispatch({ type: 'detail', id: p.id })}>
                          <span className="min-w-0">
                            <span className="block font-semibold group-hover:underline">{p.name}</span>
                            <span className="num muted block text-[0.8125rem]">
                              {p.type} · {formatShortPrice(p)}
                            </span>
                          </span>
                          <ArrowRight size={16} className="arrow shrink-0" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <button type="button" className="btn btn-ink mt-6 self-start md:mt-auto" onClick={explore}>
                  Explore {loc.name} <ArrowRight className="arrow" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   Approach — numbered service philosophy
   ========================================================================== */

const APPROACH = [
  { n: '01', title: 'Property Discovery', body: 'Help visitors explore residential concepts and available demonstration listings.' },
  { n: '02', title: 'Private Property Guidance', body: 'A concept service for discussing property preferences and viewing interests.' },
  { n: '03', title: 'Development Advisory', body: 'A conceptual presentation of residential development opportunities.' },
  { n: '04', title: 'Property Presentation', body: 'A service concept for preparing and presenting distinctive property projects.' },
]

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section border-t border-line bg-limestone">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Heading
            id="approach-title"
            eyebrow="Our approach"
            title={
              <>
                Real estate, approached <em>with perspective.</em>
              </>
            }
          />
          <div className="frame corners mt-10 aspect-[4/3]" data-reveal="mask">
            <Picture image={images.approach} sizes="(min-width: 1024px) 38vw, 94vw" className="h-full w-full" />
          </div>
          <p className="muted mt-4 text-[0.8125rem]">A fictional service philosophy. VESTORA presents concepts — it does not act as a licensed agency or adviser.</p>
        </div>
        <ol className="lg:col-span-7 lg:pt-24">
          {APPROACH.map((a, i) => (
            <li key={a.n} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-t border-line py-8 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-6" data-reveal="" style={cssVars({ '--reveal-delay': i })}>
              <span className="num display text-[2.75rem] leading-none text-bronze-ink sm:text-[4rem]" aria-hidden="true">
                {a.n}
              </span>
              <div>
                <h3 className="display d-sm">
                  <span className="sr-only">{a.n} — </span>
                  {a.title}
                </h3>
                <p className="muted mt-3 max-w-md">{a.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ==========================================================================
   Process — five-step development journey (dark band)
   ========================================================================== */

const PROCESS = [
  { title: 'Vision', body: 'Understanding the residential concept and intended experience.' },
  { title: 'Architecture', body: 'Developing the architectural and spatial direction.' },
  { title: 'Design', body: 'Refining materials, layouts, interiors, and amenities.' },
  { title: 'Development', body: 'Presenting the concept of construction and project coordination.' },
  { title: 'Completion', body: 'Preparing the residence for its intended use.' },
]

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section on-dark bg-ink">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Heading
            id="process-title"
            eyebrow="Development process"
            title={
              <>
                From vision <em>to living spaces.</em>
              </>
            }
            className="lg:col-span-8"
          />
          <p className="muted lg:col-span-4" data-reveal="">
            A conceptual design journey — how an imagined residence moves from first idea to a home ready to be lived in. No completed construction or approvals are claimed.
          </p>
        </div>
        <ol className="relative mt-14 grid gap-0 lg:mt-20 lg:grid-cols-5 lg:gap-6">
          <span aria-hidden="true" className="absolute top-[0.6rem] right-0 left-0 hidden h-px bg-line-dark lg:block" />
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[0.6rem] w-px bg-line-dark lg:hidden" />
          {PROCESS.map((s, i) => (
            <li key={s.title} className="relative pb-10 pl-10 lg:pt-12 lg:pb-0 lg:pl-0" data-reveal="" style={cssVars({ '--reveal-delay': i })}>
              <span aria-hidden="true" className="absolute top-0 left-0 grid size-5 place-items-center rounded-full border border-taupe bg-ink">
                <span className="size-1.5 rounded-full bg-sage" />
              </span>
              <p className="num ref">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="display d-md mt-2">{s.title}</h3>
              <p className="muted mt-3 max-w-xs">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ==========================================================================
   Architecture storytelling — eight ideas, four editorial images
   ========================================================================== */

const IDEAS: { title: string; body: string; image: ImageKey }[] = [
  { title: 'Light', body: 'Daylight is treated as a material — admitted, softened and directed so rooms change gently through the day.', image: 'archLight' },
  { title: 'Proportion', body: 'Ceiling heights, openings and room widths are tuned together, because calm comes from relationships rather than size.', image: 'archProportion' },
  { title: 'Materials', body: 'Stone, timber, lime and brick are chosen for how they age, how they feel underfoot and how they hold light.', image: 'archMaterials' },
  { title: 'Space planning', body: 'Plans follow the shape of a day: where mornings begin, where people gather, where quiet is needed.', image: 'archProportion' },
  { title: 'Interior character', body: 'Interiors are composed to feel personal and settled, leaving room for the lives that will fill them.', image: 'archLight' },
  { title: 'Indoor & outdoor', body: 'Terraces, courtyards and gardens are designed as rooms, so the threshold between inside and out almost disappears.', image: 'archLandscape' },
  { title: 'Residential experience', body: 'Arrival, privacy and everyday comfort are considered as carefully as the architecture that frames them.', image: 'archMaterials' },
  { title: 'Landscape integration', body: 'Planting, shade and topography shape each residence, connecting it to its climate and its place.', image: 'archLandscape' },
]
const ARCH_IMAGES: ImageKey[] = ['archLight', 'archProportion', 'archMaterials', 'archLandscape']

export function Architecture() {
  const [active, setActive] = useState(0)
  const current = IDEAS[active]
  return (
    <section id="architecture" aria-labelledby="architecture-title" className="section">
      <div className="wrap">
        <div className="max-w-5xl">
          <p className="eyebrow" data-reveal="">
            Architecture &amp; design
          </p>
          <h2 id="architecture-title" className="display d-xl mt-4" data-reveal="" style={cssVars({ '--reveal-delay': 1 })}>
            Good spaces begin <em>with good thinking.</em>
          </h2>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <figure className="frame corners relative aspect-[4/3] lg:aspect-[4/5]" data-reveal="mask">
                {ARCH_IMAGES.map((k) => (
                  <div key={k} className={`absolute inset-0 transition-opacity duration-1000 ${current.image === k ? 'opacity-100' : 'opacity-0'}`} aria-hidden={current.image !== k}>
                    <Picture image={images[k]} sizes="(min-width: 1024px) 44vw, 94vw" className="h-full w-full" />
                  </div>
                ))}
                <figcaption className="absolute bottom-0 left-0 z-[3] m-3 bg-ivory/92 px-3 py-2 text-[0.6875rem] font-semibold tracking-[0.12em] uppercase backdrop-blur" aria-live="polite">
                  {String(active + 1).padStart(2, '0')} · {current.title}
                </figcaption>
              </figure>
            </div>
          </div>
          <ol className="grid sm:grid-cols-2 sm:gap-x-8 lg:col-span-6 lg:grid-cols-1">
            {IDEAS.map((idea, i) => (
              <li key={idea.title} className="border-t border-line" data-reveal="" style={cssVars({ '--reveal-delay': i % 3 })}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className="group grid w-full grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-5 text-left"
                >
                  <span className="num ref pt-2">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className={`display d-sm block transition-colors ${i === active ? 'text-ink' : 'text-ink/70 group-hover:text-ink'}`}>
                      {i === active ? <em>{idea.title}</em> : idea.title}
                    </span>
                    <span className="muted mt-2 block text-[0.9375rem]">{idea.body}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
