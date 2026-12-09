import { useStore } from '../../hooks/useStore.tsx'
import { CartDrawer } from '../cart/CartDrawer.tsx'
import { CheckoutModal } from '../checkout/CheckoutModal.tsx'
import { QuickViewModal } from '../quick-view/QuickViewModal.tsx'
import { SearchOverlay } from '../search/SearchOverlay.tsx'
import { SizeGuideModal } from '../size-guide/SizeGuideModal.tsx'
import { Icon } from '../ui/Icon.tsx'
import { WishlistDrawer } from '../wishlist/WishlistDrawer.tsx'

export function StoreOverlays() {
  const { toast } = useStore()

  return (
    <>
      <QuickViewModal />
      <SizeGuideModal />
      <SearchOverlay />
      <WishlistDrawer />
      <CartDrawer />
      <CheckoutModal />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-stride-black px-4 py-3 text-[0.8rem] font-semibold text-pure-white shadow-2xl"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-electric-orange text-stride-black">
            <Icon.Check size={12} />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </>
  )
}
