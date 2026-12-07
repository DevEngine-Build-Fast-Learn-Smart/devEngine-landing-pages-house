import { useId, useState } from 'react'
import { defaultShade, money, shadeOf, sizeOf, type Product } from '../data/catalog.ts'
import { images, type ImageKey } from '../data/images.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'
import { Picture } from './Picture.tsx'
import { ProductArt } from './ProductArt.tsx'

const CATEGORY_IMAGE: Record<Product['category'], ImageKey> = {
  skincare: 'catSkincare',
  makeup: 'catMakeup',
  fragrance: 'catFragrance',
  'body-hair': 'catBodyHair',
  'tools-accessories': 'catTools',
}

export function ProductCard({ product }: { product: Product }) {
  const { add, open, toggleSaved, isSaved } = useShop()
  const nameId = useId()
  const [selectedShade, setSelectedShade] = useState(() => defaultShade(product))
  const saved = isSaved(product.id)

  const currentShade = selectedShade ? shadeOf(product, selectedShade) : undefined
  const availableShades = product.shades?.filter((s) => s.available) ?? []
  const unitPrice = sizeOf(product, product.sizes[0].label).price

  return (
    <article className="product-card" aria-labelledby={nameId} data-reveal>
      <div className={`product-stage tone-${product.tone}`}>
        <a
          href={link(`product/${product.slug}`)}
          className="product-stage-link"
          aria-label={`View ${product.name} — ${product.subtitle}`}
        >
          <div className="product-stage-photo" aria-hidden="true">
            <Picture image={images[CATEGORY_IMAGE[product.category]]} sizes="(max-width: 640px) 50vw, 25vw" decorative />
          </div>
          <div className="product-stage-art">
            <ProductArt product={product} shadeHex={currentShade?.hex} size="card" />
          </div>
        </a>

        {(product.isNew || product.bestseller) && (
          <span className="card-badge">{product.isNew ? 'New' : 'Bestseller'}</span>
        )}

        <div className="card-float-actions">
          <button
            type="button"
            className={`icon-circle ${saved ? 'is-saved' : ''}`}
            onClick={() => toggleSaved(product, product.sizes[0].label, selectedShade)}
            aria-pressed={saved}
            aria-label={`${saved ? 'Remove' : 'Save'} ${product.name} to wishlist`}
          >
            <Icon name="heart" filled={saved} className="icon icon-sm" />
          </button>
          <button
            type="button"
            className="icon-circle"
            onClick={() => open({ kind: 'quick', productId: product.id })}
            aria-label={`Quick view ${product.name}`}
          >
            <Icon name="eye" className="icon icon-sm" />
          </button>
        </div>
      </div>

      <div className="product-copy">
        <div className="product-topline">
          <p className="product-meta">
            {product.category.replace('-', ' & ')} · {product.type}
          </p>
          {product.rating && (
            <p className="card-rating" title="Illustrative sample rating — not real customer reviews">
              <span aria-hidden="true">★</span> {product.rating.score.toFixed(1)}
              <span className="sr-only"> out of 5, illustrative sample rating ({product.rating.count} sample notes)</span>
            </p>
          )}
        </div>

        <h3 id={nameId}>
          <a href={link(`product/${product.slug}`)}>{product.name}</a>
        </h3>
        <p className="product-subtitle-line">{product.subtitle}</p>

        {product.shades && product.shades.length > 0 ? (
          <div className="card-swatches">
            <div className="swatch-dots" role="group" aria-label={`${product.name} ${product.variantLabel ?? 'shade'} options`}>
              {product.shades.slice(0, 6).map((shade) => (
                <button
                  key={shade.code}
                  type="button"
                  disabled={!shade.available}
                  aria-pressed={selectedShade === shade.code}
                  className={`swatch-dot ${selectedShade === shade.code ? 'is-selected' : ''} ${!shade.available ? 'is-unavailable' : ''}`}
                  style={{ background: shade.hex }}
                  onClick={() => shade.available && setSelectedShade(shade.code)}
                  title={`${shade.code} ${shade.name}${shade.undertone ? ` (${shade.undertone})` : ''}${shade.available ? '' : ' — sample unavailable'}`}
                  aria-label={`Select ${shade.code} ${shade.name}${shade.available ? '' : ', unavailable'}`}
                />
              ))}
            </div>
            <span className="swatch-label-text">
              {currentShade ? `${currentShade.code} ${currentShade.name}` : `${availableShades.length} shades`}
            </span>
          </div>
        ) : (
          <p className="product-attr-line">
            {product.texture || product.scent?.family || product.format}
            {product.sizes.length > 1 ? ` · ${product.sizes.length} sizes` : ` · ${product.sizes[0].label}`}
          </p>
        )}

        <div className="card-bottom">
          <strong className="price-num">
            <span className="sr-only">Sample price </span>
            {money(unitPrice)}
          </strong>
          <button
            type="button"
            className="card-add-btn"
            onClick={() => add(product, product.sizes[0].label, selectedShade)}
          >
            Add to bag <Icon name="arrow" className="icon icon-xs" />
          </button>
        </div>
      </div>
    </article>
  )
}
