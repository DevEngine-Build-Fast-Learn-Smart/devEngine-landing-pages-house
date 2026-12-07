import { useId } from 'react'
import { categorySlug, money, type Product } from '../data/catalog.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { DeviceArt } from './DeviceArt.tsx'
import { Icon } from './Icon.tsx'

export function ProductCard({ product }: { product: Product }) {
  const { add, open, toggleSaved, toggleCompare, saved, compared } = useShop()
  const nameId = useId()
  const isSaved = saved.includes(product.id)
  const isCompared = compared.includes(product.id)

  return (
    <article className="card" aria-labelledby={nameId}>
      <div className={`card-stage tone-${categorySlug(product.category)}`}>
        <DeviceArt product={product} />
        {product.badge && <span className="badge">{product.badge}</span>}
        <button
          type="button"
          className={`icon-btn card-save ${isSaved ? 'is-on' : ''}`}
          onClick={() => toggleSaved(product.id)}
          aria-pressed={isSaved}
          aria-label={`Save ${product.name}`}
        >
          <Icon name="heart" filled={isSaved} />
        </button>
      </div>
      <div className="card-body">
        <p className="card-meta">
          {product.subcategory}
          <span aria-hidden="true"> · </span>
          <span className="sr-only">, </span>
          {product.colors.length} {product.colors.length === 1 ? 'finish' : 'finishes'}
        </p>
        <h3 id={nameId} className="card-title">
          <a href={link(`product/${product.slug}`)}>{product.name}</a>
        </h3>
        <p className="card-short">{product.short}</p>
        <div className="card-row">
          <p className="price">
            <span className="sr-only">Sample price </span>
            {money(product.price)}
            {product.previousPrice && (
              <del>
                <span className="sr-only">, previously </span>
                {money(product.previousPrice)}
              </del>
            )}
          </p>
          <p className="rating">
            <Icon name="star" filled className="icon icon-xs" />
            {product.rating}
            <span className="sr-only"> out of 5 from {product.reviews} demo reviews</span>
          </p>
        </div>
        <div className="card-actions">
          <button type="button" className="btn btn-ink btn-sm" onClick={() => add(product)}>
            <Icon name="bag" className="icon icon-sm" />
            Add<span className="sr-only"> {product.name}</span>
          </button>
          <button type="button" className="icon-btn" onClick={() => open({ kind: 'quick', productId: product.id })} aria-label={`Quick view: ${product.name}`}>
            <Icon name="eye" />
          </button>
          <button
            type="button"
            className={`icon-btn ${isCompared ? 'is-on' : ''}`}
            onClick={() => toggleCompare(product.id)}
            aria-pressed={isCompared}
            aria-label={`Compare ${product.name}`}
          >
            <Icon name="compare" />
          </button>
        </div>
      </div>
    </article>
  )
}
