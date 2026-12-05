import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { destinationById } from '../../data/destinations.ts'
import { images } from '../../data/images.ts'
import { properties, propertyById } from '../../data/properties.ts'
import { requestStay } from '../../lib/actions.ts'
import { formatPrice } from '../../lib/catalog.ts'
import { useStore } from '../../state/store.tsx'
import { ArrowLeft, ArrowRight, BedIcon, CheckIcon, CloseIcon, GuestsIcon, PinIcon } from '../ui/Icons.tsx'
import { Modal } from '../ui/Modal.tsx'
import { Picture } from '../ui/Picture.tsx'

const HASH_PREFIX = '#stay/'

/** Accessible property detail panel. Open state is mirrored to `#stay/<id>` so a refresh or shared link reopens it. */
export function PropertyPanel() {
  const { state, dispatch } = useStore()
  const id = state.propertyId
  // Keep the last property rendered while the panel animates closed.
  const [shown, setShown] = useState(id ?? properties[0].id)
  const [slide, setSlide] = useState(0)
  if (id && id !== shown) {
    setShown(id)
    setSlide(0)
  }
  const p = propertyById(id ?? shown) ?? properties[0]
  const d = destinationById(p.destinationId)
  const panelRef = useRef<HTMLDivElement>(null)

  // Mirror the open property into the URL hash without adding history entries.
  // Only clear the hash on an open → closed transition, so a shared `#stay/<id>` link survives first mount.
  const wasOpen = useRef(false)
  useEffect(() => {
    if (id) {
      wasOpen.current = true
      history.replaceState(null, '', `${HASH_PREFIX}${id}`)
      panelRef.current?.closest('dialog')?.scrollTo({ top: 0 })
    } else if (wasOpen.current) {
      wasOpen.current = false
      if (window.location.hash.startsWith(HASH_PREFIX)) history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }, [id])

  const total = p.images.length
  const go = (delta: number) => setSlide((s) => (s + delta + total) % total)
  const onGalleryKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    }
  }
  const index = properties.indexOf(p)
  const next = properties[(index + 1) % properties.length]
  const close = () => dispatch({ type: 'open-property', id: null })

  return (
    <Modal open={id !== null} onClose={close} labelledBy="panel-title" className="is-scroll">
      <div ref={panelRef} className="panel-right bg-ivory">
        <div className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b border-sand bg-ivory/95 px-5 backdrop-blur sm:px-8">
          <p className="coord truncate text-muted">
            {d?.name}
            {d && !d.name.includes(p.country) && ` · ${p.country}`} <span className="hidden sm:inline">· {d?.coordinates}</span>
          </p>
          <button type="button" onClick={close} className="flex size-11 shrink-0 items-center justify-center" aria-label="Close property details">
            <CloseIcon />
          </button>
        </div>

        {/* Gallery */}
        <section aria-roledescription="carousel" aria-label={`${p.name} gallery`} onKeyDown={onGalleryKey} className="relative">
          <div className="media grade aspect-[4/3] sm:aspect-[16/10]">
            {p.images.map((im, i) => (
              <div
                key={im.key}
                className={`absolute inset-0 transition-opacity duration-700 ${i === slide ? 'opacity-100' : 'opacity-0'}`}
                aria-hidden={i !== slide}
              >
                <Picture image={images[im.key]} alt={images[im.key].alt} sizes="(min-width: 1024px) 64rem, 100vw" priority={i === 0 && id !== null} className="size-full object-cover" />
              </div>
            ))}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-[linear-gradient(to_top,rgba(10,25,29,0.7),transparent)] p-4 pt-16 text-ivory sm:p-6">
              <p className="text-[0.875rem]" aria-live="polite">
                <span className="coord mr-3 text-pearl">
                  {slide + 1} / {total}
                </span>
                {p.images[slide].caption}
              </p>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} className="flex size-11 items-center justify-center rounded-full border border-ivory/50 hover:bg-ivory hover:text-ocean" aria-label="Previous image">
                  <ArrowLeft size={18} />
                </button>
                <button type="button" onClick={() => go(1)} className="flex size-11 items-center justify-center rounded-full border border-ivory/50 hover:bg-ivory hover:text-ocean" aria-label="Next image">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 px-5 pt-2 sm:px-8">
            {p.images.map((im, i) => (
              <button
                key={im.key}
                type="button"
                onClick={() => setSlide(i)}
                aria-label={`Show image ${i + 1}: ${im.caption}`}
                aria-current={i === slide ? 'true' : undefined}
                className={`media grade aspect-[16/9] ring-offset-2 ring-offset-ivory transition ${i === slide ? 'ring-2 ring-ocean' : 'opacity-70 hover:opacity-100'}`}
              >
                <Picture image={images[im.key]} alt="" sizes="20vw" className="size-full object-cover" />
              </button>
            ))}
          </div>
        </section>

        <div className="grid gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_18rem]">
          <div>
            <p className="demo-tag text-gold-ink">{p.status} · AEROLUX Collection</p>
            <h2 id="panel-title" className="display d-lg mt-3">
              {p.name}
            </h2>
            <p className="meta mt-3 flex flex-wrap gap-x-5 gap-y-1 text-muted">
              <span className="inline-flex items-center gap-1.5">
                <PinIcon size={16} /> {d?.name}, {p.region}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BedIcon size={16} /> {p.accommodation}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GuestsIcon size={16} /> Up to {p.maxGuests} guests
              </span>
            </p>
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed">
              {p.description.map((para) => (
                <p key={para.slice(0, 20)}>{para}</p>
              ))}
            </div>

            <h3 className="eyebrow mt-10 text-gold-ink">Highlights</h3>
            <ul className="mt-4 divide-y divide-sand border-y border-sand">
              {p.highlights.map((h) => (
                <li key={h} className="display py-3 text-[1.15rem]">
                  {h}
                </li>
              ))}
            </ul>

            <h3 className="eyebrow mt-10 text-gold-ink">Amenities</h3>
            <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {p.amenities.map((a) => (
                <li key={a} className="flex items-center gap-3">
                  <CheckIcon size={18} className="text-sage-ink" />
                  {a}
                </li>
              ))}
            </ul>

            <h3 className="eyebrow mt-10 text-gold-ink">Accommodation &amp; design</h3>
            <dl className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {[
                ['Category', p.category],
                ['Rooms', p.rooms],
                ['Guests', `Up to ${p.maxGuests} per villa or suite`],
                ['Arrival', `${p.checkIn} · ${p.checkOut} (sample)`],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-sand py-3">
                  <dt className="meta text-muted">{k}</dt>
                  <dd className="mt-0.5">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-muted">{p.architecture}</p>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-stone bg-white p-6">
              <p className="meta text-muted">From</p>
              <p className="price mt-1 text-[2.25rem] leading-none">
                {formatPrice(p.priceFrom)}
                <span className="meta font-sans text-muted"> / night</span>
              </p>
              <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted">
                Illustrative sample rate for a demonstration. There is no live pricing, inventory or availability.
              </p>
              <button type="button" className="btn btn-ocean mt-6 w-full" onClick={() => requestStay(dispatch, { propertyId: p.id, destinationId: p.destinationId }, true)}>
                Request this stay
              </button>
              <p className="mt-3 text-center text-[0.75rem] text-muted">Opens the inquiry form with this property selected.</p>
            </div>
            <button type="button" onClick={() => dispatch({ type: 'open-property', id: next.id })} className="group mt-6 block w-full border-t border-stone pt-4 text-left">
              <span className="eyebrow text-muted">Next stay →</span>
              <span className="display mt-1 block text-[1.25rem]">
                <span className="link">{next.name}</span>
              </span>
            </button>
          </aside>
        </div>
      </div>
    </Modal>
  )
}
