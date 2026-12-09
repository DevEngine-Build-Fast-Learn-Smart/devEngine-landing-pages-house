import type { CSSProperties } from 'react'
import { categoryById, defaultConfig, describe, formatBDT, fromPrice, petLabel, priceOf, sizeOf, type Product } from '../data/catalog.ts'
import { images } from '../data/images.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'
import { Picture } from './Picture.tsx'

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const { add, open, isSaved, toggleSaved } = useShop()
  const config = defaultConfig(product)
  const saved = isSaved(product.id)
  const titleId = `card-${product.id}`
  const multi = product.sizes.length > 1 || !!product.pots
  const [main, alt] = product.images
  const size = sizeOf(product, config.size)
  const care = product.care

  return (
    <article className="card" aria-labelledby={titleId} style={{ '--i': index % 4 } as CSSProperties}>
      <div className="card__media">
        <Picture image={images[main]} sizes="(min-width: 1100px) 23vw, (min-width: 700px) 31vw, 47vw" className="card__img" decorative />
        {alt && <Picture image={images[alt]} sizes="(min-width: 1100px) 23vw, (min-width: 700px) 31vw, 47vw" className="card__img card__img--alt" decorative />}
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
        <div className="card__actions">
          <button type="button" className="card__quick" aria-label={`Quick view ${product.name}`} onClick={() => open({ type: 'quick', id: product.id })}>
            <Icon name="eye" className="size-4" /> Quick view
          </button>
          <button type="button" className="card__add" aria-label={`Add ${product.name}, ${describe(product, config)}, to bag`} onClick={() => add(product, config)}>
            <Icon name="plus" className="size-4" /> Add
          </button>
        </div>
      </div>
      <div className="card__body">
        <p className="card__cat">{categoryById(product.category).short}</p>
        <h3 id={titleId} className="card__name">
          <button type="button" className="card__link" onClick={() => open({ type: 'quick', id: product.id })}>
            {product.name}
          </button>
        </h3>
        <p className="card__latin">{product.botanical ?? product.type}</p>
        <ul className="card__facts">
          <li><Icon name="ruler" className="size-3.5" /> {size.label}{size.plantHeight ? ` · ${size.plantHeight}` : size.detail ? ` · ${size.detail}` : ''}</li>
          {product.pots && <li><Icon name="pot" className="size-3.5" /> Nursery pot included · ceramic optional</li>}
          {care && <li><Icon name="sun" className="size-3.5" /> {care.difficulty ?? 'Care level not rated'}</li>}
          {product.pots && <li><Icon name="paw" className="size-3.5" /> {petLabel(product.pet)}</li>}
        </ul>
        <p className="card__price">
          {multi && <span className="card__from">from </span>}
          <span className="num">{formatBDT(multi ? fromPrice(product) : priceOf(product, config))}</span>
        </p>
      </div>
    </article>
  )
}
