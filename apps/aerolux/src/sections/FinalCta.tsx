import { useRef } from 'react'
import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { useParallax } from '../hooks/useParallax.ts'
import { go } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'

export function FinalCta() {
  const ref = useRef<HTMLDivElement>(null)
  useParallax(ref, 0.1)
  return (
    <section aria-labelledby="final-title" className="on-dark relative isolate flex min-h-[85svh] items-center overflow-hidden bg-ocean text-ivory">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div ref={ref} className="absolute -inset-y-[8%] inset-x-0">
          <Picture image={images.finalCta} sizes="100vw" className="size-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,25,29,0.5),rgba(10,25,29,0.35)_60%,rgba(10,25,29,0.8)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,var(--color-ocean),transparent)]" />
      </div>
      <div className="wrap py-24 text-center">
        <p className="eyebrow text-pearl" data-reveal>
          Beyond the ordinary
        </p>
        <h2 id="final-title" className="display d-xl mx-auto mt-6 max-w-[16ch]" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
          The world is waiting. <span className="italic-accent">Find your somewhere.</span>
        </h2>
        <p className="lede mx-auto mt-6 max-w-xl text-pearl" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
          Discover a different kind of escape, shaped around the places you have always wanted to experience.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3" data-reveal style={cssVars({ '--reveal-delay': 3 })}>
          <a href="#stays" onClick={go('stays')} className="btn btn-ivory">
            Explore the collection <span aria-hidden="true" className="arrow">→</span>
          </a>
          <a href="#inquiry" onClick={go('inquiry')} className="btn btn-line-light">
            Plan your journey
          </a>
        </div>
      </div>
    </section>
  )
}
