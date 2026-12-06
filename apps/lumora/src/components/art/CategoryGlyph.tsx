import type { CategoryId } from '../../data/categories.ts'

/**
 * One geometric symbol per learning category, drawn from the same kit of shapes as the
 * lumen mark (arcs, baselines, dots) so the six read as a family.
 */
export function CategoryGlyph({ id, className = 'size-10', color = 'currentColor' }: { id: CategoryId; className?: string; color?: string }) {
  const s = { stroke: color, strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' }
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      {id === 'technology' && (
        <>
          <path d="M14 13 7 20l7 7M26 13l7 7-7 7" {...s} />
          <path d="M22.5 10 17.5 30" {...s} />
        </>
      )}
      {id === 'design' && (
        <>
          <circle cx="16" cy="17" r="8" {...s} />
          <rect x="18" y="19" width="14" height="14" rx="3" {...s} />
        </>
      )}
      {id === 'business' && (
        <>
          <path d="M8 31h24" {...s} />
          <path d="M11 31V22m7 9V16m7 15V11" {...s} />
          <circle cx="31" cy="9" r="2" fill={color} />
        </>
      )}
      {id === 'data-ai' && (
        <>
          <circle cx="10" cy="28" r="3" {...s} />
          <circle cx="20" cy="12" r="3" {...s} />
          <circle cx="30" cy="24" r="3" {...s} />
          <path d="m12 25.5 6.5-11M22.5 14l6 8" {...s} />
        </>
      )}
      {id === 'marketing' && (
        <>
          <path d="M8 23v-6l18-7v20L8 23Z" {...s} />
          <path d="M31 16a6 6 0 0 1 0 8M13 24.5 15 31" {...s} />
        </>
      )}
      {id === 'growth' && (
        <>
          <path d="M8 31h24" {...s} />
          <path d="M11 26A13 13 0 0 1 24 13" {...s} />
          <path d="M20 12.5h4.5V17" {...s} />
          <circle cx="11" cy="26" r="2" fill={color} />
        </>
      )}
    </svg>
  )
}
