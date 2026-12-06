import type { ReactNode } from 'react'
import { amenities } from '../data/categories.ts'
import { images } from '../data/images.ts'
import { formatPrice, formatRange, listingLabel, priceLabel, propertyById, type Property } from '../data/properties.ts'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowRight, CheckIcon, CloseIcon, CompareIcon, HeartIcon } from '../components/ui/Icons.tsx'
import { Picture } from '../components/ui/Picture.tsx'

import { scrollToSection } from '../lib/scroll.ts'
import { placeOf } from '../lib/format.ts'
import { MAX_COMPARE, useStore } from '../state/store.tsx'

type Row = { label: string; value: (p: Property) => ReactNode }

const ROWS: Row[] = [
  { label: 'Location', value: (p) => placeOf(p) },
  { label: 'Listing type', value: (p) => listingLabel[p.listingType] },
  { label: 'Property type', value: (p) => p.type },
  {
    label: 'Price',
    value: (p) => (
      <>
        <span className="num font-semibold">{formatPrice(p)}</span>
        <span className="muted block text-[0.75rem]">{priceLabel(p.listingType)}</span>
      </>
    ),
  },
  { label: 'Bedrooms', value: (p) => <span className="num">{formatRange(p.beds)}</span> },
  { label: 'Bathrooms', value: (p) => <span className="num">{formatRange(p.baths)}</span> },
  { label: 'Internal area', value: (p) => <span className="num">≈ {formatRange(p.area, ' m²')}</span> },
  { label: 'Outdoor space', value: (p) => (p.outdoor === undefined ? <span className="muted">—</span> : <span className="num">≈ {formatRange(p.outdoor, ' m²')}</span>) },
  {
    label: 'Amenities',
    value: (p) => {
      const list = amenities.filter((a) => p.amenities.includes(a.id))
      return list.length ? (
        <ul className="grid gap-1">
          {list.map((a) => (
            <li key={a.id} className="flex items-center gap-1.5">
              <CheckIcon size={14} className="shrink-0 text-slate" /> {a.label}
            </li>
          ))}
        </ul>
      ) : (
        <span className="muted">—</span>
      )
    },
  },
]

function Compare() {
  const { state, dispatch } = useStore()
  const list = state.compare.map((id) => propertyById[id]).filter(Boolean)
  const mixed = new Set(list.map((p) => p.listingType)).size > 1
  const browse = () => scrollToSection('search')

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <h3 className="display d-md inline-flex items-center gap-3">
          <CompareIcon size={22} /> Compare
          <span className="num muted text-[1rem]">
            {list.length}/{MAX_COMPARE}
          </span>
        </h3>
        {list.length > 0 && (
          <button type="button" className="text-link" onClick={() => dispatch({ type: 'clearCompare' })}>
            <span>Clear comparison</span>
          </button>
        )}
      </div>

      {list.length === 0 ? (
        <div className="mt-6 border border-dashed border-field bg-paper px-6 py-10 text-center">
          <p className="display d-sm">Nothing to compare yet.</p>
          <p className="muted mx-auto mt-2 max-w-md">Use the compare control on any residence to add up to three, side by side.</p>
          <button type="button" className="btn btn-ink mt-6" onClick={browse}>
            Browse the collection <ArrowRight className="arrow" />
          </button>
        </div>
      ) : (
        <>
          {mixed && (
            <p className="mt-5 border-l-2 border-bronze bg-paper px-4 py-3 text-[0.875rem]" role="note">
              This comparison mixes listing types. Sale prices, monthly rents and development starting prices are shown for reference only and are not equivalent.
            </p>
          )}
          {list.length < MAX_COMPARE && (
            <p className="muted mt-4 text-[0.875rem]">
              Add {MAX_COMPARE - list.length} more to complete the comparison.{' '}
              <button type="button" className="link font-semibold text-ink" onClick={browse}>
                Find residences
              </button>
            </p>
          )}

          {/* Desktop table */}
          <div className="mt-6 hidden overflow-x-auto md:block">
            <table className="w-full table-fixed border-collapse text-left text-[0.9375rem]">
              <caption className="sr-only">Comparison of {list.length} residences</caption>
              <thead>
                <tr>
                  <td className="w-44" />
                  {list.map((p) => (
                    <th key={p.id} scope="col" className="px-3 pb-4 align-top font-normal">
                      <div className="frame aspect-[4/3]">
                        <Picture image={images[p.image]} sizes="22vw" className="h-full w-full" alt="" />
                      </div>
                      <p className="ref mt-3">{p.ref}</p>
                      <p className="display d-sm mt-1">{p.name}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button type="button" className="btn btn-sm btn-line" onClick={() => dispatch({ type: 'detail', id: p.id })}>
                          View
                        </button>
                        <button type="button" className="btn btn-sm btn-line" onClick={() => dispatch({ type: 'compare', id: p.id })} aria-label={`Remove ${p.name} from comparison`}>
                          <CloseIcon size={14} /> Remove
                        </button>
                      </div>
                    </th>
                  ))}
                  {Array.from({ length: MAX_COMPARE - list.length }, (_, i) => (
                    <td key={i} className="px-3 pb-4 align-top">
                      <button type="button" onClick={browse} className="grid aspect-[4/3] w-full place-items-center border border-dashed border-field text-[0.8125rem] font-semibold text-muted hover:text-ink">
                        + Add a residence
                      </button>
                    </td>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.label} className="border-t border-line">
                    <th scope="row" className="label muted py-3 pr-3 align-top font-bold">
                      {r.label}
                    </th>
                    {list.map((p) => (
                      <td key={p.id} className="px-3 py-3 align-top">
                        {r.value(p)}
                      </td>
                    ))}
                    {Array.from({ length: MAX_COMPARE - list.length }, (_, i) => (
                      <td key={i} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked */}
          <ul className="mt-6 grid gap-4 md:hidden">
            {list.map((p) => (
              <li key={p.id} className="border border-line bg-paper p-4">
                <div className="flex gap-3">
                  <div className="frame aspect-square w-20 shrink-0">
                    <Picture image={images[p.image]} sizes="80px" className="h-full w-full" alt="" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="ref">{p.ref}</p>
                    <p className="display d-sm mt-0.5">{p.name}</p>
                  </div>
                </div>
                <dl className="mt-4 grid gap-2 text-[0.875rem]">
                  {ROWS.map((r) => (
                    <div key={r.label} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-3 border-t border-line pt-2">
                      <dt className="label muted pt-0.5">{r.label}</dt>
                      <dd>{r.value(p)}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button type="button" className="btn btn-sm btn-line" onClick={() => dispatch({ type: 'detail', id: p.id })}>
                    View
                  </button>
                  <button type="button" className="btn btn-sm btn-line" onClick={() => dispatch({ type: 'compare', id: p.id })} aria-label={`Remove ${p.name} from comparison`}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

function Saved() {
  const { state, dispatch } = useStore()
  const list = state.saved.map((id) => propertyById[id]).filter(Boolean)
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <h3 className="display d-md inline-flex items-center gap-3">
          <HeartIcon size={22} /> Saved
          <span className="num muted text-[1rem]">{list.length}</span>
        </h3>
        {list.length > 0 && (
          <button type="button" className="text-link" onClick={() => dispatch({ type: 'clearSaved' })}>
            <span>Clear saved</span>
          </button>
        )}
      </div>
      {list.length === 0 ? (
        <div className="mt-6 border border-dashed border-field bg-paper px-6 py-10 text-center">
          <p className="display d-sm">No saved residences.</p>
          <p className="muted mx-auto mt-2 max-w-sm">Tap the heart on any residence to keep it here while you explore.</p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-3">
          {list.map((p) => (
            <li key={p.id} className="flex items-center gap-3 border border-line bg-paper p-3">
              <div className="frame aspect-square w-16 shrink-0 sm:w-20">
                <Picture image={images[p.image]} sizes="80px" className="h-full w-full" alt="" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{p.name}</p>
                <p className="num muted truncate text-[0.8125rem]">
                  {formatPrice(p)} · {placeOf(p)}
                </p>
              </div>
              <div className="flex shrink-0 gap-1">
                <button type="button" className="icon-btn plain" aria-label={`View ${p.name}`} onClick={() => dispatch({ type: 'detail', id: p.id })}>
                  <ArrowRight size={16} />
                </button>
                <button type="button" className="icon-btn plain" aria-label={`Remove ${p.name} from saved`} onClick={() => dispatch({ type: 'save', id: p.id })}>
                  <CloseIcon size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="muted mt-4 text-[0.75rem]">Saved on this device only — local demo state storing residence IDs, nothing else.</p>
    </div>
  )
}

export function Shortlist() {
  return (
    <section id="shortlist" aria-labelledby="shortlist-title" className="section border-t border-line bg-limestone">
      <div className="wrap">
        <Heading
          id="shortlist-title"
          eyebrow="Your shortlist"
          title={
            <>
              Keep what <em>moves you.</em>
            </>
          }
          intro="Save residences as you explore and compare up to three side by side — specifications, space and amenities at a glance."
        />
        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Compare />
          </div>
          <div className="lg:col-span-4">
            <Saved />
          </div>
        </div>
      </div>
    </section>
  )
}
