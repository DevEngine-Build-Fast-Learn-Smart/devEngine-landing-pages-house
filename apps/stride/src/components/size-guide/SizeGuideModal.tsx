import { ILLUSTRATIVE_SIZE_GUIDE } from '../../data/catalog.ts'
import { useStore } from '../../hooks/useStore.tsx'
import { Icon } from '../ui/Icon.tsx'
import { Modal } from '../ui/Modal.tsx'

export function SizeGuideModal() {
  const { overlay, closeOverlay, openOverlay } = useStore()
  const open = overlay?.kind === 'size-guide'
  const returnProductId = overlay?.kind === 'size-guide' ? overlay.returnProductId : undefined

  const handleClose = () => {
    if (returnProductId) {
      openOverlay({ kind: 'quick', productId: returnProductId })
    } else {
      closeOverlay()
    }
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      labelledBy="stride-size-guide-title"
      className="m-auto w-[min(95vw,38rem)] overflow-hidden rounded-3xl border border-light-gray bg-pure-white p-6 text-stride-black"
    >
      <div className="flex items-start justify-between gap-4 border-b border-light-gray pb-4">
        <div>
          <p className="spec-label text-orange-ink">Illustrative Footwear Reference</p>
          <h2 id="stride-size-guide-title" className="mt-1 font-display text-[1.45rem] font-extrabold">
            STRIDE Size &amp; Fit Guide
          </h2>
        </div>
        <button
          type="button"
          aria-label="Close size guide"
          onClick={handleClose}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-light-gray hover:border-stride-black"
        >
          <Icon.Close size={15} />
        </button>
      </div>

      <p className="mt-3 text-[0.82rem] leading-relaxed text-warm-gray">
        These foot-length numbers are illustrative sample references aligned to standard UK/EU conversion charts. Fit
        can vary across knitted runners, flat trainers, and rigid court cupsoles—measure both feet at the end of the day.
      </p>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-light-gray">
        <table className="w-full text-left text-[0.8rem]">
          <thead className="bg-pale-cream font-mono text-[0.72rem] uppercase text-stride-black">
            <tr>
              <th className="px-3.5 py-2.5">UK Size</th>
              <th className="px-3.5 py-2.5">EU Eqv.</th>
              <th className="px-3.5 py-2.5">Foot Length</th>
              <th className="px-3.5 py-2.5">Model Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-gray">
            {ILLUSTRATIVE_SIZE_GUIDE.map((row) => (
              <tr key={row.uk} className="bg-pure-white">
                <td className="px-3.5 py-2.5 font-mono font-semibold text-stride-black">{row.uk}</td>
                <td className="px-3.5 py-2.5 font-mono text-warm-gray">{row.eu}</td>
                <td className="px-3.5 py-2.5 font-mono font-semibold text-orange-ink">{row.footCm}</td>
                <td className="px-3.5 py-2.5 text-warm-gray">{row.fitTip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 rounded-2xl bg-off-white p-4 text-[0.78rem] text-warm-gray">
        <p className="font-semibold text-stride-black">How to measure at home:</p>
        <ol className="mt-1.5 list-inside list-decimal space-y-1">
          <li>Stand lightly on a blank sheet of paper with your heel resting gently against a flat wall.</li>
          <li>Mark the tip of your longest toe on the paper for both left and right feet.</li>
          <li>Measure heel-to-mark in centimeters and match the larger measurement against the chart above.</li>
        </ol>
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={handleClose}
          className="stride-btn rounded-full bg-stride-black px-5 py-2 text-[0.8rem] font-semibold text-pure-white hover:bg-orange-ink"
        >
          {returnProductId ? 'Back to Sneaker' : 'Close Size Guide'}
        </button>
      </div>
    </Modal>
  )
}
