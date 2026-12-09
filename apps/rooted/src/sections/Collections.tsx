import type { CSSProperties } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { categories, countIn } from '../data/catalog.ts'
import { images } from '../data/images.ts'
import { useShop } from '../lib/shop.tsx'

export function Collections() {
  const { shop } = useShop()
  return (
    <section id="collections" className="section" aria-labelledby="collections-title">
      <div className="shell">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow"><span className="num">01</span> Shop by collection</p>
            <h2 id="collections-title" className="display-2">Four ways <em>to begin.</em></h2>
          </div>
          <p className="section-lede">Choose a collection and the shop below filters instantly — no page change.</p>
        </div>
        <ul className="tiles">
          {categories.map((c, i) => (
            <li key={c.id} data-reveal className={`tiles__item tiles__item--${i + 1}`} style={{ '--i': i } as CSSProperties}>
              <button type="button" className="tile" onClick={() => shop(c.id)}>
                <span className="tile__media">
                  <Picture image={images[c.image]} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" decorative />
                </span>
                <span className="tile__body">
                  <span className="tile__count num">{String(countIn(c.id)).padStart(2, '0')} products</span>
                  <span className="tile__name">{c.name}</span>
                  <span className="tile__line">{c.line}</span>
                  <span className="tile__cta">Shop {c.short.toLowerCase()} <Icon name="arrow" className="size-4" /></span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
