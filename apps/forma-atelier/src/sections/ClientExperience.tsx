import { SectionLabel } from '../components/ui/SectionLabel.tsx'

/**
 * In place of testimonials: FORMA Atelier is fictional, so it has no clients to quote.
 * This section states the studio's own commitments to clients instead — clearly
 * attributed to the studio, never presented as a client endorsement.
 */
const commitments = [
  { title: 'One team, start to finish', body: 'The people who draw the first sketch stay with the project to the last detail.' },
  { title: 'Time to decide', body: 'Each stage ends with a pause to review, adjust and agree before moving on.' },
  { title: 'Clarity on every drawing', body: 'Plain-language explanations accompany every design decision we propose.' },
]

export function ClientExperience() {
  return (
    <section aria-labelledby="experience-title" className="section bg-sand/60">
      <div className="container-wide">
        <SectionLabel index="08">Working together</SectionLabel>
        <figure className="mt-10 max-w-5xl">
          <blockquote>
            <p id="experience-title" className="display-md text-balance" data-reveal>
              “A house should be designed with its owners, not merely for them. Our role is to listen closely enough
              that the finished place feels like something you always knew.”
            </p>
          </blockquote>
          <figcaption className="label mt-8 text-bronze-deep" data-reveal>
            FORMA Atelier — studio principle
          </figcaption>
        </figure>

        <ul className="mt-16 grid gap-px border-y hairline bg-ink/10 sm:mt-20 md:grid-cols-3">
          {commitments.map((item) => (
            <li key={item.title} className="bg-[#e6dfd2] py-8 md:px-8 md:first:pl-0" data-reveal>
              <h3 className="text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-olive">{item.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[0.8125rem] text-olive">
          This is a fictional showcase studio, so no client testimonials are shown.
        </p>
      </div>
    </section>
  )
}
