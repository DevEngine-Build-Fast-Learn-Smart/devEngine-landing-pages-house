import type { CSSProperties } from 'react'
import { collectionName, defaultGrind, defaultSize, formatBDT, type Product } from '../data/catalog.ts'
import { images } from '../data/images.ts'
import { unitPrice, useShop } from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'
import { Picture } from './Picture.tsx'
import { RoastMeter } from './RoastMeter.tsx'

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const { add, open, isSaved, toggleSaved } = useShop()
  const size = defaultSize(product)
  const grind = defaultGrind(product)
  const saved = isSaved(product.id)
  const titleId = `card-${product.id}`
  const coffee = product.collection !== 'brewing'

  return (
    <article className="card" aria-labelledby={titleId} data-reveal style={{ '--i': index % 4 } as CSSProperties}>
      <div className="card__media">
        <Picture image={images[product.images[0]]} sizes="(min-width: 1100px) 22vw, (min-width: 700px) 30vw, 46vw" decorative />
        {product.badge && <span className="card__badge">{product.badge}</span>}
        <button
          type="button"
          className={`card__save ${saved ? 'is-saved' : ''}`}
          aria-pressed={saved}
          aria-label={`Save ${product.name} to wishlist`}
          onClick={() => toggleSaved(product)}
        >
          <Icon name="heart" filled={saved} className="size-[18px]" />
        </button>
        <button
          type="button"
          className="card__quick"
          aria-label={`Quick view ${product.name}`}
          onClick={() => open({ type: 'quick', id: product.id })}
        >
          <Icon name="eye" className="size-4" />
          Quick view
        </button>
      </div>
      <div className="card__body">
        <p className="card__meta">
          {collectionName(product.collection)} · {product.format}
        </p>
        <h3 id={titleId} className="card__name">
          <button type="button" className="card__link" onClick={() => open({ type: 'quick', id: product.id })}>
            {product.name}
          </button>
        </h3>
        {product.roast && <RoastMeter roast={product.roast} compact />}
        <ul className="card__notes" aria-label={coffee ? 'Tasting notes' : 'Details'}>
          {product.notes.slice(0, 2).map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <div className="card__foot">
          <p className="card__price">
            <span className="mono">{formatBDT(unitPrice({ id: product.id, size }))}</span>
            <span className="card__option">{[size, grind].filter(Boolean).join(' · ')}</span>
          </p>
          <button
            type="button"
            className="btn btn--dark btn--sm"
            onClick={() => add(product, size, grind)}
            aria-label={`Add ${product.name}, ${[size, grind].filter(Boolean).join(', ')}, to bag`}
          >
            <Icon name="plus" className="size-4" />
            Add
          </button>
        </div>
      </div>
    </article>
  )
}
