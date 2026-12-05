import { SectionLabel } from '../components/ui/SectionLabel.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { cssVars } from '../lib/style.ts'

export function StudioIntro() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="section relative overflow-hidden">
      {/* Plan-drawing motif: a quarter-circle door swing and datum line, drawn in hairline. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -top-24 -right-24 hidden w-[28rem] text-ink/10 lg:block"
        fill="none"
        stroke="currentColor"
      >
        <path d="M0 400V0h400" />
        <path d="M0 0a400 400 0 0 1 400 400" strokeDasharray="4 8" />
        <path d="M0 200h400M200 0v400" strokeOpacity="0.5" />
      </svg>

      <div className="container-wide grid gap-y-14 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          <SectionLabel index="01">The studio</SectionLabel>
          <h2 id="studio-title" className="display-lg mt-8 text-balance sm:mt-10" data-reveal>
            Architecture is more than space. <em className="text-bronze-deep">It is the experience of living within it.</em>
          </h2>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 sm:gap-8 lg:col-span-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 text-olive sm:pt-16 lg:col-span-5 lg:col-start-2 lg:pt-8">
            <p className="lede text-ink" data-reveal>
              FORMA Atelier works at the meeting point of architecture, interiors and landscape — designing places as
              single, continuous experiences.
            </p>
            <p data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              We take on a small number of projects at a time. Each begins with the site and the people who will live
              there, and is shaped slowly, through drawing, model-making and conversation, until every room feels as if
              it could not have been otherwise.
            </p>
            <dl className="grid grid-cols-2 gap-6 border-t hairline pt-6 text-sm" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
              <div>
                <dt className="label text-bronze-deep">Disciplines</dt>
                <dd className="mt-2 text-ink">Architecture, interiors, landscape</dd>
              </div>
              <div>
                <dt className="label text-bronze-deep">Approach</dt>
                <dd className="mt-2 text-ink">Few projects, fully considered</dd>
              </div>
            </dl>
          </div>

          <figure className="sm:col-start-2 lg:col-span-4 lg:col-start-9 lg:-mt-64">
            <div className="media aspect-[4/5]" data-reveal="aperture">
              <Picture image={images.intro} sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" className="parallax" />
            </div>
            <figcaption className="mt-4 flex justify-between gap-4 text-[0.8125rem] text-olive">
              <span>Light study, interior</span>
              <span className="label text-bronze-deep">Fig. 01</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
