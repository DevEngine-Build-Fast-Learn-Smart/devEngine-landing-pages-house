import { useId } from 'react'
import { cardById, type DemoCard } from '../../data/cards.ts'

/**
 * AURUM brand: a small rounded "Au" element tile — gold's chemical symbol, a quiet nod to the
 * name — beside a geometric Sora wordmark. Original artwork.
 */
export function AuTile({ className = '', tone = 'navy' }: { className?: string; tone?: 'navy' | 'light' }) {
  const bg = tone === 'navy' ? '#101b2a' : '#ffffff'
  const fg = tone === 'navy' ? '#f5f7f5' : '#101b2a'
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" fill={bg} />
      <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill="none" stroke="#c3a36a" strokeOpacity="0.6" />
      <text x="16" y="21.5" textAnchor="middle" fontFamily="'Sora Variable', sans-serif" fontWeight="600" fontSize="13.5" fill={fg} letterSpacing="-0.4">
        Au
      </text>
      <text x="24.5" y="9.5" textAnchor="middle" fontFamily="'Public Sans Variable', sans-serif" fontWeight="600" fontSize="5" fill="#c3a36a">
        79
      </text>
    </svg>
  )
}

export function Wordmark({ className = '', tone = 'navy' }: { className?: string; tone?: 'navy' | 'light' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} role="img" aria-label="AURUM">
      <AuTile className="size-[1.6em]" tone={tone === 'navy' ? 'navy' : 'light'} />
      <span aria-hidden="true" className="font-display text-[1em] font-semibold tracking-[0.18em]">
        AURUM
      </span>
    </span>
  )
}

/** Chip graphic — an abstract contact plate, not a real chip design. */
function Chip() {
  const gid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <svg viewBox="0 0 44 34" className="h-[13cqw] w-auto" aria-hidden="true">
      <rect x="1" y="1" width="42" height="32" rx="6" fill={`url(#${gid})`} stroke="#8a6d36" strokeOpacity="0.5" />
      <path d="M1 12h12M1 22h12M31 12h12M31 22h12M13 1v32M31 1v32M13 17h18" stroke="#7a5f2c" strokeOpacity="0.55" fill="none" />
      <defs>
        <linearGradient id={gid} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#e3cd9c" />
          <stop offset="1" stopColor="#b8955a" />
        </linearGradient>
      </defs>
    </svg>
  )
}

interface PayCardProps {
  id: DemoCard['id']
  frozen?: boolean
  showDetails?: boolean
  className?: string
  hover?: boolean
}

/**
 * Card artwork. Shows only a masked sample — "•••• 4821" — never a full number, CVV or PIN.
 * The AURUM wordmark is the only brand on the card; no payment-network logos are used.
 */
export function PayCard({ id, frozen = false, showDetails = false, className = '', hover = false }: PayCardProps) {
  const c = cardById(id)
  const navy = c.tone === 'navy'
  const glow = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <div
      data-frozen={frozen}
      className={`pay-card ${hover ? 'pay-card-hover' : ''} relative isolate aspect-[1.586/1] w-full overflow-hidden rounded-[18px] p-[6%] [container-type:inline-size] ${
        navy ? 'bg-[#0f1a29] text-[#f5f7f5]' : 'bg-[#e9f7ef] text-[#101b2a]'
      } shadow-[0_30px_50px_-32px_rgba(16,27,42,0.6)] ${className}`}
      role="img"
      aria-label={`${c.name}, ${c.kind.toLowerCase()}, card ending ${c.last4}${frozen ? ', frozen in this demo' : ''}. Sample card for demonstration only.`}
    >
      {/* Line art */}
      <svg className="absolute inset-0 -z-10 size-full" viewBox="0 0 320 202" preserveAspectRatio="none" aria-hidden="true">
        {navy ? (
          <>
            <defs>
              <radialGradient id={glow} cx="0.85" cy="0.1" r="0.9">
                <stop offset="0" stopColor="#24384f" />
                <stop offset="1" stopColor="#0f1a29" />
              </radialGradient>
            </defs>
            <rect width="320" height="202" fill={`url(#${glow})`} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx="300" cy="-10" r={60 + i * 34} fill="none" stroke="#c3a36a" strokeOpacity={0.22 - i * 0.03} strokeWidth="0.8" />
            ))}
          </>
        ) : (
          <>
            <rect width="320" height="202" fill="#e9f7ef" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <path key={i} d={`M-10 ${150 - i * 18} C 90 ${110 - i * 18}, 200 ${200 - i * 18}, 330 ${140 - i * 18}`} fill="none" stroke="#2f7d6b" strokeOpacity="0.14" strokeWidth="0.9" />
            ))}
          </>
        )}
      </svg>

      <div className="flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <span className="font-display text-[5.4cqw] font-semibold tracking-[0.2em]">AURUM</span>
          <span className={`rounded-full px-[2.4cqw] py-[0.6cqw] text-[3.1cqw] font-bold tracking-[0.08em] uppercase ${navy ? 'bg-white/10 text-[#e6d3a8]' : 'bg-[#101b2a]/8 text-[#2c3a4d]'}`}>
            {navy ? 'Signature' : 'Virtual'}
          </span>
        </div>
        <div className="flex items-center gap-3">{navy ? <Chip /> : <span className="text-[3.4cqw] font-semibold tracking-[0.08em] uppercase opacity-70">Digital only</span>}</div>
        <div>
          <p className="num font-sans text-[6.2cqw] tracking-[0.14em]" aria-hidden="true">
            {showDetails ? `•••• •••• •••• ${c.last4}` : `•••• ${c.last4}`}
          </p>
          <div className="mt-[2cqw] flex items-end justify-between gap-3 text-[3.4cqw] tracking-[0.06em] uppercase">
            <span className="opacity-80">{showDetails ? c.holder : 'Cardholder · Sample'}</span>
            <span className="num opacity-80">{showDetails ? `Exp ${c.expiry}` : 'Exp ••/••'}</span>
          </div>
        </div>
      </div>

      {frozen && (
        <span className="absolute inset-0 grid place-items-center bg-[#0f1a29]/35 text-[3.8cqw] font-bold tracking-[0.12em] text-white uppercase">
          <span className="rounded-full bg-[#0f1a29]/80 px-3 py-1.5">Frozen · demo</span>
        </span>
      )}
    </div>
  )
}
