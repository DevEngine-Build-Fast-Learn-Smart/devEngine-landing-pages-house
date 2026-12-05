import { SectionLabel } from '../components/ui/SectionLabel.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { values } from '../data/content.ts'
import { images } from '../data/images.ts'
import { cssVars } from '../lib/style.ts'

export function ValuesSection() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section overflow-hidden">
      <div className="container-wide grid gap-14 lg:grid-cols-12 lg:gap-x-8">
        <figure className="relative self-start lg:col-span-5">
          <div className="media aspect-[3/4]" data-reveal="aperture">
            <Picture image={images.shadowWall} sizes="(min-width: 1024px) 38vw, 100vw" className="parallax" />
          </div>
          <figcaption className="absolute -bottom-5 left-5 bg-ivory py-3 pr-6 font-display text-xl italic sm:left-8">
            The house begins where the light lands.
          </figcaption>
        </figure>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
          <SectionLabel index="07">Approach</SectionLabel>
          <h2 id="approach-title" className="display-md mt-8 text-balance" data-reveal>
            Three commitments behind every drawing.
          </h2>

          <ol className="mt-12 border-t hairline">
            {values.map((value, index) => (
              <li
                key={value.title}
                className="grid gap-3 border-b hairline py-8 sm:grid-cols-[5rem_1fr] sm:gap-8"
                data-reveal
                style={cssVars({ '--reveal-delay': index })}
              >
                <span className="font-display text-[2.75rem] leading-none text-bronze-deep italic" aria-hidden="true">
                  {['i', 'ii', 'iii'][index]}
                </span>
                <div>
                  <h3 className="display-sm">{value.title}</h3>
                  <p className="mt-3 text-olive">{value.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
