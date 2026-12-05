import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'

/** Section 09 — dark editorial spread. Distinct from the hero: offset images, vertical title. */
export function CampaignSection() {
  return (
    <section id="campaign" aria-labelledby="campaign-title" className="section relative overflow-hidden bg-ink text-paper">
      <div className="wrap grid gap-10 md:grid-cols-12 md:gap-6">
        <div className="relative md:col-span-7">
          <figure className="media grade aspect-[4/5] md:aspect-[5/6]" data-reveal="curtain">
            <Picture image={images.campaign1} sizes="(min-width: 768px) 55vw, 100vw" className="drift" />
          </figure>
          <p className="caps mt-3 text-mist">Look 01 — In motion</p>
          <p aria-hidden="true" className="font-display pointer-events-none absolute top-4 -right-3 hidden text-[clamp(4rem,9vw,9rem)] leading-none text-paper/90 [writing-mode:vertical-rl] md:block">
            01
          </p>
        </div>

        <div className="flex flex-col justify-between gap-10 md:col-span-5">
          <div className="md:pt-16">
            <p className="caps text-[#d9a3ab]" data-reveal>
              The Form Study — Collection 01
            </p>
            <h2 id="campaign-title" className="display-xl mt-6" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Beyond the <em>seasonal.</em>
            </h2>
            <p className="lede mt-8 text-paper/80" data-reveal>
              A collection drawn from sculpture: volumes that hold their shape, shoulders that soften, lengths that move with
              intent. Pieces conceived to outlast the season they arrive in.
            </p>
            <a
              href="#lookbook"
              className="btn btn-line-light mt-10"
              data-reveal
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('lookbook')
              }}
            >
              Explore the campaign
            </a>
          </div>
          <figure className="ml-auto w-3/4 md:w-4/5">
            <div className="media grade aspect-[4/3]" data-reveal="curtain" style={cssVars({ '--reveal-delay': 2 })}>
              <Picture image={images.campaign2} sizes="(min-width: 768px) 30vw, 75vw" />
            </div>
            <figcaption className="caps mt-3 text-mist">Look 02 — After dark</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
