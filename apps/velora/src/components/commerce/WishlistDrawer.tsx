import { images } from '../../data/images.ts'
import { productById } from '../../data/products.ts'
import { formatPrice } from '../../lib/money.ts'
import { useStore } from '../../state/store.tsx'
import { Drawer } from '../ui/Drawer.tsx'
import { Picture } from '../ui/Picture.tsx'

export function WishlistDrawer() {
  const { panel, wishlist, dispatch, openPanel } = useStore()
  const items = wishlist.map(productById).filter((p) => p !== undefined)

  return (
    <Drawer open={panel === 'wishlist'} onClose={() => openPanel(null)} title={`Wishlist (${items.length})`}>
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center px-8 py-16 text-center">
          <p className="display-md">Nothing saved yet.</p>
          <p className="mt-3 text-muted">Tap the heart on any piece to keep it here.</p>
        </div>
      ) : (
        <ul className="divide-y divide-stone px-5 sm:px-7">
          {items.map((p) => (
            <li key={p.id} className="flex gap-4 py-5">
              <div className="media grade aspect-[3/4] w-20 shrink-0 sm:w-24">
                <Picture image={images[p.images[0]]} sizes="96px" alt={p.name} />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <h3 className="text-[0.9375rem] leading-snug">{p.name}</h3>
                <p className="price mt-1 text-[0.875rem] text-muted">{formatPrice(p.price)}</p>
                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-3 text-[0.8125rem]">
                  <button
                    type="button"
                    className="link-under min-h-10"
                    onClick={() => {
                      openPanel(null)
                      window.setTimeout(() => dispatch({ type: 'quickView', id: p.id }), 360)
                    }}
                  >
                    Select size & add to bag
                  </button>
                  <button type="button" className="link-under min-h-10 text-muted hover:text-ink" onClick={() => dispatch({ type: 'toggleWish', id: p.id })}>
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  )
}
