import { images } from '../../data/images.ts'
import { go } from '../../lib/scroll.ts'
import { cssVars } from '../../lib/style.ts'
import { Icon } from '../art/Icon.tsx'
import { Picture } from '../ui/Picture.tsx'

export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="pb-[var(--section-space)]">
      <div className="wrap">
        <div className="on-dark relative isolate overflow-hidden rounded-[2rem] bg-cobalt">
          <div className="grid lg:grid-cols-12">
            <div className="relative z-10 p-8 sm:p-12 lg:col-span-7 lg:p-16">
              <svg viewBox="0 0 200 200" className="pointer-events-none absolute -top-16 -left-16 size-64 opacity-25" aria-hidden="true">
                <path d="M20 180A160 160 0 0 1 180 20" stroke="#fff" strokeWidth="2" fill="none" strokeDasharray="3 9" strokeLinecap="round" />
              </svg>
              <h2 id="final-title" className="display relative text-[clamp(2.25rem,1.4rem+3.6vw,4.5rem)]" data-reveal>
                Your next skill is closer than you think.
              </h2>
              <p className="lead relative mt-6 max-w-lg text-white/90" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
                Find something that inspires you. Follow the learning journey. Discover what you can create.
              </p>
              <div className="relative mt-9 flex flex-wrap gap-3" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
                <a href="#explore" onClick={go('explore')} className="btn btn-light">
                  Explore Courses <Icon name="arrow" className="arrow size-4" />
                </a>
                <a href="#paths" onClick={go('paths')} className="btn btn-ghost-dark">
                  Find Your Learning Path
                </a>
              </div>
            </div>
            <div className="relative min-h-64 lg:col-span-5">
              <Picture image={images.finalCta} sizes="(min-width: 1024px) 38vw, 100vw" className="absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-cobalt/50 to-transparent lg:bg-gradient-to-r lg:from-cobalt lg:via-cobalt/20" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
