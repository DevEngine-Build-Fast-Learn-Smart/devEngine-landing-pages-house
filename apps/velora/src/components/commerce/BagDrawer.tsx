import { images } from '../../data/images.ts'
import { MAX_QTY } from '../../lib/bag.ts'
import { formatPrice } from '../../lib/money.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { useStore } from '../../state/store.tsx'
import { Drawer } from '../ui/Drawer.tsx'
import { MinusIcon, PlusIcon } from '../ui/Icons.tsx'
import { Picture } from '../ui/Picture.tsx'

/** Shopping bag drawer + honest checkout notice (no payment or order system exists). */
export function BagDrawer() {
  const { panel, lines, count, subtotal, dispatch, openPanel } = useStore()
  const open = panel === 'bag' || panel === 'checkout'
  const checkout = panel === 'checkout'
  const close = () => openPanel(null)

  const footer =
    lines.length === 0 ? undefined : checkout ? (
      <button type="button" className="btn btn-line w-full" onClick={() => openPanel('bag')}>
        Return to bag
      </button>
    ) : (
      <div>
        <div className="flex items-baseline justify-between">
          <span className="caps">Subtotal</span>
          <span className="price text-lg">{formatPrice(subtotal)}</span>
        </div>
        <p className="demo-tag mt-1">Illustrative demo total — no payment, shipping or tax is calculated.</p>
        <div className="mt-4 grid gap-2">
          <button type="button" className="btn btn-ink w-full" onClick={() => openPanel('checkout')}>
            Checkout
          </button>
          <button type="button" className="btn btn-line w-full" onClick={close}>
            Continue shopping
          </button>
        </div>
      </div>
    )

  return (
    <Drawer open={open} onClose={close} title={checkout ? 'Checkout' : `Shopping bag (${count})`} footer={footer}>
      {checkout ? (
        <div className="px-5 py-10 sm:px-7" role="status">
          <p className="caps text-oxblood">Storefront preview</p>
          <p className="display-md mt-4">This is a storefront preview.</p>
          <p className="mt-4 text-muted">
            Checkout and payment processing are not connected. VELORA is a DevEngine design demonstration — no order has
            been placed and nothing has been charged.
          </p>
        </div>
      ) : lines.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center px-8 py-16 text-center">
          <p className="display-md">Your bag is empty.</p>
          <p className="mt-3 text-muted">Pieces you add will appear here.</p>
          <button
            type="button"
            className="btn btn-ink mt-8"
            onClick={() => {
              close()
              window.setTimeout(() => scrollToSection('new-season'), 360)
            }}
          >
            Discover the new season
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-stone px-5 sm:px-7">
          {lines.map((line) => (
            <li key={line.key} className="flex gap-4 py-5">
              <div className="media grade aspect-[3/4] w-20 shrink-0 sm:w-24">
                <Picture image={images[line.product.images[0]]} sizes="96px" alt={line.product.name} />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[0.9375rem] leading-snug">{line.product.name}</h3>
                  <p className="price shrink-0 text-[0.9375rem]">{formatPrice(line.lineTotal)}</p>
                </div>
                <dl className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-2 text-[0.8125rem] text-muted">
                  <dt>Colour</dt>
                  <dd>{line.colorName}</dd>
                  <dt>Size</dt>
                  <dd>{line.size}</dd>
                  <dt>Price</dt>
                  <dd className="price">{formatPrice(line.product.price)}</dd>
                </dl>
                <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                  <div className="flex items-center border border-stone" role="group" aria-label={`Quantity of ${line.product.name}`}>
                    <button
                      type="button"
                      className="icon-btn size-10"
                      disabled={line.quantity <= 1}
                      onClick={() => dispatch({ type: 'setQty', key: line.key, quantity: line.quantity - 1 })}
                      aria-label={`Decrease quantity of ${line.product.name}`}
                    >
                      <MinusIcon size={14} />
                    </button>
                    <output className="price w-7 text-center text-sm" aria-live="polite">
                      {line.quantity}
                    </output>
                    <button
                      type="button"
                      className="icon-btn size-10"
                      disabled={line.quantity >= MAX_QTY}
                      onClick={() => dispatch({ type: 'setQty', key: line.key, quantity: line.quantity + 1 })}
                      aria-label={`Increase quantity of ${line.product.name}`}
                    >
                      <PlusIcon size={14} />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="link-under min-h-10 px-1 text-[0.8125rem] text-muted hover:text-ink"
                    onClick={() => dispatch({ type: 'remove', key: line.key })}
                    aria-label={`Remove ${line.product.name} (${line.colorName}, ${line.size})`}
                  >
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
