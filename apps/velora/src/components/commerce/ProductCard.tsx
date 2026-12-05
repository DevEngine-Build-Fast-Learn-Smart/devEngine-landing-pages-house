import { categoryLabels } from '../../data/collections.ts'
import { images } from '../../data/images.ts'
import type { Product } from '../../data/products.ts'
import { formatPrice } from '../../lib/money.ts'
import { useStore } from '../../state/store.tsx'
import { Picture } from '../ui/Picture.tsx'
import { WishlistButton } from './WishlistButton.tsx'

interface ProductCardProps {
  product: Product
  ratio?: string
  sizes: string
  /** Show category metadata line (shop) or material (edit). */
  meta?: 'category' | 'material'
  priority?: boolean
}

/**
 * Product card: main photograph crossfades to an alternate view on hover; quick view
 * opens the product dialog. Title is the primary action (opens quick view too) so the
 * whole card works by keyboard and touch without hover.
 */
export function ProductCard({ product, ratio = 'aspect-[3/4]', sizes, meta = 'category', priority = false }: ProductCardProps) {
  const { dispatch } = useStore()
  const open = () => dispatch({ type: 'quickView', id: product.id })
  const [main, alt] = product.images

  return (
    <article className="product-card group relative">
      <div className={`media grade ${ratio}`}>
        <button type="button" onClick={open} className="absolute inset-0 block size-full cursor-pointer" tabIndex={-1} aria-hidden="true">
          <Picture image={images[main]} sizes={sizes} priority={priority} className="img-main absolute inset-0" alt="" />
          {alt && <Picture image={images[alt]} sizes={sizes} className="img-alt absolute inset-0" alt="" />}
        </button>
        {product.badge && <span className="caps pointer-events-none absolute top-3 left-3 bg-paper/90 px-2 py-1 text-[0.625rem]">{product.badge}</span>}
        <WishlistButton product={product} className="absolute top-2 right-2 size-10 rounded-full bg-paper/85 backdrop-blur-sm" />
        <div className="card-actions absolute inset-x-3 bottom-3">
          <button type="button" onClick={open} className="btn btn-paper w-full min-h-11 py-3">
            Quick view
          </button>
        </div>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[0.9375rem] leading-snug">
            <button type="button" onClick={open} className="link-line py-1 text-left">
              {product.name}
            </button>
          </h3>
          <p className="mt-1 text-[0.8125rem] text-muted">{meta === 'category' ? categoryLabels[product.category] : product.material}</p>
        </div>
        <p className="price shrink-0 text-[0.9375rem]">{formatPrice(product.price)}</p>
      </div>
      <ul className="mt-2 flex gap-1.5" aria-label={`Available in ${product.colors.map((c) => c.name).join(' and ')}`}>
        {product.colors.map((c) => (
          <li key={c.id} className="size-3 rounded-full ring-1 ring-stone ring-offset-1" style={{ background: c.hex }} title={c.name} />
        ))}
      </ul>
    </article>
  )
}
