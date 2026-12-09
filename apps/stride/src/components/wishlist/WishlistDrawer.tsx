import { money, sneakerById } from '../../data/catalog.ts'
import { productImage } from '../../data/images.ts'
import { useStore } from '../../hooks/useStore.tsx'
import { Icon } from '../ui/Icon.tsx'
import { Modal } from '../ui/Modal.tsx'
import { Picture } from '../ui/Picture.tsx'

export function WishlistDrawer() {
  const { overlay, closeOverlay, openOverlay, wishlist, toggleWishlist } = useStore()
  const open = overlay?.kind === 'wishlist'

  const items = wishlist.map((id) => sneakerById(id)).filter((x): x is NonNullable<typeof x> => Boolean(x))

  return (
    <Modal
      open={open}
      onClose={closeOverlay}
      labelledBy="stride-wish-title"
      className="dialog-drawer ml-auto h-dvh w-[min(100vw,26rem)] border-l border-light-gray bg-pure-white p-0 text-stride-black"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-light-gray px-5 py-4">
          <div>
            <p className="spec-label text-orange-ink">Saved Rotations</p>
            <h2 id="stride-wish-title" className="font-display text-[1.25rem] font-extrabold">
              Wishlist ({items.length})
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close wishlist drawer"
            onClick={closeOverlay}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-light-gray hover:border-stride-black"
          >
            <Icon.Close size={15} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-[1.1rem] font-bold">No saved sneakers yet.</p>
              <p className="mt-1 max-w-xs text-[0.82rem] text-warm-gray">
                Tap the heart icon on any sneaker card or Quick View modal to keep track of pairs here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-light-gray">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 py-4">
                  <button
                    type="button"
                    onClick={() => openOverlay({ kind: 'quick', productId: item.id })}
                    className="h-18 w-22 shrink-0 overflow-hidden rounded-xl bg-pale-cream"
                  >
                    <Picture
                      image={productImage(item.imageSlug, item.name)}
                      sizes="96px"
                      className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                    />
                  </button>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <p className="truncate font-display text-[0.95rem] font-bold">{item.name}</p>
                      <p className="font-mono text-[0.8rem] text-warm-gray">{money(item.price)}</p>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openOverlay({ kind: 'quick', productId: item.id })}
                        className="rounded-full bg-stride-black px-3.5 py-1 text-[0.72rem] font-semibold text-pure-white hover:bg-orange-ink"
                      >
                        Pick Size &amp; Add
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item)}
                        className="text-[0.72rem] font-medium text-warm-gray hover:text-orange-ink"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Modal>
  )
}
