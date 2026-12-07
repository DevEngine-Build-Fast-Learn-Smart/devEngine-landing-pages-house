import { useState } from 'react'
import { defaultFinish, finishOf, money, type Product } from '../data/catalog.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { FurnitureArt } from './FurnitureArt.tsx'
import { Icon } from './Icon.tsx'

type Props = {
  product: Product
  compact?: boolean
}

export function ProductCard({ product, compact = false }: Props) {
  const { isSaved, toggleSaved, compared, toggleCompare, add, open } = useShop()
  const initialCode = defaultFinish(product)
  const [selectedCode, setSelectedCode] = useState(initialCode)
  const activeFinish = finishOf(product, selectedCode)

  const saved = isSaved(product.id)
  const isCompared = compared.includes(product.id)
  const defaultCfg = product.configs[0]

  return (
    <article className="group flex flex-col border border-line bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/45 hover:shadow-[0_12px_32px_rgba(31,36,33,0.06)]">
      <div className="relative overflow-hidden bg-limestone/70">
        <a
          href={link(`/product/${product.slug}`)}
          className="block aspect-[4/3] w-full p-5 transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          aria-label={`${product.name} — ${product.subtitle}`}
        >
          <FurnitureArt
            shape={product.shape}
            primaryHex={activeFinish.hex}
            accentHex={activeFinish.accentHex}
            title={`${product.name} in ${activeFinish.name}`}
          />
        </a>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isNew && (
            <span className="bg-ink px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-ivory">
              New
            </span>
          )}
          {product.bestseller && !product.isNew && (
            <span className="border border-line bg-ivory/90 px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-ink">
              Featured
            </span>
          )}
        </div>

        <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={saved}
            onClick={() => toggleSaved(product, defaultCfg?.label, activeFinish.code)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-ivory/92 text-ink transition-colors hover:border-ink hover:bg-ivory"
          >
            <Icon.Heart size={15} filled={saved} className={saved ? 'text-terracotta' : ''} />
          </button>
          {!compact && (
            <button
              type="button"
              aria-label={isCompared ? `Remove ${product.name} from comparison` : `Compare ${product.name}`}
              aria-pressed={isCompared}
              onClick={() => toggleCompare(product.id)}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                isCompared
                  ? 'border-forest bg-forest text-ivory'
                  : 'border-line bg-ivory/92 text-ink hover:border-ink hover:bg-ivory'
              }`}
              title={isCompared ? 'Comparing' : 'Add to compare'}
            >
              <Icon.Compare size={14} />
            </button>
          )}
        </div>

        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-end opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => open({ kind: 'quick', productId: product.id })}
            className="pointer-events-auto border border-line bg-ivory/95 px-3 py-1.5 text-[0.69rem] font-medium uppercase tracking-[0.12em] text-ink backdrop-blur-xs transition-colors hover:bg-ink hover:text-ivory"
          >
            Quick View
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted">
              {product.subcategory}
            </p>
            <p className="font-mono text-[0.7rem] text-muted">
              {product.dimensions.width}×{product.dimensions.depth}×{product.dimensions.height} cm
            </p>
          </div>

          <h3 className="mt-1.5 font-display text-[1.28rem] font-medium leading-tight text-ink">
            <a href={link(`/product/${product.slug}`)} className="hover:text-forest">
              {product.name}
            </a>
          </h3>
          <p className="mt-1 line-clamp-2 text-[0.82rem] leading-snug text-muted">{product.subtitle}</p>
        </div>

        <div className="mt-4 pt-3 border-t border-line/70">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5" role="group" aria-label={`Finishes for ${product.name}`}>
              {product.finishes.slice(0, 4).map((finish) => {
                const active = finish.code === activeFinish.code
                return (
                  <button
                    key={finish.code}
                    type="button"
                    aria-label={`${finish.name}${finish.available ? '' : ' (Sample preview)'}`}
                    aria-pressed={active}
                    onClick={() => setSelectedCode(finish.code)}
                    className={`swatch-chip h-4.5 w-4.5 rounded-full border ${
                      active ? 'scale-110 ring-1 ring-ink ring-offset-2 ring-offset-surface' : 'border-ink/25'
                    }`}
                    style={{ backgroundColor: finish.hex }}
                  />
                )
              })}
            </div>
            <span className="truncate text-[0.72rem] text-muted">{activeFinish.name}</span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2">
              <span className="text-[0.95rem] font-semibold text-ink">{money(defaultCfg?.price ?? product.price)}</span>
              {product.previousPrice && (
                <span className="text-[0.78rem] text-muted line-through">{money(product.previousPrice)}</span>
              )}
            </div>
            <button
              type="button"
              onClick={() => add(product, defaultCfg?.label ?? 'Standard', activeFinish.code)}
              className="btn-lift border border-ink bg-transparent px-3 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-ink hover:bg-ink hover:text-ivory"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
