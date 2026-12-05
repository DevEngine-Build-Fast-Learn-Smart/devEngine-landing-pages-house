import { ecosystem } from '../data/content.ts'

/** Generic glyphs per integration category — deliberately not brand logos. */
function CategoryGlyph({ index }: { index: number }) {
  const shapes = [
    <circle key="c" cx="10" cy="10" r="6" />,
    <rect key="r" x="4" y="5" width="12" height="10" rx="2" />,
    <path key="t" d="M10 4l6.5 11h-13z" />,
    <path key="d" d="M10 3.5 16.5 10 10 16.5 3.5 10z" />,
    <path key="h" d="M6 4h8l3 6-3 6H6l-3-6z" />,
  ]
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      {shapes[index % shapes.length]}
    </svg>
  )
}

export function EcosystemSection() {
  const items = [...ecosystem, ...ecosystem] // duplicated for a seamless loop

  return (
    <section id="ecosystem" aria-labelledby="ecosystem-title" className="relative border-y border-line bg-deep/60 py-14 sm:py-16">
      <div className="container-wide grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <h2 id="ecosystem-title" className="display-sm text-balance" data-reveal>
            Designed to work with the way you think.
          </h2>
          <p className="mt-3 text-sm text-muted" data-reveal>
            Connects the categories of tools teams already rely on. Categories shown are illustrative — no partnerships
            are implied.
          </p>
        </div>

        <div
          className="marquee relative overflow-hidden lg:col-span-8 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
          data-reveal
        >
          <ul className="marquee-track flex w-max gap-3" aria-label="Integration categories">
            {items.map((item, index) => (
              <li
                key={`${item}-${index}`}
                aria-hidden={index >= ecosystem.length}
                className="flex items-center gap-2.5 rounded-xl border border-line bg-surface/70 px-4 py-3 text-sm whitespace-nowrap text-fg-2"
              >
                <span className={index % 3 === 0 ? 'text-lime' : index % 3 === 1 ? 'text-violet' : 'text-blue'}>
                  <CategoryGlyph index={index} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
