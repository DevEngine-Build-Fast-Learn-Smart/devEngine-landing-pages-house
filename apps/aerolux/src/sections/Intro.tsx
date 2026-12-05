import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { go } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'

export function Intro() {
  return (
    <section id="introduction" aria-labelledby="intro-title" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="marker eyebrow text-gold-ink" data-reveal>
            <span>01</span>
            <span>The art of getting away</span>
          </p>
          <h2 id="intro-title" className="display d-lg mt-8 max-w-[18ch]" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Travel is not simply where you go. <span className="italic-accent text-sage-ink">It is how a place makes you feel.</span>
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-16">
            <p className="lede text-charcoal" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
              We bring together remarkable destinations, thoughtful architecture, and meaningful experiences. Every place in the AEROLUX
              collection is imagined as an invitation to experience the world differently.
            </p>
            <div className="flex flex-col justify-between gap-6" data-reveal style={cssVars({ '--reveal-delay': 3 })}>
              <p className="text-muted">
                Six destinations, six conceptual stays — from a private island in the Indian Ocean to a timber lodge beneath the Dolomites.
              </p>
              <a href="#why" onClick={go('why')} className="action self-start">
                Discover our philosophy <span aria-hidden="true" className="arrow">→</span>
              </a>
            </div>
          </div>
        </div>

        <figure className="lg:col-span-5">
          <div className="media grade aspect-[4/5]" data-reveal="image">
            <Picture image={images.intro} sizes="(min-width: 1024px) 38vw, 100vw" />
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-4">
            <span className="coord text-muted">Somewhere beyond the expected</span>
            <span className="demo-tag text-muted">AEROLUX Collection</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
