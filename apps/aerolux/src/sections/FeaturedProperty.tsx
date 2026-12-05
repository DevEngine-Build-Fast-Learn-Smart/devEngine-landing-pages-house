import { useRef } from 'react'
import { Contours } from '../components/ui/Brand.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { experienceLabels, propertyById } from '../data/properties.ts'
import { useParallax } from '../hooks/useParallax.ts'
import { requestStay } from '../lib/actions.ts'
import { formatPrice } from '../lib/catalog.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

const p = propertyById('azure-cay')!

/** Azure Cay, told like a resort brochure: cinematic band, facts, design notes and a varied gallery. */
export function FeaturedProperty() {
  const { dispatch } = useStore()
  const bandRef = useRef<HTMLDivElement>(null)
  useParallax(bandRef, 0.08)

  return (
    <section id="featured" aria-labelledby="featured-title" className="on-dark relative overflow-hidden bg-ocean text-ivory">
      {/* Cinematic band */}
      <div className="relative h-[62svh] min-h-[22rem] overflow-hidden sm:h-[78svh]">
        <div ref={bandRef} className="absolute -inset-y-[8%] inset-x-0">
          <Picture image={images.azure1} sizes="100vw" className="size-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ocean)_2%,rgba(20,46,53,0.35)_40%,rgba(20,46,53,0.1))]" />
        <div className="wrap absolute inset-x-0 bottom-0 pb-10">
          <p className="marker eyebrow text-gold-soft" data-reveal>
            <span>04</span>
            <span>Featured stay</span>
          </p>
          <h2 id="featured-title" className="display d-xl mt-5 max-w-[16ch]" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Azure Cay <span className="italic-accent">Private Island</span>
          </h2>
          <p className="coord mt-4 text-pearl" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            The Maldives · 4.17° N 73.51° E · {p.status}
          </p>
        </div>
      </div>

      <Contours className="pointer-events-none absolute top-[40%] -left-60 size-[48rem] text-gold-soft/20" seed={4} />

      <div className="wrap relative pt-14 pb-[var(--section-space)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="display d-md max-w-[28ch] text-pearl" data-reveal>
              A private island retreat surrounded by turquoise water and expansive ocean views.
            </p>
            <p className="lede mt-6 max-w-2xl text-mist" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              {p.description[0]}
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div data-reveal>
                <h3 className="eyebrow text-gold-soft">Architectural direction</h3>
                <p className="mt-3 text-pearl">{p.architecture}</p>
              </div>
              <div data-reveal style={cssVars({ '--reveal-delay': 1 })}>
                <h3 className="eyebrow text-gold-soft">Design &amp; atmosphere</h3>
                <p className="mt-3 text-pearl">{p.description[1]}</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 lg:pl-8">
            <dl className="border-t border-ivory/20" data-reveal>
              {[
                ['Destination', 'The Maldives, Indian Ocean'],
                ['Accommodation', p.accommodation],
                ['Guests', `Up to ${p.maxGuests} per villa`],
                ['Signature experiences', p.experiences.map((x) => experienceLabels[x]).join(' · ')],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-ivory/20 py-3.5">
                  <dt className="meta text-mist">{k}</dt>
                  <dd className="text-pearl">{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Amenities">
              {p.amenities.map((a) => (
                <li key={a} className="rounded-full border border-ivory/25 px-3 py-1.5 text-[0.8125rem] text-pearl">
                  {a}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-4">
              <p>
                <span className="meta block text-mist">From</span>
                <span className="price text-[2rem] leading-none">{formatPrice(p.priceFrom)}</span>
                <span className="meta text-mist"> / night · illustrative</span>
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="btn btn-ivory" onClick={() => dispatch({ type: 'open-property', id: p.id })}>
                Explore property <span aria-hidden="true" className="arrow">→</span>
              </button>
              <button type="button" className="btn btn-line-light" onClick={() => requestStay(dispatch, { propertyId: p.id, destinationId: p.destinationId })}>
                Request this stay
              </button>
            </div>
          </aside>
        </div>

        {/* Gallery in varied proportions */}
        <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
          <figure className="col-span-2 lg:col-span-7">
            <div className="media grade aspect-[16/10]" data-reveal="image" style={cssVars({ '--veil': 'var(--color-ocean)' })}>
              <Picture image={images.azure2} sizes="(min-width: 1024px) 55vw, 100vw" />
            </div>
            <figcaption className="coord mt-2 text-mist">{p.images[1].caption}</figcaption>
          </figure>
          <figure className="lg:col-span-5 lg:row-span-2">
            <div className="media grade aspect-[3/4] lg:aspect-auto lg:h-full" data-reveal="image" style={cssVars({ '--veil': 'var(--color-ocean)', '--reveal-delay': 1 })}>
              <Picture image={images.azure3} sizes="(min-width: 1024px) 38vw, 50vw" />
            </div>
          </figure>
          <figure className="lg:col-span-7">
            <div className="media grade aspect-[3/4] sm:aspect-[21/9]" data-reveal="image" style={cssVars({ '--veil': 'var(--color-ocean)', '--reveal-delay': 2 })}>
              <Picture image={images.destMaldives} alt="" sizes="(min-width: 1024px) 55vw, 50vw" />
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}
