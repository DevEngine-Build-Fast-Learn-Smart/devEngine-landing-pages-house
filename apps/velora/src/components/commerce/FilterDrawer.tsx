import { allColors, allSizes } from '../../data/products.ts'
import { priceBands, type ShopFilters } from '../../lib/catalog.ts'
import { useStore } from '../../state/store.tsx'
import { Drawer } from '../ui/Drawer.tsx'

const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

/** Size / colour / price filters. Bottom sheet on phones, side drawer from 640px. Filters apply live. */
export function FilterDrawer() {
  const { panel, filters, results, dispatch, openPanel } = useStore()
  const set = (patch: Partial<ShopFilters>) => dispatch({ type: 'filters', patch })

  return (
    <Drawer
      open={panel === 'filters'}
      onClose={() => openPanel(null)}
      title="Filter"
      variant="sheet"
      footer={
        <div className="grid grid-cols-2 gap-2">
          <button type="button" className="btn btn-line" onClick={() => set({ sizes: [], colors: [], price: null })}>
            Clear
          </button>
          <button type="button" className="btn btn-ink" onClick={() => openPanel(null)}>
            Show {results.length} {results.length === 1 ? 'piece' : 'pieces'}
          </button>
        </div>
      }
    >
      <div className="grid gap-9 px-5 py-7 sm:px-7">
        <fieldset>
          <legend className="caps">Size</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {allSizes.map((s) => (
              <button key={s} type="button" className="chip normal-case tracking-normal" aria-pressed={filters.sizes.includes(s)} onClick={() => set({ sizes: toggle(filters.sizes, s) })}>
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="caps">Colour</legend>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {allColors.map((c) => (
              <button key={c.id} type="button" className="chip justify-start normal-case tracking-normal" aria-pressed={filters.colors.includes(c.id)} onClick={() => set({ colors: toggle(filters.colors, c.id) })}>
                <span aria-hidden="true" className="size-3.5 rounded-full ring-1 ring-stone" style={{ background: c.hex }} />
                {c.name}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="caps">Price</legend>
          <div className="mt-4 grid gap-2">
            {priceBands.map((b) => (
              <button key={b.id} type="button" className="chip justify-start normal-case tracking-normal" aria-pressed={filters.price === b.id} onClick={() => set({ price: filters.price === b.id ? null : b.id })}>
                {b.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </Drawer>
  )
}
