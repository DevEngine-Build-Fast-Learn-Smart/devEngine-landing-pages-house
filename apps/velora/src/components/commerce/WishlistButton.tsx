import { useState } from 'react'
import type { Product } from '../../data/products.ts'
import { useStore } from '../../state/store.tsx'
import { HeartIcon } from '../ui/Icons.tsx'

export function WishlistButton({ product, className = '' }: { product: Product; className?: string }) {
  const { wishlist, dispatch } = useStore()
  const saved = wishlist.includes(product.id)
  const [pop, setPop] = useState(0)

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      onClick={() => {
        dispatch({ type: 'toggleWish', id: product.id })
        setPop((n) => n + 1)
      }}
      className={`icon-btn ${saved ? 'text-oxblood' : ''} ${className}`}
    >
      <span key={pop} className={pop ? 'heart-pop inline-flex' : 'inline-flex'}>
        <HeartIcon filled={saved} size={19} />
      </span>
    </button>
  )
}
