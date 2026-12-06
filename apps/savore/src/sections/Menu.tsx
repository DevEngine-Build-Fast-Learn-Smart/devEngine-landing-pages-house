import { useDeferredValue, useId, useMemo, useState } from 'react'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowRight, CloseIcon, InfoIcon, LeafIcon, Lozenge, SearchIcon } from '../components/ui/Icons.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { signatureIds } from '../data/dishes.ts'
import { categories, dietary, filters, formatPrice, menu, type CategoryId, type FilterId, type MenuItem } from '../data/menu.ts'
import { site } from '../data/site.ts'
import { scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

type CategoryChoice = CategoryId | 'all'

const matches = (item: MenuItem, active: readonly FilterId[], query: string) => {
  for (const id of active) {
    const f = filters.find((x) => x.id === id)
    if (!f) continue
    const has = item.dietary.includes(f.marker)
    if (f.mode === 'include' ? !has : has) return false
  }
  if (!query) return true
  const hay = `${item.name} ${item.description} ${item.ingredients.join(' ')}`.toLowerCase()
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => hay.includes(word))
}

function DietTags({ item, full = false }: { item: MenuItem; full?: boolean }) {
  const markers = item.dietary
  if (!markers.length && !item.seasonal) return null
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Dietary markers">
      {item.seasonal && (
        <li className="tag tag-diet">
          <LeafIcon size={12} /> Seasonal
        </li>
      )}
      {markers.map((m) => (
        <li key={m} className={`tag ${m === 'vegetarian' || m === 'vegan' ? 'tag-diet' : ''}`}>
          {full ? (
            dietary[m].label
          ) : (
            <>
              <span aria-hidden="true">{dietary[m].short}</span>
              <span className="sr-only">{dietary[m].label}</span>
            </>
          )}
        </li>
      ))}
    </ul>
  )
}

function MenuRow({ item, index }: { item: MenuItem; index: number }) {
  const { dispatch } = useStore()
  return (
    <li className="rise-in group relative flex gap-4 border-b border-line py-5 sm:gap-5" style={cssVars({ '--i': index })}>
      <div className="frame zoom size-16 shrink-0 rounded-full sm:size-20">
        <Picture image={item.image} sizes="80px" alt="" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <h4 className="display text-[1.35rem] leading-tight sm:text-[1.5rem]">
            <button
              type="button"
              onClick={() => dispatch({ type: 'dish', id: item.id })}
              aria-haspopup="dialog"
              className="min-h-7 text-left after:absolute after:inset-0 after:content-[''] hover:text-burgundy"
            >
              {item.name}
            </button>
          </h4>
          <span aria-hidden="true" className="mb-1.5 hidden flex-1 border-b border-dotted border-grey/60 sm:block" />
          <p className="mono ml-auto shrink-0 text-[0.875rem] text-copper-ink">
            <span className="sr-only">Illustrative price </span>
            {formatPrice(item.price)}
          </p>
        </div>
        <p className="muted mt-1.5 text-[0.9375rem] leading-relaxed">{item.description}</p>
        <div className="mt-3">
          <DietTags item={item} />
        </div>
      </div>
    </li>
  )
}

export function MenuSection() {
  const [category, setCategory] = useState<CategoryChoice>('all')
  const [active, setActive] = useState<FilterId[]>([])
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query.trim())
  const searchId = useId()

  const results = useMemo(
    () => menu.filter((item) => (category === 'all' || item.category === category) && matches(item, active, deferred)),
    [category, active, deferred],
  )
  const groups = categories.map((c) => ({ ...c, items: results.filter((r) => r.category === c.id) })).filter((g) => g.items.length)
  const dirty = category !== 'all' || active.length > 0 || query !== ''
  const reset = () => {
    setCategory('all')
    setActive([])
    setQuery('')
  }
  const toggle = (id: FilterId) => setActive((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]))
  const choices: { id: CategoryChoice; label: string }[] = [{ id: 'all', label: 'All' }, ...categories]

  return (
    <section id="menu" aria-labelledby="menu-title" className="section bg-soft">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Heading
              id="menu-title"
              eyebrow="The Menu"
              title={
                <>
                  Thoughtfully composed. <em>Beautifully expressed.</em>
                </>
              }
            />
          </div>
          <p className="muted lg:col-span-5 lg:pb-2" data-reveal="">
            A seasonal à la carte selection alongside our tasting journeys. Choose a chapter, refine by dietary preference, or search for an
            ingredient. All prices are illustrative.
          </p>
        </div>

        {/* Controls */}
        <div className="mt-12 border-y border-line py-5" data-reveal="">
          <div role="group" aria-label="Menu categories" className="no-scrollbar -mx-(--gutter) flex gap-6 overflow-x-auto px-(--gutter) sm:gap-7 lg:mx-0 lg:flex-wrap lg:px-0">
            {choices.map((c) => (
              <button key={c.id} type="button" className="tab" aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center">
            <label htmlFor={searchId} className="relative block lg:w-72">
              <span className="sr-only">Search the menu</span>
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes or ingredients"
                className="field pl-10"
                autoComplete="off"
              />
            </label>
            <div role="group" aria-label="Dietary filters" className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button key={f.id} type="button" className="chip" aria-pressed={active.includes(f.id)} onClick={() => toggle(f.id)}>
                  {f.label}
                </button>
              ))}
            </div>
            <button type="button" onClick={reset} disabled={!dirty} className="text-link self-start disabled:opacity-40 lg:ml-auto lg:self-center">
              <span>Reset</span>
            </button>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {results.length} {results.length === 1 ? 'item' : 'items'} shown
        </p>

        {/* Results */}
        {results.length === 0 ? (
          <div className="py-16 text-center">
            <p className="display d-sm">Nothing on the menu matches that combination.</p>
            <p className="muted mt-2">Try removing a filter or searching for another ingredient.</p>
            <button type="button" onClick={reset} className="btn btn-line mt-6">
              Reset the menu
            </button>
          </div>
        ) : (
          <div className="mt-4 grid gap-x-16 gap-y-4 lg:grid-cols-2">
            {groups.map((g) => (
              <div key={g.id} className="pt-8">
                <h3 className="flex items-center gap-3 text-[0.75rem] font-semibold tracking-[0.22em] text-copper-ink uppercase">
                  <Lozenge size={6} className="text-copper" />
                  {g.label}
                  <span className="mono font-normal text-muted">({g.items.length})</span>
                </h3>
                <ul className="mt-2">
                  {g.items.map((item, i) => (
                    <MenuRow key={`${category}-${item.id}`} item={item} index={i} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 grid gap-6 border-t border-line pt-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="eyebrow plain">Key</h3>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem] text-muted">
              {Object.entries(dietary).map(([key, d]) => (
                <li key={key}>
                  <span className="mono mr-1.5 font-medium text-ink">{d.short}</span>
                  {d.label}
                </li>
              ))}
            </ul>
          </div>
          <p className="flex items-start gap-3 text-[0.8125rem] text-muted lg:col-span-7">
            <InfoIcon className="mt-0.5 shrink-0 text-copper-ink" />
            <span>
              {site.allergenNote} Prices shown are illustrative demonstration figures.
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}

export function Signature() {
  const { dispatch } = useStore()
  const dishes = signatureIds.map((id) => menu.find((m) => m.id === id)).filter((d): d is MenuItem => Boolean(d))
  const layout = [
    'lg:col-span-7 lg:row-span-2',
    'lg:col-span-5',
    'lg:col-span-5',
    'lg:col-span-6',
    'lg:col-span-6',
  ]
  const ratio = ['aspect-[4/5] lg:aspect-auto lg:min-h-[26rem] lg:flex-1', 'aspect-[16/11]', 'aspect-[16/11]', 'aspect-[16/10]', 'aspect-[16/10]']

  return (
    <section id="signature" aria-labelledby="signature-title" className="section on-dark bg-burgundy">
      <div className="wrap">
        <Heading
          id="signature-title"
          eyebrow="Signature Dishes"
          title={
            <>
              An expression of <em className="text-gold">flavor and form.</em>
            </>
          }
          intro="Five plates that capture the spirit of the kitchen — each one a small study in balance, texture and restraint."
        />
        <ul className="mt-14 grid gap-x-6 gap-y-12 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-y-14">
          {dishes.map((d, i) => (
            <li key={d.id} className={`group relative flex flex-col ${layout[i]}`} data-reveal="" style={cssVars({ '--reveal-delay': i % 3 })}>
              <div className={`frame zoom ${ratio[i]}`}>
                <Picture image={d.image} sizes={i === 0 ? '(min-width: 1024px) 56vw, 92vw' : '(min-width: 1024px) 42vw, 92vw'} className={i === 0 ? 'lg:absolute lg:inset-0' : ''} />
                <span className="mono absolute top-4 left-4 bg-wine/80 px-2.5 py-1 text-[0.75rem] text-gold backdrop-blur-sm">0{i + 1}</span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <h3 className={`display ${i === 0 ? 'd-md' : 'd-sm'}`}>
                    <button
                      type="button"
                      onClick={() => dispatch({ type: 'dish', id: d.id })}
                      aria-haspopup="dialog"
                      className="min-h-7 text-left after:absolute after:inset-0 after:content-['']"
                    >
                      {d.name}
                    </button>
                  </h3>
                  <p className="muted mt-2 max-w-md text-[0.9375rem]">{d.description}</p>
                </div>
                <span aria-hidden="true" className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-line-dark transition-colors group-hover:border-gold group-hover:text-gold">
                  <ArrowRight />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function DishDialog() {
  const { state, dispatch } = useStore()
  // Keep the last dish rendered while the dialog plays its exit animation.
  const [lastId, setLastId] = useState(state.dishId)
  if (state.dishId && state.dishId !== lastId) setLastId(state.dishId)
  const item = menu.find((m) => m.id === lastId)
  const [shown, setShown] = useState<{ id: string | null; second: boolean }>({ id: null, second: false })
  const second = shown.id === lastId && shown.second
  const close = () => dispatch({ type: 'dish', id: null })
  const category = categories.find((c) => c.id === item?.category)

  return (
    <Modal open={Boolean(state.dishId)} onClose={close} labelledBy="dish-title" className="is-scroll">
      {item && (
        <div className="dialog-center">
          <article className="dialog-card relative grid w-full max-w-5xl overflow-hidden bg-soft md:grid-cols-2">
            <div className="relative bg-charcoal">
              <div className="frame dark aspect-[4/3] rounded-none! md:aspect-auto md:h-full md:min-h-[32rem]">
                <Picture key={second ? 'b' : 'a'} image={second && item.secondImage ? item.secondImage : item.image} sizes="(min-width: 768px) 32rem, 100vw" className="swap-in" />
              </div>
              {item.secondImage && (
                <div className="absolute bottom-4 left-4 flex gap-2" role="group" aria-label="Photos">
                  {[item.image, item.secondImage].map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setShown({ id: item.id, second: i === 1 })}
                      aria-pressed={second === (i === 1)}
                      aria-label={`Photo ${i + 1} of 2`}
                      className="frame size-14 border-2 border-transparent opacity-70 transition aria-pressed:border-ivory aria-pressed:opacity-100"
                    >
                      <Picture image={img} sizes="56px" alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-col p-6 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <p className="eyebrow">{category?.label}</p>
                <button type="button" onClick={close} className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center hover:text-burgundy" aria-label="Close dish details">
                  <CloseIcon />
                </button>
              </div>
              <h2 id="dish-title" className="display d-md mt-3">
                {item.name}
              </h2>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="mono text-[1rem] text-copper-ink">{formatPrice(item.price)}</span>
                <span className="text-[0.75rem] text-muted">Illustrative demo price</span>
              </p>
              <p className="mt-5 text-[1.0625rem]">{item.description}</p>
              <p className="muted mt-3 text-[0.9375rem]">{item.story}</p>

              <h3 className="field-label mt-7">Ingredients</h3>
              <ul className="flex flex-wrap gap-x-2 gap-y-1 text-[0.9375rem]">
                {item.ingredients.map((ing, i) => (
                  <li key={ing}>
                    {ing}
                    {i < item.ingredients.length - 1 && <span aria-hidden="true" className="ml-2 text-copper">·</span>}
                  </li>
                ))}
              </ul>

              <h3 className="field-label mt-6">Dietary &amp; allergens</h3>
              <DietTags item={item} full />
              <p className="mt-3 text-[0.875rem]">
                <span className="font-semibold">Allergens (illustrative): </span>
                {item.allergens.length ? item.allergens.join(', ') : 'None of the major allergens listed for this example.'}
              </p>
              <p className="mt-5 flex items-start gap-2.5 border-t border-line pt-5 text-[0.8125rem] text-muted">
                <InfoIcon className="mt-0.5 shrink-0 text-copper-ink" />
                {site.allergenNote}
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-7">
                <button
                  type="button"
                  className="btn btn-wine"
                  onClick={() => {
                    close()
                    if (item.category === 'journey') dispatch({ type: 'preset', experience: 'tasting' })
                    window.setTimeout(() => scrollToSection('reservation'), 360)
                  }}
                >
                  Reserve an Experience
                </button>
                <button type="button" className="btn btn-line" onClick={close}>
                  Back to menu
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </Modal>
  )
}
