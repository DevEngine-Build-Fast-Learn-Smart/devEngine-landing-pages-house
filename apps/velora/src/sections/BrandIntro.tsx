import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'

export function BrandIntro() {
  return (
    <section aria-labelledby="intro-title" className="section">
      <div className="wrap grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5 lg:col-span-4">
          <figure className="media grade aspect-[3/4]" data-reveal="curtain">
            <Picture image={images.intro} sizes="(min-width: 768px) 36vw, 100vw" className="drift" />
          </figure>
          <p className="caps mt-4 flex justify-between text-muted">
            <span>Atelier study</span>
            <span>No. 01</span>
          </p>
        </div>

        <div className="flex flex-col justify-between gap-12 md:col-span-7 md:col-start-6 lg:col-span-7 lg:col-start-6">
          <div>
            <p className="caps text-oxblood" data-reveal>
              The house
            </p>
            <h2 id="intro-title" className="display-xl mt-6" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Designed <em>to remain.</em>
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <p className="lede" data-reveal>
              VELORA explores the relationship between form, material, and everyday expression.
            </p>
            <div data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              <p className="text-muted">
                Each collection is shaped by a thoughtful approach to design, bringing modern silhouettes and considered
                details into lasting wardrobes — pieces made to be worn often, and kept for a long time.
              </p>
              <a
                href="#shop"
                className="caps link-line mt-8 inline-block py-2"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('shop')
                }}
              >
                Explore the collection
              </a>
            </div>
          </div>
          {/* Subtle detail: a tailor's measure rule */}
          <div aria-hidden="true" className="flex max-w-full items-end gap-[6px] overflow-hidden text-stone" data-reveal>
            {Array.from({ length: 48 }, (_, i) => (
              <span key={i} className="w-px bg-current" style={{ height: i % 10 === 0 ? 18 : i % 5 === 0 ? 11 : 6 }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
