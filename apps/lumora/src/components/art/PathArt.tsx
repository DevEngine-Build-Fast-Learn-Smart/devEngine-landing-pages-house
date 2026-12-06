import { categoryById } from '../../data/categories.ts'
import type { LearningPath } from '../../data/learning-paths.ts'

/**
 * Path artwork: four numbered stations on a rising arc (the lumen arc stretched into a route).
 * Completed stations fill with ink; the next station glows cobalt.
 */
export function PathArt({ path, doneSteps = 0, className = '' }: { path: LearningPath; doneSteps?: number; className?: string }) {
  const cat = categoryById[path.category]
  const pts = [
    [40, 150],
    [120, 118],
    [200, 76],
    [280, 44],
  ]
  return (
    <svg viewBox="0 0 320 190" className={`block h-auto w-full ${className}`} aria-hidden="true" focusable="false">
      <rect width="320" height="190" rx="20" fill={cat.tone} />
      {Array.from({ length: 6 }, (_, r) =>
        Array.from({ length: 11 }, (_, c) => <circle key={`${r}-${c}`} cx={20 + c * 28} cy={20 + r * 30} r="1.2" fill={cat.ink} opacity=".22" />),
      )}
      <path d="M40 150C90 140 130 120 170 92S250 50 280 44" stroke={cat.ink} strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" fill="none" opacity=".6" />
      {pts.map(([x, y], i) => {
        const done = i < doneSteps
        const next = i === doneSteps
        return (
          <g key={i}>
            {next && <circle cx={x} cy={y} r="22" fill="#3156d8" opacity=".15" />}
            <circle cx={x} cy={y} r="15" fill={done ? cat.ink : next ? '#3156d8' : '#ffffff'} stroke={cat.ink} strokeWidth={done || next ? 0 : 2.5} />
            <text x={x} y={y + 4.5} textAnchor="middle" fontFamily="Sora Variable, sans-serif" fontWeight="600" fontSize="13" fill={done || next ? '#ffffff' : cat.ink}>
              {i + 1}
            </text>
          </g>
        )
      })}
      <path d="M40 172h70" stroke={cat.ink} strokeWidth="3" strokeLinecap="round" opacity=".35" />
    </svg>
  )
}
