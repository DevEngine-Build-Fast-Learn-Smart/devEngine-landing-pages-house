import { GuestsIcon, LeafIcon, PinIcon, SunIcon } from '../components/ui/Icons.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { principles } from '../data/stories.ts'
import { cssVars } from '../lib/style.ts'

const ICONS = [PinIcon, SunIcon, LeafIcon, GuestsIcon]

export function WhyAerolux() {
  return (
    <section id="why" aria-labelledby="why-title" className="section">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <p className="marker eyebrow text-gold-ink" data-reveal>
              <span>07</span>
              <span>Why AEROLUX</span>
            </p>
            <h2 id="why-title" className="display d-lg mt-6 max-w-[16ch]" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              An extraordinary stay begins with <span className="italic-accent">thoughtful choices.</span>
            </h2>
            <div className="media grade mt-10 hidden aspect-[5/4] lg:block" data-reveal="image">
              <Picture image={images.sereia2} alt="" sizes="38vw" />
            </div>
          </div>
        </div>
        <ol className="lg:col-span-7 lg:pl-6">
          {principles.map((p, i) => {
            const Icon = ICONS[i]
            return (
              <li key={p.number} className="grid grid-cols-[3.25rem_1fr] gap-5 border-t border-stone py-9 sm:grid-cols-[5rem_1fr] sm:gap-8 sm:py-12" data-reveal style={cssVars({ '--reveal-delay': i % 2 })}>
                <span className="flex flex-col gap-3">
                  <span className="display text-[2.25rem] leading-none text-gold-ink sm:text-[3rem]">{p.number}</span>
                  <Icon size={22} className="text-sage-ink" />
                </span>
                <span>
                  <h3 className="display d-md">{p.title}</h3>
                  <p className="lede mt-3 max-w-xl text-muted">{p.body}</p>
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
