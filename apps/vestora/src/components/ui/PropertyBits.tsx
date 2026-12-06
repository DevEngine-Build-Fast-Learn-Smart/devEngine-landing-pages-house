import { label, statuses } from '../../data/categories.ts'
import { formatPrice, formatRange, priceLabel, type Property } from '../../data/properties.ts'
import { MAX_COMPARE, useStore } from '../../state/store.tsx'
import { AreaIcon, BathIcon, BedIcon, CompareIcon, HeartIcon } from './Icons.tsx'

/** Beds · baths · area, with icons and tabular numerals. Screen readers get full words. */
export function Specs({ p, className = '', size = 'md' }: { p: Property; className?: string; size?: 'sm' | 'md' }) {
  const icon = size === 'sm' ? 15 : 17
  const items = [
    { icon: <BedIcon size={icon} />, value: formatRange(p.beds), sr: 'bedrooms' },
    { icon: <BathIcon size={icon} />, value: formatRange(p.baths), sr: 'bathrooms' },
    { icon: <AreaIcon size={icon} />, value: formatRange(p.area, ' m²'), sr: 'approximate internal area' },
  ]
  return (
    <ul className={`num flex flex-wrap items-center gap-x-4 gap-y-1 ${size === 'sm' ? 'text-[0.8125rem]' : 'text-[0.875rem]'} ${className}`}>
      {items.map((it) => (
        <li key={it.sr} className="inline-flex items-center gap-1.5">
          <span className="muted">{it.icon}</span>
          {it.value}
          <span className="sr-only"> {it.sr}</span>
        </li>
      ))}
    </ul>
  )
}

export function Price({ p, className = '' }: { p: Property; className?: string }) {
  return (
    <p className={className}>
      <span className="sr-only">{priceLabel(p.listingType)}: </span>
      <span className="num">{formatPrice(p)}</span>
    </p>
  )
}

export function StatusTag({ p }: { p: Property }) {
  const s = label(statuses, p.status)
  return <span className={`tag ${p.status === 'private' ? 'tag-ink' : p.status === 'concept' || p.status === 'new' ? 'tag-sage' : ''}`}>{s}</span>
}

/** Save + compare toggles. `tone="plain"` for light surfaces without an image behind. */
export function ShortlistToggles({ p, tone = 'float', className = '' }: { p: Property; tone?: 'float' | 'plain'; className?: string }) {
  const { state, dispatch } = useStore()
  const saved = state.saved.includes(p.id)
  const comparing = state.compare.includes(p.id)
  const full = !comparing && state.compare.length >= MAX_COMPARE
  return (
    <div className={`flex gap-2 ${className}`}>
      <button
        type="button"
        className={`icon-btn ${tone === 'plain' ? 'plain' : ''}`}
        aria-pressed={saved}
        aria-label={`Save ${p.name}`}
        title={saved ? 'Saved' : 'Save'}
        onClick={() => dispatch({ type: 'save', id: p.id })}
      >
        <HeartIcon size={18} filled={saved} />
      </button>
      <button
        type="button"
        className={`icon-btn ${tone === 'plain' ? 'plain' : ''}`}
        aria-pressed={comparing}
        aria-label={`Compare ${p.name}`}
        aria-describedby={full ? 'compare-full-hint' : undefined}
        title={comparing ? 'In comparison' : full ? `Comparison full (${MAX_COMPARE})` : 'Compare'}
        onClick={() => dispatch({ type: 'compare', id: p.id })}
      >
        <CompareIcon size={18} />
      </button>
    </div>
  )
}
