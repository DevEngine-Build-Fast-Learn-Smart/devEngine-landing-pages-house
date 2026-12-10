import type { CSSProperties } from 'react'
import { defaultConfig, describe, descriptor, formatBDT, type Product } from '../data/catalog.ts'
import { images } from '../data/images.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'
import { Picture } from './Picture.tsx'

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const { add, open, isSaved, toggleSaved } = useShop()
  const config = defaultConfig(product)
  const saved = isSaved(product.id)
  const titleId = `card-${product.id}`

  return (
    <article className="card" aria-labelledby={titleId} style={{ '--i': index % 4 } as CSSProperties}>
      <div className="card__media">
        <Picture image={images[product.image]} sizes="(min-width: 1100px) 23vw, (min-width: 700px) 31vw, 47vw" className="card__img" decorative />
        {product.badge && <span className="card__badge">{product.badge}</span>}
        <button
          type="button"
          className={`card__save ${saved ? 'is-saved' : ''}`}
          aria-pressed={saved}
          aria-label={`Save ${product.code} to wishlist`}
          onClick={() => toggleSaved(product)}
        >
          <Icon name="heart" filled={saved} className="size-[18px]" />
        </button>
        <div className="card__actions">
          <button type="button" className="card__quick" aria-label={`Quick view ${product.code}`} onClick={() => open({ type: 'quick', id: product.id })}>
            <Icon name="eye" className="size-4" /> Quick view
          </button>
          <button type="button" className="card__add" aria-label={`Add ${product.code}, ${describe(product, config)}, to bag`} onClick={() => add(product, config)}>
            <Icon name="plus" className="size-4" /> Add
          </button>
        </div>
      </div>
      <div className="card__body">
        <div className="card__top">
          <h3 id={titleId} className="card__name">
            <button type="button" className="card__link" onClick={() => open({ type: 'quick', id: product.id })}>
              {product.code}
            </button>
          </h3>
          <p className="card__price num">{formatBDT(product.price)}</p>
        </div>
        <p className="card__desc">{descriptor(product)}</p>
        <div className="card__colours">
          <ul className="dots" aria-label={`Frame colours: ${product.frames.map((f) => f.name).join(', ')}`}>
            {product.frames.map((f) => (
              <li key={f.name} className="dot" style={{ background: f.hex }} title={f.name} />
            ))}
          </ul>
          <span className="card__count">{product.frames.length} colours · {product.tints.length} tints</span>
        </div>
      </div>
    </article>
  )
}
