import { destinationById } from '../../data/destinations.ts'
import { images } from '../../data/images.ts'
import type { Property } from '../../data/properties.ts'
import { formatPrice } from '../../lib/catalog.ts'
import { Picture } from '../ui/Picture.tsx'

interface StayCardProps {
  property: Property
  variant?: 'feature' | 'tall' | 'standard'
  onOpen: (id: string) => void
}

const RATIO = { feature: 'aspect-[16/10]', tall: 'aspect-[4/5]', standard: 'aspect-[5/4]' }

export function StayCard({ property: p, variant = 'standard', onOpen }: StayCardProps) {
  const d = destinationById(p.destinationId)
  const titleId = `stay-${p.id}-title`
  return (
    <article className="stay-card group relative flex h-full flex-col" aria-labelledby={titleId}>
      <div className={`stay-img media grade ${RATIO[variant]}`}>
        <Picture image={images[p.images[0].key]} alt="" sizes={variant === 'feature' ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw'} className="main-img absolute inset-0 size-full object-cover" />
        <Picture image={images[p.images[1].key]} alt="" sizes="(min-width: 1024px) 30vw, 50vw" className="alt-img absolute inset-0 size-full object-cover" />
        <span className="demo-tag absolute top-4 left-4 bg-ivory/90 px-2.5 py-1.5 text-charcoal">{p.status}</span>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <p className="coord text-muted">
          {d?.name} · {p.country}
        </p>
        <h3 id={titleId} className={`display mt-2 leading-tight ${variant === 'feature' ? 'd-md' : 'text-[1.6rem]'}`}>
          <span className="stay-title">{p.name}</span>
        </h3>
        <p className="meta mt-2 text-muted">
          {p.accommodation} · Up to {p.maxGuests} guests
        </p>
        <p className="mt-3 max-w-xl text-charcoal/90">{p.shortDescription}</p>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1" aria-label="Signature amenities">
          {p.amenities.slice(0, 3).map((a) => (
            <li key={a} className="meta flex items-center gap-2 text-sage-ink">
              <span aria-hidden="true" className="size-1 rounded-full bg-gold" />
              {a}
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="min-h-6 flex-1" />
        <div className="flex items-end justify-between gap-4 border-t border-stone pt-4">
          <p>
            <span className="meta block text-muted">From</span>
            <span className="price text-[1.5rem] leading-none">{formatPrice(p.priceFrom)}</span>
            <span className="meta text-muted"> / night</span>
            <span className="block text-[0.6875rem] tracking-[0.08em] text-muted">Illustrative rate</span>
          </p>
          {/* Stretched control: the whole card opens the property, the button stays the accessible target. */}
          <button
            type="button"
            onClick={() => onOpen(p.id)}
            className="action after:absolute after:inset-0 after:content-['']"
            aria-label={`Explore ${p.name}`}
          >
            Explore <span aria-hidden="true" className="arrow">→</span>
          </button>
        </div>
      </div>
    </article>
  )
}
