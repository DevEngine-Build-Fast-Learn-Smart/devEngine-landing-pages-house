import { useState } from 'react'
import { destinations } from '../../data/destinations.ts'
import { images } from '../../data/images.ts'
import { properties } from '../../data/properties.ts'
import { closeDelay, exploreDestination } from '../../lib/actions.ts'
import { formatPrice, matchesQuery } from '../../lib/catalog.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { useStore } from '../../state/store.tsx'
import { CloseIcon, SearchIcon } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'
import { Picture } from '../ui/Picture.tsx'

const SUGGESTIONS = ['Maldives', 'Italy', 'Kyoto', 'Boutique', 'Lodge']

/** Search the local collection by property name, destination, country, region or category. */
export function SearchDialog() {
  const { state, dispatch } = useStore()
  const [query, setQuery] = useState('')
  const close = () => dispatch({ type: 'search', open: false })

  const q = query.trim().toLowerCase()
  const stayResults = q ? properties.filter((p) => matchesQuery(p, query)) : []
  const destResults = q
    ? destinations.filter((d) => [d.name, d.country, d.region].some((t) => t.toLowerCase().includes(q)))
    : []

  const showAllInStays = () => {
    dispatch({ type: 'filter', patch: { query } })
    close()
    window.setTimeout(() => scrollToSection('stays'), closeDelay)
  }

  return (
    <Modal open={state.searchOpen} onClose={close} labelledBy="search-title" className="is-scroll">
      <div className="panel-fade min-h-full bg-ivory/[0.985] text-charcoal">
        <div className="wrap max-w-5xl py-6 sm:py-10">
          <div className="flex items-center justify-between">
            <h2 id="search-title" className="eyebrow text-gold-ink">
              Search the collection
            </h2>
            <button type="button" onClick={close} className="flex size-11 items-center justify-center" aria-label="Close search">
              <CloseIcon />
            </button>
          </div>

          <form
            role="search"
            className="mt-6 flex items-center gap-3 border-b border-charcoal pb-3"
            onSubmit={(event) => {
              event.preventDefault()
              if (q) showAllInStays()
            }}
          >
            <SearchIcon size={24} className="shrink-0 text-muted" />
            <label htmlFor="site-search" className="sr-only">
              Search by property, destination, country or style
            </label>
            <input
              id="site-search"
              type="search"
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                // In a search field Chrome uses Escape to clear the text and swallows the dialog's cancel event.
                if (event.key === 'Escape') {
                  event.preventDefault()
                  close()
                }
              }}
              placeholder="Where would you like to go?"
              autoComplete="off"
              className="display d-md w-full min-w-0 bg-transparent placeholder:text-muted/70 focus:outline-none"
            />
          </form>

          {!q && (
            <div className="mt-8">
              <p className="eyebrow text-muted">Try</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div aria-live="polite" className="mt-8">
            {q && (
              <p className="meta text-muted">
                {stayResults.length} {stayResults.length === 1 ? 'stay' : 'stays'} · {destResults.length}{' '}
                {destResults.length === 1 ? 'destination' : 'destinations'}
              </p>
            )}
          </div>

          {q && stayResults.length === 0 && destResults.length === 0 && (
            <div className="mt-6 border-t border-sand pt-8">
              <p className="display d-sm">Nothing in the collection matches “{query}”.</p>
              <p className="mt-2 text-muted">Try a destination, a country or a style such as “island” or “lodge”.</p>
              <button type="button" className="btn btn-line mt-6" onClick={() => setQuery('')}>
                Clear search
              </button>
            </div>
          )}

          {destResults.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {destResults.map((d) => (
                <li key={d.id}>
                  <button
                    type="button"
                    className="chip"
                    onClick={() => {
                      close()
                      exploreDestination(dispatch, d.id, 'destinations', closeDelay)
                    }}
                  >
                    {d.name} · {d.country}
                  </button>
                </li>
              ))}
            </ul>
          )}

          {stayResults.length > 0 && (
            <ul className="mt-6 divide-y divide-sand border-y border-sand">
              {stayResults.map((p) => {
                const d = destinations.find((x) => x.id === p.destinationId)
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => {
                        close()
                        window.setTimeout(() => dispatch({ type: 'open-property', id: p.id }), closeDelay)
                      }}
                      className="group grid w-full grid-cols-[4.5rem_1fr] items-center gap-4 py-4 text-left sm:grid-cols-[6rem_1fr_auto]"
                    >
                      <span className="media grade block aspect-[4/3]">
                        <Picture image={images[p.images[0].key]} alt="" sizes="6rem" />
                      </span>
                      <span>
                        <span className="display block text-[1.25rem] leading-tight">
                          <span className="link">{p.name}</span>
                        </span>
                        <span className="meta mt-1 block text-muted">
                          {d?.name}, {p.country} · {p.category}
                        </span>
                      </span>
                      <span className="meta col-start-2 text-muted sm:col-start-auto sm:text-right">
                        from {formatPrice(p.priceFrom)} <span className="sr-only">per night, illustrative</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          {stayResults.length > 0 && (
            <button type="button" className="btn btn-ocean mt-8" onClick={showAllInStays}>
              Show these in Stays <span aria-hidden="true" className="arrow">→</span>
            </button>
          )}
        </div>
      </div>
    </Modal>
  )
}
