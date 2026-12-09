import { useState } from 'react'
import { money } from '../../data/catalog.ts'
import { productImage } from '../../data/images.ts'
import { useStore } from '../../hooks/useStore.tsx'
import type { Sneaker } from '../../types/store.ts'
import { Icon } from '../ui/Icon.tsx'
import { Picture } from '../ui/Picture.tsx'

export function SneakerCard({ product }: { product: Sneaker }) {
  const { isWishlisted, toggleWishlist, openOverlay } = useStore()
  const [activeColorIdx, setActiveColorIdx] = useState(0)

  const selectedColor = product.colors[activeColorIdx] ?? product.colors[0]
  const displaySlug = selectedColor.imageSlug ?? product.imageSlug
  const photo = productImage(displaySlug, `${product.name} — ${selectedColor.name}`)
  const wishlisted = isWishlisted(product.id)

  return (
    <article className="stride-card group flex flex-col rounded-[22px] border border-stride-black/10 bg-pure-white p-2.5 shadow-[0_2px_12px_rgba(17,17,17,0.03)] hover:border-stride-black hover:shadow-[0_24px_48px_-18px_rgba(17,17,17,0.18)]">
      {/* Recessed Crisp Gallery Frame */}
      <div className="relative overflow-hidden rounded-[15px] bg-pale-cream">
        <button
          type="button"
          onClick={() => openOverlay({ kind: 'quick', productId: product.id, initialColor: selectedColor.name })}
          aria-label={`Inspect ${product.name}`}
          className="block aspect-[4/3] w-full cursor-pointer overflow-hidden text-left"
        >
          <Picture
            image={photo}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 340px"
            className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 [&_img]:ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:[&_img]:scale-[1.05]"
          />
        </button>

        {/* Crisp Monospace Badges */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex items-center gap-1.5">
          <span className="rounded-md bg-stride-black/95 px-2 py-0.5 font-mono text-[0.63rem] font-semibold tracking-[0.08em] text-pure-white">
            {product.sku}
          </span>
          {product.isNew && (
            <span className="rounded-md bg-electric-orange px-2 py-0.5 font-mono text-[0.63rem] font-bold uppercase tracking-[0.06em] text-stride-black">
              New Drop
            </span>
          )}
        </div>

        {/* Wishlist Toggle */}
        <button
          type="button"
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wishlisted}
          onClick={() => toggleWishlist(product)}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-stride-black/10 bg-pure-white/95 text-stride-black shadow-xs transition-colors hover:border-stride-black"
        >
          <Icon.Heart size={15} filled={wishlisted} className={wishlisted ? 'text-orange-ink' : ''} />
        </button>

        {/* Hover Quick-Inspect Pill */}
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex justify-end translate-y-1.5 opacity-0 transition-all duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => openOverlay({ kind: 'quick', productId: product.id, initialColor: selectedColor.name })}
            className="pointer-events-auto rounded-full bg-stride-black px-3.5 py-1.5 text-[0.7rem] font-semibold text-pure-white shadow-md hover:bg-electric-orange hover:text-stride-black"
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Product Body */}
      <div className="flex flex-1 flex-col justify-between px-2 pb-1.5 pt-3.5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="spec-label text-warm-gray">{product.collection}</span>
            <span className="font-mono text-[0.66rem] font-medium text-warm-gray">{product.availability}</span>
          </div>

          <h3 className="mt-1.5 font-display text-[1.1rem] font-extrabold leading-tight tracking-[-0.02em] text-stride-black">
            <button
              type="button"
              onClick={() => openOverlay({ kind: 'quick', productId: product.id, initialColor: selectedColor.name })}
              className="text-left transition-colors hover:text-orange-ink"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1 line-clamp-1 text-[0.8rem] text-warm-gray">{product.shortDescription}</p>

          {/* Precision Double-Bezel Colorway Selector (zero subpixel scaling aliasing) */}
          <div className="mt-3.5 flex items-center gap-1.5" role="group" aria-label={`Colorways for ${product.name}`}>
            {product.colors.map((c, idx) => {
              const active = idx === activeColorIdx
              return (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  aria-label={`Select color ${c.name}`}
                  aria-pressed={active}
                  onClick={() => setActiveColorIdx(idx)}
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${
                    active ? 'border-stride-black bg-pure-white' : 'border-transparent hover:border-stride-black/30'
                  }`}
                >
                  <span
                    className="block h-3.5 w-3.5 rounded-full"
                    style={{
                      backgroundColor: c.hex,
                      boxShadow: 'inset 0 0 0 1px rgba(17, 17, 17, 0.16)',
                    }}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
            <span className="ml-1 truncate font-mono text-[0.68rem] font-medium text-stride-black/75">
              {selectedColor.name}
            </span>
          </div>
        </div>

        {/* Price + Clean Action Pill */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-stride-black/8 pt-3">
          <div className="font-mono">
            <span className="text-[1.02rem] font-bold text-stride-black">{money(product.price)}</span>
            {product.previousPrice && (
              <span className="ml-1.5 text-[0.72rem] text-warm-gray line-through">{money(product.previousPrice)}</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => openOverlay({ kind: 'quick', productId: product.id, initialColor: selectedColor.name })}
            className="stride-btn inline-flex items-center gap-1 rounded-full bg-stride-black px-4 py-1.5 text-[0.75rem] font-semibold text-pure-white hover:bg-orange-ink"
          >
            <span>Select Size</span>
          </button>
        </div>
      </div>
    </article>
  )
}
