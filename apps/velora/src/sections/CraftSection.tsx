import { Picture } from '../components/ui/Picture.tsx'
import { craft } from '../data/content.ts'
import { images } from '../data/images.ts'
import { cssVars } from '../lib/style.ts'

/** Section 10 — material close-ups as a stepped triptych. Concept-level language only. */
export function CraftSection() {
  return (
    <section aria-labelledby="craft-title" className="section">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12">
          <h2 id="craft-title" className="display-xl md:col-span-7" data-reveal>
            Beauty in every <em>detail.</em>
          </h2>
          <p className="text-muted md:col-span-4 md:col-start-9 md:self-end" data-reveal>
            Construction, material and finish are designed together. Nothing is added for show; everything is there for a
            reason you can feel.
          </p>
        </div>

        <ol className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-6">
          {craft.map((item, i) => (
            <li key={item.title} className={i === 1 ? 'md:mt-24' : i === 2 ? 'md:mt-48' : ''}>
              <figure>
                <div className="media grade aspect-[4/5]" data-reveal="curtain" style={cssVars({ '--reveal-delay': i })}>
                  <Picture image={images[item.image]} sizes="(min-width: 768px) 32vw, 100vw" />
                </div>
                <figcaption className="mt-5 grid grid-cols-[auto_1fr] gap-x-5" data-reveal>
                  <span className="font-display text-2xl leading-none text-oxblood italic">0{i + 1}</span>
                  <span>
                    <span className="caps block">{item.title}</span>
                    <span className="mt-2 block text-sm text-muted">{item.body}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
