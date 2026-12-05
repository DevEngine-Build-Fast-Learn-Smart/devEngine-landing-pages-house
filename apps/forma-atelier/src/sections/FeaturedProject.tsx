import { SectionLabel } from '../components/ui/SectionLabel.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { cssVars } from '../lib/style.ts'

const materials = [
  { name: 'Travertine', note: 'Floors and the long wall', swatch: '#d9cdb8' },
  { name: 'Smoked oak', note: 'Joinery and ceilings', swatch: '#6f5a45' },
  { name: 'Patinated bronze', note: 'Frames and fittings', swatch: '#8a7354' },
  { name: 'Lime plaster', note: 'Interior walls', swatch: '#ece6da' },
]

const specs = [
  { label: 'Typology', value: 'Single-storey landscape residence' },
  { label: 'Setting', value: 'Open coastal plateau — fictional concept site' },
  { label: 'Concept brief', value: 'Approx. 420 m² across one level' },
  { label: 'Structure', value: 'Load-bearing stone wall with a timber roof plane' },
  { label: 'Status', value: 'Conceptual study — not built' },
]

/**
 * Case-study storytelling. The opening image widens from a framed window to the
 * full width as it scrolls into view (CSS scroll-driven animation, with a
 * static full-width fallback where unsupported or with reduced motion).
 */
export function FeaturedProject() {
  return (
    <section id="featured" aria-labelledby="featured-title" className="relative bg-night pb-[var(--section-space)] text-ivory">
      <div className="featured-window media aspect-[4/5] bg-ink sm:aspect-[16/10] lg:aspect-[21/9]">
        <Picture image={images.horizon} sizes="100vw" className="parallax" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(23,24,21,0.85)_100%)]" />
        <div className="container-wide absolute inset-x-0 bottom-0 pb-8 sm:pb-12">
          <SectionLabel index="03" tone="light">
            Featured case study
          </SectionLabel>
          <h2 id="featured-title" className="display-xl mt-5 sm:mt-6" data-reveal>
            The Quiet <em>Horizon</em>
          </h2>
        </div>
      </div>

      <div className="container-wide mt-16 grid gap-16 sm:mt-24 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <p className="lede text-ivory/90" data-reveal>
            A house conceived as a single horizontal line — a long stone wall drawn across an open plateau, with every
            room arranged along it and turned towards the sea.
          </p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          <div data-reveal>
            <h3 className="label text-bronze">Concept</h3>
            <p className="mt-4 text-mist">
              The wall is the architecture. On one side it shelters the approach from the wind; on the other it opens
              into a continuous glazed gallery. Nothing rises above the line of the land.
            </p>
          </div>
          <div data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            <h3 className="label text-bronze">Inspiration</h3>
            <p className="mt-4 text-mist">
              The flat light of the coast at dusk, dry-stone field walls, and the idea that a house could feel as calm
              and as permanent as the horizon it faces.
            </p>
          </div>
        </div>
      </div>

      <div className="container-wide mt-20 grid gap-6 sm:mt-28 md:grid-cols-12 md:gap-8">
        <figure className="md:col-span-7">
          <div className="media aspect-[4/3] bg-ink" data-reveal="aperture">
            <Picture image={images.horizonInterior} sizes="(min-width: 768px) 58vw, 100vw" className="parallax" />
          </div>
          <figcaption className="mt-3 text-[0.8125rem] text-mist">The gallery: one continuous room facing the horizon.</figcaption>
        </figure>
        <figure className="md:col-span-4 md:col-start-9 md:mt-32">
          <div className="media aspect-[3/4] bg-ink" data-reveal="aperture" style={cssVars({ '--reveal-delay': 1 })}>
            <Picture image={images.detailMaterial} sizes="(min-width: 768px) 32vw, 100vw" />
          </div>
          <figcaption className="mt-3 text-[0.8125rem] text-mist">Material study: texture, joint and shadow.</figcaption>
        </figure>
      </div>

      <div className="container-wide mt-20 grid gap-16 sm:mt-28 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <h3 className="display-sm" data-reveal>
            Materials &amp; finishes
          </h3>
          <ul className="mt-8 grid gap-px bg-ivory/12 xs:grid-cols-2">
            {materials.map((material, index) => (
              <li key={material.name} className="flex items-center gap-4 bg-night py-4 pr-4" data-reveal style={cssVars({ '--reveal-delay': index })}>
                <span aria-hidden="true" className="size-11 shrink-0 rounded-full ring-1 ring-ivory/20" style={{ background: material.swatch }} />
                <span>
                  <span className="block text-ivory">{material.name}</span>
                  <span className="block text-[0.8125rem] text-mist">{material.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="display-sm" data-reveal>
            Project specification
          </h3>
          <dl className="mt-8 border-t border-ivory/15">
            {specs.map((spec) => (
              <div key={spec.label} className="grid gap-1 border-b border-ivory/15 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6" data-reveal>
                <dt className="label pt-1 text-bronze">{spec.label}</dt>
                <dd className="text-ivory/90">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
