import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { images } from '../data/images.ts'
import { useShop } from '../lib/shop.tsx'

export function Editorial() {
  const { shop } = useShop()
  return (
    <section id="story" className="editorial" aria-labelledby="story-title" data-reveal="iris">
      <div className="editorial__frame">
        <Picture image={images.editorial} sizes="100vw" className="editorial__img" />
        <span className="editorial__shade" aria-hidden="true" />
      </div>
      <div className="shell editorial__inner">
        <div className="editorial__copy" data-reveal>
          <p className="eyebrow eyebrow--light"><span className="num">03</span> Our story</p>
          <h2 id="story-title" className="editorial__title">
            A Different <em>Point of View.</em>
          </h2>
          <p className="editorial__lede">
            Some details change the entire look. Discover eyewear that brings a new perspective to everyday style.
          </p>
          <button type="button" className="btn btn--light" onClick={() => shop('all')}>
            Explore the Collection <Icon name="arrow" className="size-4" />
          </button>
        </div>
        <p className="editorial__caption">
          <span>SOLAIRE Editorial — 2026</span>
          <span className="editorial__rule" aria-hidden="true" />
          <span>Fig. 01</span>
        </p>
      </div>
    </section>
  )
}
