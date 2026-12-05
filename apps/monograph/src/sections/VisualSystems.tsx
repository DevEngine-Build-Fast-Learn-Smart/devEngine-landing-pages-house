import { cssVars } from '../lib/style.ts'

const WIDTHS = [62, 80, 100, 112, 125]
const PALETTE = [
  { name: 'Paper', hex: '#F1EFE8', fg: '#171717', note: 'Ground' },
  { name: 'Ink', hex: '#171717', fg: '#F1EFE8', note: 'Text · 15.6:1' },
  { name: 'Cobalt', hex: '#304CFF', fg: '#FFFFFF', note: 'Signature · 5.1:1' },
  { name: 'Signal', hex: '#F05A3A', fg: '#171717', note: 'Rare accent' },
  { name: 'Pale', hex: '#E5E9FF', fg: '#171717', note: 'Highlight' },
]
const SCALE = [
  { name: 'Mega', size: '15rem', sample: 'Aa' },
  { name: 'Display', size: '8rem', sample: 'Aa' },
  { name: 'Heading', size: '5rem', sample: 'Aa' },
  { name: 'Title', size: '2.4rem', sample: 'Aa' },
  { name: 'Body', size: '1.0625rem', sample: 'Aa' },
  { name: 'Index', size: '0.6875rem', sample: 'AA' },
]

const card = 'relative flex flex-col border border-ink'
const pad = 'p-5 md:p-6'

/** The studio's own identity, shown as a specimen board — rendered in live CSS and SVG. */
export function VisualSystems() {
  return (
    <section id="systems" aria-labelledby="systems-title" className="section">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="label text-muted" data-reveal>
              (05) Visual systems
            </p>
            <h2 id="systems-title" className="display-xl mt-4" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              A system, <span className="serif text-[1.08em]">not a style</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted md:col-span-4 md:justify-self-end" data-reveal>
            The MONOGRAPH identity as a specimen sheet: three typefaces, five colours, one grid and a mark built from simple geometry.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-12">
          {/* Archivo width axis */}
          <figure className={`${card} ${pad} bg-paper md:col-span-7`} data-reveal>
            <figcaption className="flex justify-between">
              <span className="label">Archivo — primary</span>
              <span className="mono text-muted">wdth 62–125 · wght 100–900</span>
            </figcaption>
            <p className="group mt-6 text-[clamp(6rem,4rem+10vw,14rem)] leading-[0.8] font-extrabold tracking-[-0.05em] transition-[font-variation-settings] duration-700 [font-variation-settings:'wdth'_80] hover:[font-variation-settings:'wdth'_125]" aria-hidden="true">
              Aa
            </p>
            <ol className="mt-auto grid grid-cols-5 border-t border-rule pt-4" aria-label="Width axis samples">
              {WIDTHS.map((w) => (
                <li key={w} className="flex flex-col items-start gap-1">
                  <span className="text-[clamp(2.2rem,1.2rem+3vw,4rem)] leading-none font-extrabold" style={{ fontVariationSettings: `'wdth' ${w}` }} aria-hidden="true">
                    M
                  </span>
                  <span className="mono text-muted">{w}</span>
                </li>
              ))}
            </ol>
          </figure>

          {/* Serif */}
          <figure className={`${card} ${pad} bg-ink text-paper md:col-span-5`} data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            <figcaption className="flex justify-between">
              <span className="label">Instrument Serif — voice</span>
              <span className="mono text-dim">Italic 400</span>
            </figcaption>
            <p className="serif mt-6 text-[clamp(6rem,4rem+8vw,12rem)] leading-[0.85]" aria-hidden="true">
              Ag
            </p>
            <p className="mt-auto pt-6 text-[1.4rem] leading-snug">
              Used sparingly — a <span className="serif text-[1.15em] text-cobalt-soft">human aside</span> inside a grotesk sentence.
            </p>
          </figure>

          {/* Palette */}
          <figure className={`${card} bg-paper md:col-span-5`} data-reveal>
            <figcaption className="flex justify-between p-5 md:p-6">
              <span className="label">Colour</span>
              <span className="mono text-muted">WCAG AA pairs</span>
            </figcaption>
            <p className="px-5 text-ink-2 md:px-6">
              Paper and ink do the work. Cobalt is the signature; signal orange appears rarely, and only where something deserves to be seen.
            </p>
            <ul className="mt-auto">
              {PALETTE.map((c) => (
                <li key={c.name} className="flex items-baseline justify-between gap-4 border-t border-ink px-5 py-3 md:px-6" style={{ background: c.hex, color: c.fg }}>
                  <span className="font-semibold">{c.name}</span>
                  <span className="mono">
                    {c.hex} · {c.note}
                  </span>
                </li>
              ))}
            </ul>
          </figure>

          {/* Grid */}
          <figure className={`${card} ${pad} bg-paper md:col-span-7`} data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            <figcaption className="flex justify-between">
              <span className="label">Grid</span>
              <span className="mono text-muted">12 columns · fluid gutter</span>
            </figcaption>
            <svg viewBox="0 0 600 300" className="mt-6 w-full" role="img" aria-label="A twelve-column grid with an asymmetric editorial layout drawn on it">
              {Array.from({ length: 12 }, (_, i) => (
                <rect key={i} x={i * 50 + 4} y="0" width="42" height="300" fill="#304CFF" opacity="0.07" />
              ))}
              <rect x="4" y="16" width="342" height="120" fill="#171717" />
              <rect x="404" y="16" width="192" height="200" fill="none" stroke="#171717" strokeWidth="1.5" />
              <rect x="4" y="156" width="142" height="12" fill="#171717" />
              <rect x="4" y="178" width="292" height="6" fill="#63625C" />
              <rect x="4" y="192" width="242" height="6" fill="#63625C" />
              <rect x="4" y="206" width="272" height="6" fill="#63625C" />
              <rect x="204" y="236" width="142" height="48" fill="#304CFF" />
              <rect x="404" y="236" width="92" height="48" fill="#F05A3A" />
              <line x1="0" x2="600" y1="296" y2="296" stroke="#171717" />
            </svg>
          </figure>

          {/* Mark construction */}
          <figure className={`${card} ${pad} bg-paper md:col-span-4`} data-reveal>
            <figcaption className="flex justify-between">
              <span className="label">Monogram</span>
              <span className="mono text-muted">Construction</span>
            </figcaption>
            <svg viewBox="0 0 200 200" className="mx-auto mt-4 w-full max-w-60" role="img" aria-label="The MONOGRAPH M monogram drawn over construction circles and guide lines">
              <g fill="none" stroke="#304CFF" strokeWidth="0.75">
                <circle cx="100" cy="100" r="80" />
                <circle cx="60" cy="100" r="40" />
                <circle cx="140" cy="100" r="40" />
                <line x1="20" x2="180" y1="100" y2="100" />
                <line x1="100" x2="100" y1="20" y2="180" />
                <line x1="40" x2="40" y1="20" y2="180" strokeDasharray="3 3" />
                <line x1="160" x2="160" y1="20" y2="180" strokeDasharray="3 3" />
              </g>
              <path d="M44 150V50h22l34 52 34-52h22v100h-22V88l-34 50-34-50v62z" fill="#171717" />
              <rect x="138" y="134" width="16" height="16" fill="#304CFF" />
            </svg>
          </figure>

          {/* Index layer */}
          <figure className={`${card} ${pad} bg-paper md:col-span-4`} data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            <figcaption className="flex justify-between">
              <span className="label">IBM Plex Mono — index</span>
              <span className="mono text-muted">400 · 500</span>
            </figcaption>
            <dl className="mono mt-6 grid gap-2">
              {[
                ['No.', '004'],
                ['Fig.', '01 — Cover'],
                ['Status', 'Concept project'],
                ['Section', '(05) Systems'],
                ['Edition', 'Folio A'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-rule pb-2">
                  <dt className="text-muted">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mono mt-auto pt-6 text-[2rem] leading-none" aria-hidden="true">
              0123—{'{}'}
            </p>
          </figure>

          {/* Scale */}
          <figure className={`${card} ${pad} bg-paper md:col-span-4`} data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            <figcaption className="flex justify-between">
              <span className="label">Type scale</span>
              <span className="mono text-muted">Fluid · clamp()</span>
            </figcaption>
            <ul className="mt-6 grid gap-2">
              {SCALE.map((s, i) => (
                <li key={s.name} className="flex items-baseline justify-between border-b border-rule pb-2">
                  <span className="font-bold leading-none" style={{ fontSize: `${2.4 - i * 0.35}rem` }} aria-hidden="true">
                    {s.sample}
                  </span>
                  <span className="mono text-muted">
                    {s.name} · {s.size}
                  </span>
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </div>
    </section>
  )
}
