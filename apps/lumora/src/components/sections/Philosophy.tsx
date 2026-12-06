import { images } from '../../data/images.ts'
import { site } from '../../data/site.ts'
import { cssVars } from '../../lib/style.ts'
import { Picture } from '../ui/Picture.tsx'

const values = ['Accessible', 'Engaging', 'Meaningful'] as const

/** Editorial brand statement — asymmetric photo pair, a pull statement and three quiet values. */
export function Philosophy() {
  return (
    <section id="about" aria-labelledby="about-title" className="section relative bg-white">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-5">
          <div className="overflow-hidden rounded-[1.75rem]" data-reveal="scale">
            <Picture image={images.philosophy} sizes="(min-width: 1024px) 38vw, 92vw" className="aspect-[4/5] w-full object-cover object-[38%_30%] sm:aspect-[5/4] lg:aspect-[5/6]" />
          </div>
          <div className="absolute -right-4 -bottom-10 hidden w-[42%] overflow-hidden rounded-[1.25rem] ring-8 ring-white sm:block lg:-right-10" data-reveal="scale" style={cssVars({ '--reveal-delay': 2 })}>
            <Picture image={images.philosophyDetail} sizes="(min-width: 1024px) 16vw, 38vw" className="aspect-[4/5] w-full object-cover" />
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
          <p className="marker" data-reveal>
            <span className="marker-num">01</span>
            Our philosophy
          </p>
          <h2 id="about-title" className="h-section mt-5" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            Every skill begins with curiosity.
          </h2>
          <p className="lead mt-6 text-muted" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            We believe learning should feel accessible, engaging, and meaningful. LUMORA brings structured education, practical projects, and inspiring ideas together in one thoughtful digital learning experience.
          </p>
          <blockquote className="mt-10 border-l-4 border-electric pl-6" data-reveal style={cssVars({ '--reveal-delay': 3 })}>
            <p className="font-display text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] leading-snug font-medium tracking-tight">{site.statement}</p>
          </blockquote>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-3" data-reveal style={cssVars({ '--reveal-delay': 4 })}>
            {values.map((v, i) => (
              <li key={v} className="bg-white p-5">
                <span className="num font-display text-sm font-semibold text-cobalt">0{i + 1}</span>
                <p className="heading mt-2 text-lg">{v}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
