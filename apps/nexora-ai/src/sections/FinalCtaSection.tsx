import { mailtoLink } from '../data/site.ts'
import { scrollToSection } from '../lib/scroll.ts'
import { ArrowRight } from '../components/ui/Icons.tsx'

export function FinalCtaSection() {
  return (
    <section aria-labelledby="final-title" className="relative isolate overflow-hidden py-28 sm:py-36">
      <div aria-hidden="true" className="grid-texture absolute inset-0 -z-20" />
      {/* Concentric orbit rings echo the hero sphere. */}
      <div aria-hidden="true" className="final-rings absolute top-1/2 left-1/2 -z-10 size-[min(64rem,170vw)] -translate-x-1/2 -translate-y-1/2">
        {[1, 0.78, 0.56, 0.34].map((s, i) => (
          <span key={s} className="absolute inset-0 m-auto rounded-full border" style={{ width: `${s * 100}%`, height: `${s * 100}%`, borderColor: i % 2 ? 'rgba(164,138,255,0.18)' : 'rgba(199,255,77,0.12)' }} />
        ))}
        <span className="absolute inset-0 m-auto size-[30%] rounded-full bg-[radial-gradient(closest-side,rgba(199,255,77,0.22),rgba(164,138,255,0.12),transparent)] blur-xl" />
        <span className="final-satellite absolute inset-0 m-auto size-[78%]">
          <span className="absolute top-0 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_16px_var(--color-lime)]" />
        </span>
      </div>

      <div className="container-wide text-center">
        <p className="eyebrow text-lime" data-reveal>
          Ready when you are
        </p>
        <h2 id="final-title" className="display-xl mx-auto mt-6 max-w-5xl" data-reveal>
          Your next chapter starts with <span className="text-signal">intelligence.</span>
        </h2>
        <p className="lede mx-auto mt-6 max-w-xl" data-reveal>
          Bring your ideas, workflows, and ambitions into one intelligent workspace.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 xs:flex-row" data-reveal>
          <a
            href="#platform"
            onClick={(event) => {
              event.preventDefault()
              scrollToSection('platform')
            }}
            className="btn btn-primary"
          >
            Explore NEXORA <ArrowRight className="btn-arrow" />
          </a>
          <a href={mailtoLink('NEXORA AI — demo request', 'I would like to book a demo of NEXORA AI.')} className="btn btn-secondary">
            Book a Demo
          </a>
        </div>
      </div>
    </section>
  )
}
