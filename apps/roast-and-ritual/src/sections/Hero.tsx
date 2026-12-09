import { Picture } from '../components/Picture.tsx'
import { Icon } from '../components/Icon.tsx'
import { products, brewMethods } from '../data/catalog.ts'
import { images } from '../data/images.ts'

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        {/* The LCP image is never hidden: the warm frame overlay above it lifts away instead. */}
        <Picture image={images.hero} priority sizes="(min-width: 1024px) 66vw, 100vw" className="hero__img" />
        <span className="hero__veil" aria-hidden="true" />
      </div>
      <div className="shell hero__inner">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--light hero__rise" style={{ animationDelay: '60ms' }}>
            Specialty coffee · Brewing essentials
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line hero__rise" style={{ animationDelay: '120ms' }}>
              Make every
            </span>
            <span className="hero__line hero__rise" style={{ animationDelay: '200ms' }}>
              <em>sip</em> matter.
            </span>
          </h1>
          <p className="hero__lede hero__rise" style={{ animationDelay: '300ms' }}>
            Thoughtfully roasted coffee and simple brewing tools for the small daily ritual that sets the tone for
            everything after it.
          </p>
          <div className="hero__ctas hero__rise" style={{ animationDelay: '380ms' }}>
            <a href="#shop" className="btn btn--gold">
              Explore the coffee
              <Icon name="arrow" className="size-4" />
            </a>
            <a href="#brewing" className="btn btn--ghost-light">
              Find your ritual
            </a>
          </div>
        </div>
        <figure className="hero__card hero__rise" style={{ animationDelay: '460ms' }}>
          <Picture image={images.heroPour} sizes="220px" className="hero__card-img" decorative />
          <figcaption>
            <span className="mono">Pour over</span>
            Slow, clear and bright. Medium grind, about 1 : 16.
          </figcaption>
        </figure>
      </div>
      <dl className="shell hero__facts">
        <div>
          <dt>Coffee &amp; tools</dt>
          <dd>{products.length}</dd>
        </div>
        <div>
          <dt>Brew guides</dt>
          <dd>{brewMethods.length}</dd>
        </div>
        <div>
          <dt>Currency</dt>
          <dd>BDT</dd>
        </div>
      </dl>
    </section>
  )
}
