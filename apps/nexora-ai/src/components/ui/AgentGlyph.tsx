import type { AgentId, Tone } from '../../data/content.ts'
import { toneColor } from '../../lib/tones.ts'

interface AgentGlyphProps {
  id: AgentId
  tone: Tone
  size?: number
  className?: string
}

/**
 * Original identity mark per agent:
 * Atlas — meridian sphere · Nova — four-point burst · Orbit — satellite on an ellipse · Pulse — signal wave.
 */
export function AgentGlyph({ id, tone, size = 44, className = '' }: AgentGlyphProps) {
  const color = toneColor[tone]
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {id === 'atlas' && (
        <>
          <circle cx="24" cy="24" r="15" />
          <ellipse cx="24" cy="24" rx="6.5" ry="15" />
          <path d="M9.5 19h29M9.5 29h29" opacity="0.6" />
          <circle cx="34.5" cy="13.5" r="2.4" fill={color} stroke="none" />
        </>
      )}
      {id === 'nova' && (
        <>
          <path d="M24 7c1.4 8.6 4.4 11.6 13 13-8.6 1.4-11.6 4.4-13 13-1.4-8.6-4.4-11.6-13-13 8.6-1.4 11.6-4.4 13-13Z" />
          <path d="M36 32c.6 2.6 1.5 3.4 4 4-2.5.6-3.4 1.4-4 4-.6-2.6-1.5-3.4-4-4 2.5-.6 3.4-1.4 4-4Z" fill={color} stroke="none" />
        </>
      )}
      {id === 'orbit' && (
        <>
          <ellipse cx="24" cy="24" rx="17" ry="7.5" transform="rotate(-24 24 24)" />
          <circle cx="24" cy="24" r="6" />
          <circle cx="38.5" cy="16" r="2.6" fill={color} stroke="none" />
          <path d="M14 33.5c-2.6 1-4.6 1.2-5.5.5" opacity="0.55" />
        </>
      )}
      {id === 'pulse' && (
        <>
          <rect x="7" y="9" width="34" height="30" rx="7" opacity="0.45" />
          <path d="M10 26h6l3-8 5 15 4-11 2.5 4H38" />
        </>
      )}
    </svg>
  )
}
