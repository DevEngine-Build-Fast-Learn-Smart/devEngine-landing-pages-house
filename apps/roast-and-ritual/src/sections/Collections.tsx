import type { CSSProperties } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { collections, countIn } from '../data/catalog.ts'
import { images } from '../data/images.ts'
import { useShop } from '../lib/shop.tsx'

export function Collections() {
  const { shop } = useShop()
  return (
    <section id="collections" className="section section--cream" aria-labelledby="collections-title">
      <div className="shell">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Shop by collection</p>
          <h2 id="collections-title" className="display-2">
            Start with what you brew.
          </h2>
        </div>
        <ul className="tiles">
          {collections.map((c, i) => (
            <li key={c.id} data-reveal style={{ '--i': i } as CSSProperties}>
              <button type="button" className="tile" onClick={() => shop(c.id)}>
                <Picture image={images[c.image]} sizes="(min-width: 900px) 31vw, 92vw" className="tile__img" decorative />
                <span className="tile__body">
                  <span className="tile__count mono">
                    {String(countIn(c.id)).padStart(2, '0')} products
                  </span>
                  <span className="tile__name">{c.name}</span>
                  <span className="tile__line">{c.line}</span>
                  <span className="tile__cta">
                    Shop {c.name.toLowerCase()}
                    <Icon name="arrow" className="size-4" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
