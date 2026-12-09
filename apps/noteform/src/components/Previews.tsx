import type { Ruling, Swatch } from '../data/catalog.ts'

/** A schematic of the chosen page ruling — a specification aid, not a product photograph. */
export function PagePreview({ ruling }: { ruling: Ruling }) {
  return (
    <figure className="page-preview">
      <div key={ruling} className={`page page--${ruling.toLowerCase().replace(' ', '-')}`} aria-hidden="true">
        <span className="page__margin" />
      </div>
      <figcaption>
        <span className="mono">Page ruling</span> {ruling}
      </figcaption>
    </figure>
  )
}

const dark = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  return r * 0.299 + g * 0.587 + b * 0.114 < 120
}

/** Personalisation preview: a flat cover surface in the chosen colour with debossed-style text. */
export function CoverPreview({ color, text, label }: { color: Swatch; text: string; label: string }) {
  return (
    <figure className="cover-preview">
      <div
        className={`cover ${dark(color.hex) ? 'cover--dark' : ''}`}
        style={{ background: color.hex }}
        role="img"
        aria-label={`Preview: ${color.name} ${label.toLowerCase()} cover${text ? ` with “${text}”` : ''}`}
      >
        <span className="cover__band" aria-hidden="true" />
        <span key={text} className="cover__text" aria-hidden="true">
          {text || 'Your name'}
        </span>
      </div>
      <figcaption>Preview only · {color.name}</figcaption>
    </figure>
  )
}
