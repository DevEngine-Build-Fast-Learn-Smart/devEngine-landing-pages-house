import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { products } from '../data/catalog.ts'
import { images } from '../data/images.ts'
import { scrollToId } from '../lib/shop.tsx'

const d = (ms: number) => ({ animationDelay: `${ms}ms` })

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero__in" style={d(60)}>
            <span className="num">Nº 019</span> Indoor plants · planters · care
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line"><span style={d(140)}>Bring life</span></span>
            <span className="hero__line"><span style={d(240)}>into <em>every</em></span></span>
            <span className="hero__line"><span style={d(340)}>space.</span></span>
          </h1>
          <p className="hero__lede hero__in" style={d(500)}>
            Thoughtfully chosen plants and beautiful essentials for spaces that feel a little more alive.
          </p>
          <div className="hero__ctas hero__in" style={d(600)}>
            <a href="#shop" className="btn btn--ink" onClick={(e) => { e.preventDefault(); scrollToId('shop') }}>
              Explore the collection <Icon name="arrow" className="size-4" />
            </a>
            <a href="#finder" className="btn btn--line" onClick={(e) => { e.preventDefault(); scrollToId('finder') }}>
              Find your plant
            </a>
          </div>
          <dl className="hero__facts hero__in" style={d(700)}>
            <div><dt>{products.length}</dt><dd>Sample products</dd></div>
            <div><dt>4</dt><dd>Plant sizes</dd></div>
            <div><dt>3</dt><dd>Pot options</dd></div>
          </dl>
        </div>

        <div className="hero__stage">
          <figure className="hero__main">
            <Picture image={images.hero} priority sizes="(min-width: 1024px) 64vw, 100vw" />
            {/* LCP-safe: the photo paints at once; an ivory veil draws back above it like a curtain. */}
            <span className="hero__veil" aria-hidden="true" />
          </figure>
          <figure className="hero__arch">
            <Picture image={images.heroNook} sizes="(min-width: 1024px) 18vw, 34vw" decorative />
          </figure>
          <div className="hero__tag" aria-hidden="true">
            <span className="hero__tag-k">Light check</span>
            <span className="hero__tag-v">Bright, filtered</span>
            <span className="hero__tag-bar"><span /></span>
          </div>
          <svg className="hero__stem" viewBox="0 0 120 300" aria-hidden="true" focusable="false">
            <path d="M60 300C60 230 58 170 64 120 70 70 52 40 60 4" />
            <path d="M62 150c18-6 32-22 36-44-20 2-34 18-36 44Z" />
            <path d="M60 200c-18-4-34-18-40-40 22 0 36 16 40 40Z" />
          </svg>
        </div>
      </div>
    </section>
  )
}
