import { useState } from 'react'
import { defaultVariant, money, type Product } from '../data/catalog.ts'
import { productPhoto } from '../data/images.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from './Icon.tsx'
import { Picture } from './Picture.tsx'

type Props = {
  product: Product
  compact?: boolean
}

export function ProductCard({ product, compact = false }: Props) {
  const { qtyOf, add, setQty, isWishlisted, toggleWishlist, open } = useShop()
  const [selectedVariantLabel, setSelectedVariantLabel] = useState(defaultVariant(product).label)

  const activeVariant =
    product.variants.find((v) => v.label === selectedVariantLabel) ?? defaultVariant(product)
  const inBagQty = qtyOf(product.id, activeVariant.label)
  const wishlisted = isWishlisted(product.id)
  const photo = productPhoto(product.slug, `${product.name} (${activeVariant.label})`)

  return (
    <article className="product-card card-elevated group flex flex-col rounded-[1.35rem] border border-line/90 bg-pure-white hover:border-botanical/45">
      {/* Real Studio Product Photography */}
      <div className="product-media relative m-2 overflow-hidden rounded-[1rem] bg-soft-surface">
        <a
          href={link(`/product/${product.slug}`)}
          className="block aspect-[4/3] w-full overflow-hidden"
          aria-label={`${product.name} — ${product.subtitle}`}
        >
          <Picture
            image={photo}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 310px"
            className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:[&_img]:scale-[1.075]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/22 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </a>

        {/* Demo status badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-citrus/95 px-2.5 py-0.5 text-[0.64rem] font-bold uppercase tracking-[0.06em] text-ink shadow-xs backdrop-blur-sm">
              New Sample
            </span>
          )}
          {product.availability === 'Limited Sample' && (
            <span className="rounded-full bg-pure-white/92 px-2.5 py-0.5 text-[0.64rem] font-bold text-coral-ink shadow-xs backdrop-blur-sm">
              Limited Demo
            </span>
          )}
        </div>

        {/* Floating glass wishlist toggle */}
        <div className="absolute right-2.5 top-2.5">
          <button
            type="button"
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={wishlisted}
            onClick={() => toggleWishlist(product, activeVariant.label)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-pure-white/90 text-ink shadow-sm backdrop-blur-md transition-all duration-200 hover:scale-110 hover:border-botanical"
          >
            <Icon.Heart size={15} filled={wishlisted} className={wishlisted ? 'text-coral-ink' : ''} />
          </button>
        </div>

        {/* Slide-up frosted quick view trigger */}
        <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex justify-end translate-y-2 opacity-0 transition-all duration-300 ease-out group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => open({ kind: 'quick', productId: product.id })}
            className="pointer-events-auto rounded-full border border-white/60 bg-pure-white/95 px-3.5 py-1 text-[0.68rem] font-semibold text-ink shadow-sm backdrop-blur-md transition-colors hover:border-botanical hover:bg-botanical hover:text-pure-white"
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Grocery Details, Pack Selector & Live Stepper */}
      <div className="flex flex-1 flex-col justify-between px-4 pb-4 pt-2.5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[0.67rem]">
            <span className="truncate font-bold uppercase tracking-[0.08em] text-botanical/75">{product.subcategory}</span>
            <span className="shrink-0 rounded-full border border-botanical/8 bg-soft-mint/75 px-2.5 py-0.5 font-bold text-botanical">
              {activeVariant.label}
            </span>
          </div>

          <h3 className="mt-2 font-display text-[1.2rem] font-bold leading-snug tracking-[-0.018em] text-ink">
            <a href={link(`/product/${product.slug}`)} className="transition-colors hover:text-botanical">
              {product.name}
            </a>
          </h3>
          <p className="mt-1 line-clamp-1 text-[0.78rem] text-muted">{product.subtitle}</p>
        </div>

        {/* Quick pack-size pills on card */}
        {!compact && product.variants.length > 1 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5" role="group" aria-label={`Pack sizes for ${product.name}`}>
            {product.variants.map((v) => {
              const selected = v.label === activeVariant.label
              return (
                <button
                  key={v.label}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedVariantLabel(v.label)}
                  className={`rounded-full border px-2.5 py-1 text-[0.66rem] font-bold transition-all duration-200 ${
                    selected
                      ? 'border-botanical bg-botanical text-pure-white shadow-xs'
                      : 'border-line bg-soft-surface text-ink hover:border-botanical/50 hover:bg-soft-mint/50'
                  }`}
                >
                  {v.label.split(' ')[0]} {v.label.split(' ')[1] ?? ''}
                </button>
              )
            })}
          </div>
        )}

        <div className="product-purchase-row mt-4 flex items-center justify-between gap-2 border-t border-line/70 pt-3.5">
          <div>
            <div className="flex items-baseline gap-1.5 tabular-nums">
              <span className="text-[1.18rem] font-extrabold tracking-[-0.025em] text-ink">{money(activeVariant.price)}</span>
              {activeVariant.previousPrice && (
                <span className="text-[0.74rem] text-muted line-through">{money(activeVariant.previousPrice)}</span>
              )}
            </div>
            <p className="mt-0.5 text-[0.68rem] font-semibold tabular-nums text-muted">{activeVariant.unitRate}</p>
          </div>

          {/* Add to Basket button morphing directly into - 1 + stepper */}
          {inBagQty === 0 ? (
            <button
              type="button"
              onClick={() => add(product, activeVariant.label, 1)}
              className="product-add-btn btn-spring inline-flex h-9 items-center gap-1.5 rounded-xl bg-botanical px-3.5 text-[0.76rem] font-bold text-pure-white hover:bg-forest-deep"
            >
              <Icon.Plus size={13} />
              <span>Add</span>
            </button>
          ) : (
            <div
              className="stepper-pop inline-flex h-9 items-center overflow-hidden rounded-xl bg-forest-deep text-pure-white shadow-sm"
              role="group"
              aria-label={`Quantity for ${product.name} (${activeVariant.label})`}
            >
              <button
                type="button"
                aria-label={`Decrease ${product.name} quantity`}
                onClick={() => setQty(product.id, activeVariant.label, inBagQty - 1)}
                className="flex h-full w-8 items-center justify-center transition-colors hover:bg-botanical"
              >
                <Icon.Minus size={13} />
              </button>
              <span className="w-6 text-center text-[0.82rem] font-bold tabular-nums">{inBagQty}</span>
              <button
                type="button"
                aria-label={`Increase ${product.name} quantity`}
                onClick={() => setQty(product.id, activeVariant.label, inBagQty + 1)}
                className="flex h-full w-8 items-center justify-center transition-colors hover:bg-botanical"
              >
                <Icon.Plus size={13} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
