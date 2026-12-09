import { useState } from 'react'
import { money, sneakers } from '../../data/catalog.ts'
import { productImage } from '../../data/images.ts'
import { useStore } from '../../hooks/useStore.tsx'
import { Icon } from '../ui/Icon.tsx'
import { Modal } from '../ui/Modal.tsx'
import { Picture } from '../ui/Picture.tsx'

const SUGGESTED_TAGS = ['Lifestyle', 'Running', 'Court', 'White', 'Knit', 'Training']

export function SearchOverlay() {
  const { overlay, closeOverlay, openOverlay } = useStore()
  const [query, setQuery] = useState('')
  const open = overlay?.kind === 'search'

  const q = query.trim().toLowerCase()
  const results = q
    ? sneakers.filter((s) =>
        `${s.name} ${s.collection} ${s.category} ${s.shortDescription} ${s.material} ${s.tags.join(' ')}`
          .toLowerCase()
          .includes(q),
      )
    : []

  return (
    <Modal
      open={open}
      onClose={closeOverlay}
      labelledBy="stride-search-title"
      className="m-auto w-[min(95vw,42rem)] overflow-hidden rounded-3xl border border-light-gray bg-pure-white p-0 text-stride-black"
    >
      <div className="flex items-center gap-3 border-b border-light-gray px-5 py-4">
        <Icon.Search size={18} className="shrink-0 text-orange-ink" />
        <label htmlFor="stride-search-input" id="stride-search-title" className="sr-only">
          Search STRIDE sneakers
        </label>
        <input
          id="stride-search-input"
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search STRIDE PACE, court, knit, training..."
          className="min-w-0 flex-1 bg-transparent text-[0.95rem] text-stride-black outline-none placeholder:text-warm-gray"
        />
        <button
          type="button"
          aria-label="Close search"
          onClick={closeOverlay}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-light-gray hover:border-stride-black"
        >
          <Icon.Close size={15} />
        </button>
      </div>

      <div className="max-h-[65dvh] overflow-y-auto p-5">
        {!q ? (
          <div>
            <p className="spec-label text-warm-gray">Popular Searches</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTED_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuery(tag)}
                  className="rounded-full border border-light-gray bg-off-white px-3.5 py-1.5 text-[0.78rem] font-semibold text-stride-black hover:border-stride-black"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        ) : results.length === 0 ? (
          <div className="py-6 text-center">
            <p className="font-display text-[1.05rem] font-bold">No sneakers found for &ldquo;{query}&rdquo;.</p>
            <p className="mt-1 text-[0.8rem] text-warm-gray">Try searching by collection (`Running`, `Court`) or material (`Knit`, `Canvas`).</p>
          </div>
        ) : (
          <ul className="divide-y divide-light-gray">
            {results.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-2.5">
                <button
                  type="button"
                  onClick={() => openOverlay({ kind: 'quick', productId: item.id })}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left hover:text-orange-ink"
                >
                  <Picture
                    image={productImage(item.imageSlug, item.name)}
                    sizes="72px"
                    className="block h-12 w-16 shrink-0 overflow-hidden rounded-xl bg-pale-cream [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-display text-[0.95rem] font-bold">{item.name}</p>
                    <p className="text-[0.74rem] text-warm-gray">{item.category}</p>
                  </div>
                </button>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-mono text-[0.86rem] font-semibold">{money(item.price)}</span>
                  <button
                    type="button"
                    onClick={() => openOverlay({ kind: 'quick', productId: item.id })}
                    className="rounded-full bg-stride-black px-3.5 py-1.5 text-[0.72rem] font-semibold text-pure-white hover:bg-orange-ink"
                  >
                    Quick View
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Modal>
  )
}
