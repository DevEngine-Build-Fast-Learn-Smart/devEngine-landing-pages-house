import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { categories, products } from '../data/catalog.ts'
import { images } from '../data/images.ts'

const d = (ms: number) => ({ animationDelay: `${ms}ms` })

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="shell hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero__in" style={d(40)}>
            <span className="mono">Nº 018</span> Stationery &amp; desk essentials
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="line"><span style={d(120)}>Ideas</span></span>
            <span className="line"><span style={d(220)}>begin</span></span>
            <span className="line"><span style={d(320)}><em>here.</em></span></span>
          </h1>
          <p className="hero__lede hero__in" style={d(460)}>
            Thoughtfully designed stationery and everyday desk essentials for the way you think, create, plan, and work.
          </p>
          <div className="hero__ctas hero__in" style={d(560)}>
            <a href="#shop" className="btn btn--ink">
              Explore the collection <Icon name="arrow" className="size-4" />
            </a>
            <a href="#collections" className="btn btn--line">
              Find your form
            </a>
          </div>
        </div>

        <div className="hero__board">
          <span className="sheet sheet--lavender" aria-hidden="true" />
          <span className="sheet sheet--butter" aria-hidden="true" />
          <figure className="hero__main">
            <Picture image={images.hero} priority sizes="(min-width: 1024px) 58vw, 100vw" />
            {/* LCP-safe: the photo paints at once; a paper cover sheet peels away above it. */}
            <span className="hero__peel" aria-hidden="true" />
          </figure>
          <figure className="hero__inset hero__inset--a">
            <Picture image={images.heroLav} sizes="(min-width: 1024px) 16vw, 32vw" decorative />
          </figure>
          <figure className="hero__inset hero__inset--b">
            <Picture image={images.heroTools} sizes="(min-width: 1024px) 15vw, 30vw" decorative />
            <figcaption className="mono">Fig. 2 — Tools of the trade</figcaption>
          </figure>
          <span className="tape" aria-hidden="true" />
        </div>
      </div>
      <div className="shell hero__index" aria-label="Collection overview">
        {categories.map((c, i) => (
          <a key={c.id} href="#collections" className="hero__index-item">
            <span className="mono">0{i + 1}</span> {c.short}
          </a>
        ))}
        <span className="hero__index-count mono">{products.length} objects</span>
      </div>
    </section>
  )
}
