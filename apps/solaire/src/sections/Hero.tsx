import { Icon, Mark } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { images } from '../data/images.ts'
import { scrollToId, useShop } from '../lib/shop.tsx'

export function Hero() {
  const { shop } = useShop()
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <Picture image={images.hero} sizes="100vw" className="hero__img" priority />
        {/* Aperture veil: animates OVER the LCP photo, never the photo itself. */}
        <span className="hero__aperture" aria-hidden="true" />
        <span className="hero__shade" aria-hidden="true" />
      </div>
      <div className="shell hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <Mark className="hero__mark" /> The new perspective
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line"><span>See the World</span></span>{' '}
            <span className="hero__line"><span><em>Differently.</em></span></span>
          </h1>
          <p className="hero__lede">
            Discover considered eyewear designed for modern expression, everyday confidence, and a perspective entirely
            your own.
          </p>
          <div className="hero__ctas">
            <button type="button" className="btn btn--light" onClick={() => shop('all')}>
              Explore the Collection <Icon name="arrow" className="size-4" />
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => scrollToId('story')}>
              Discover SOLAIRE
            </button>
          </div>
        </div>
        <div className="hero__meta" aria-hidden="true">
          <span className="hero__label">Collection 2026</span>
          <span className="hero__rule" />
          <span className="hero__label">14 frames · 6 silhouettes</span>
        </div>
      </div>
    </section>
  )
}
