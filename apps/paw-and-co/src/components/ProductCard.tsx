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
  const [selectedLabel, setSelectedLabel] = useState(defaultVariant(product).label)

  const active = product.variants.find((v) => v.label === selectedLabel) ?? defaultVariant(product)
  const bagQty = qtyOf(product.id, active.label)
  const wishlisted = isWishlisted(product.id)
  const photo = productPhoto(product.slug, `${product.name} — ${product.subtitle}`)

  const speciesDot =
    product.petType === 'Dog'
      ? 'bg-coral'
      : product.petType === 'Cat'
        ? 'bg-lilac'
        : 'bg-meadow'

  return (
    <article className="card-elevated group flex flex-col rounded-[26px] border border-line bg-soft-ivory p-2.5 hover:border-deep-ink">
      {/* Studio Padded Square Photo Well (dramatically distinct from edge-to-edge supermarket rects) */}
      <div className="relative overflow-hidden rounded-[20px] bg-light-surface">
        <a
          href={link(`/product/${product.slug}`)}
          className="block aspect-square w-full overflow-hidden"
          aria-label={`${product.name} — ${product.subtitle}`}
        >
          <Picture
            image={photo}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 310px"
            className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 [&_img]:ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:[&_img]:scale-[1.06]"
          />
        </a>

        {/* Species Micro-Tag + New/Favorite Stamp */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-ivory/95 px-2.5 py-1 text-[0.65rem] font-bold text-deep-ink shadow-xs backdrop-blur-sm">
            <span className={`h-2 w-2 rounded-full ${speciesDot}`} aria-hidden="true" />
            <span>{product.petType === 'Dog and Cat' ? 'All Pets' : product.petType}</span>
          </span>
          {product.isNew && (
            <span className="rounded-full bg-butter px-2.5 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.06em] text-deep-ink shadow-xs">
              New
            </span>
          )}
          {!product.isNew && product.isBestseller && (
            <span className="rounded-full bg-soft-peach px-2.5 py-1 text-[0.62rem] font-bold text-coral-ink shadow-xs">
              Popular
            </span>
          )}
        </div>

        {/* Wishlist Pill */}
        <button
          type="button"
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wishlisted}
          onClick={() => toggleWishlist(product, active.label)}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-soft-ivory/95 text-deep-ink shadow-sm transition-transform hover:scale-110"
        >
          <Icon.Heart
            size={15}
            filled={wishlisted}
            className={wishlisted ? 'heart-pop text-coral-ink' : ''}
          />
        </button>

        {/* Bottom Hover Quick-Inspect Pill */}
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2 translate-y-1.5 opacity-0 transition-all duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="rounded-full bg-deep-ink/80 px-2.5 py-1 text-[0.64rem] font-semibold text-soft-ivory backdrop-blur-sm">
            {active.dimensionNote ?? active.label}
          </span>
          <button
            type="button"
            onClick={() => open({ kind: 'quick', productId: product.id })}
            className="pointer-events-auto rounded-full bg-soft-ivory px-3 py-1 text-[0.67rem] font-bold text-deep-ink shadow-md transition-colors hover:bg-butter"
          >
            Inspect
          </button>
        </div>
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col justify-between px-2 pb-1.5 pt-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-[0.68rem] uppercase tracking-[0.07em] text-muted">
            <span className="truncate font-semibold">{product.subcategory}</span>
            {product.availability === 'Limited Demo' && (
              <span className="shrink-0 font-bold text-coral-ink">Limited</span>
            )}
          </div>

          <h3 className="mt-1 font-display text-[1.12rem] font-extrabold leading-tight tracking-[-0.02em] text-deep-ink">
            <a href={link(`/product/${product.slug}`)} className="transition-colors hover:text-coral-ink">
              {product.name}
            </a>
          </h3>
          <p className="mt-0.5 line-clamp-1 text-[0.8rem] text-muted">{product.subtitle}</p>
        </div>

        {/* Swatches / Pack Sizes */}
        {!compact && product.variants.length > 1 && (
          <div className="mt-2.5 flex flex-wrap gap-1" role="group" aria-label={`Options for ${product.name}`}>
            {product.variants.slice(0, 3).map((v) => {
              const selected = v.label === active.label
              return (
                <button
                  key={v.label}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedLabel(v.label)}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.66rem] font-bold transition-colors ${
                    selected
                      ? 'bg-deep-ink text-soft-ivory'
                      : 'bg-light-surface text-deep-ink hover:bg-warm-sand'
                  }`}
                >
                  {v.colorHex && (
                    <span
                      className="h-2 w-2 shrink-0 rounded-full border border-black/20"
                      style={{ backgroundColor: v.colorHex }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="max-w-[6.8rem] truncate">{v.label}</span>
                </button>
              )
            })}
          </div>
        )}

        {/* High-contrast Price + Full Pill Action Row */}
        <div className="mt-3.5 flex items-center justify-between gap-2 pt-1">
          <div className="tabular-nums">
            <span className="font-display text-[1.12rem] font-extrabold text-deep-ink">{money(active.price)}</span>
            {active.previousPrice && (
              <span className="ml-1.5 text-[0.74rem] text-muted line-through">{money(active.previousPrice)}</span>
            )}
          </div>

          {bagQty === 0 ? (
            <button
              type="button"
              onClick={() => add(product, active.label, 1)}
              className="btn-spring inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-deep-ink px-4 text-[0.76rem] font-bold text-soft-ivory hover:bg-coral-ink"
            >
              <Icon.Plus size={13} />
              <span>Add</span>
            </button>
          ) : (
            <div
              className="stepper-pop inline-flex h-9 shrink-0 items-center overflow-hidden rounded-full bg-coral-ink text-soft-ivory shadow-xs"
              role="group"
              aria-label={`Quantity for ${product.name} (${active.label})`}
            >
              <button
                type="button"
                aria-label={`Decrease ${product.name} quantity`}
                onClick={() => setQty(product.id, active.label, bagQty - 1)}
                className="flex h-full w-8 items-center justify-center hover:bg-deep-ink"
              >
                <Icon.Minus size={13} />
              </button>
              <span className="w-6 text-center text-[0.82rem] font-extrabold tabular-nums">{bagQty}</span>
              <button
                type="button"
                aria-label={`Increase ${product.name} quantity`}
                onClick={() => setQty(product.id, active.label, bagQty + 1)}
                className="flex h-full w-8 items-center justify-center hover:bg-deep-ink"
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
