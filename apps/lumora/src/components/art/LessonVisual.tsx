import type { LessonVisual as VisualId } from '../../data/lessons.ts'

/** Teaching diagrams for the lesson preview — drawn, labelled, readable at small sizes. */
export function LessonVisual({ id, className = '' }: { id: VisualId; className?: string }) {
  const ink = '#202746'
  const muted = '#5a6071'
  const soft = '#e8eeff'
  const B = '#3156d8'
  const label = { fontFamily: 'Inter Variable, sans-serif', fontSize: 11, fill: muted, fontWeight: 500 }
  return (
    <svg viewBox="0 0 480 260" className={`block h-auto w-full ${className}`} aria-hidden="true" focusable="false">
      <rect width="480" height="260" rx="18" fill="#faf9f6" />
      {id === 'first-ui' && (
        <>
          <rect x="40" y="24" width="150" height="212" rx="18" fill="#fff" stroke="#e9eaf0" />
          <rect x="56" y="44" width="118" height="54" rx="8" fill={soft} />
          <rect x="56" y="110" width="90" height="10" rx="5" fill={ink} />
          <rect x="56" y="128" width="110" height="7" rx="3.5" fill={ink} opacity=".25" />
          <rect x="56" y="141" width="80" height="7" rx="3.5" fill={ink} opacity=".25" />
          <rect x="56" y="184" width="118" height="26" rx="13" fill={B} />
          <text x="115" y="201" textAnchor="middle" fontFamily="Inter Variable, sans-serif" fontSize="11" fontWeight="600" fill="#fff">Book this class</text>
          <text x="76" y="225" {...label}>Share · Save</text>
          {[
            [100, 'Title + essential details', 115],
            [197, 'One clear primary action', 197],
            [224, 'Quiet secondary actions', 222],
          ].map(([y, t, ty]) => (
            <g key={t as string}>
              <path d={`M196 ${y}H250`} stroke={ink} strokeDasharray="2 4" />
              <circle cx="196" cy={y as number} r="3" fill={ink} />
              <text x="258" y={(ty as number) + 4} fontFamily="Inter Variable, sans-serif" fontSize="13" fontWeight="600" fill={ink}>
                {t}
              </text>
            </g>
          ))}
        </>
      )}
      {id === 'grid' && (
        <>
          <rect x="140" y="20" width="200" height="220" rx="18" fill="#fff" stroke="#e9eaf0" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={156 + i * 44} y="20" width="36" height="220" fill={B} opacity=".07" />
          ))}
          <rect x="156" y="40" width="168" height="54" rx="8" fill={soft} />
          <rect x="156" y="108" width="80" height="58" rx="8" fill="#fff" stroke={ink} strokeWidth="1.5" />
          <rect x="244" y="108" width="80" height="58" rx="8" fill="#fff" stroke={ink} strokeWidth="1.5" />
          <rect x="156" y="180" width="168" height="10" rx="5" fill={ink} opacity=".3" />
          <rect x="156" y="198" width="120" height="10" rx="5" fill={ink} opacity=".3" />
          <path d="M236 172h8" stroke={B} strokeWidth="2" />
          <text x="40" y="140" {...label}>
            4 columns
          </text>
          <text x="40" y="156" {...label}>
            8 px gutter
          </text>
          <text x="352" y="104" {...label}>
            24 px between
          </text>
          <text x="352" y="120" {...label}>
            groups
          </text>
          <path d="M346 100l-14 0" stroke={muted} />
        </>
      )}
      {id === 'hierarchy' && (
        <>
          <rect x="40" y="36" width="250" height="188" rx="18" fill="#fff" stroke="#e9eaf0" />
          <text x="62" y="86" fontFamily="Sora Variable, sans-serif" fontWeight="600" fontSize="26" fill={ink}>
            Morning yoga
          </text>
          <text x="62" y="116" fontFamily="Inter Variable, sans-serif" fontSize="14" fill={ink}>
            A gentle 45-minute flow for
          </text>
          <text x="62" y="136" fontFamily="Inter Variable, sans-serif" fontSize="14" fill={ink}>
            every level.
          </text>
          <text x="62" y="176" fontFamily="Inter Variable, sans-serif" fontSize="11" fontWeight="600" fill={muted} letterSpacing="1">
            THU · 07:30 · STUDIO 2
          </text>
          {[
            [78, '1  Title — size + weight'],
            [126, '2  Supporting text'],
            [172, '3  Metadata — small label'],
          ].map(([y, t]) => (
            <g key={t as string}>
              <path d={`M300 ${y}h20`} stroke={B} strokeWidth="2" />
              <text x="328" y={(y as number) + 4} fontFamily="Inter Variable, sans-serif" fontSize="12.5" fontWeight="600" fill={ink}>
                {t}
              </text>
            </g>
          ))}
        </>
      )}
      {id === 'states' && (
        <>
          {[
            ['Default', 'fill', ''],
            ['Hover', 'deep', ''],
            ['Focus', 'fill', 'ring'],
            ['Loading', 'fill', 'dots'],
            ['Disabled', 'off', ''],
          ].map(([name, kind, extra], i) => {
            const x = 24 + i * 88
            return (
              <g key={name}>
                {extra === 'ring' && <rect x={x - 4} y="96" width="84" height="44" rx="22" fill="none" stroke={ink} strokeWidth="2.5" />}
                <rect x={x} y="100" width="76" height="36" rx="18" fill={kind === 'deep' ? '#2443b3' : kind === 'off' ? '#e9eaf0' : B} />
                {extra === 'dots' ? (
                  [0, 1, 2].map((d) => <circle key={d} cx={x + 28 + d * 10} cy="118" r="3" fill="#fff" />)
                ) : (
                  <text x={x + 38} y="122" textAnchor="middle" fontFamily="Inter Variable, sans-serif" fontSize="12" fontWeight="600" fill={kind === 'off' ? muted : '#fff'}>
                    Save
                  </text>
                )}
                <text x={x + 38} y="166" textAnchor="middle" {...label}>
                  {name}
                </text>
              </g>
            )
          })}
          <text x="240" y="210" textAnchor="middle" fontFamily="Inter Variable, sans-serif" fontSize="12" fill={muted}>
            Focus adds an outline; loading swaps text for dots; disabled lowers contrast and is announced.
          </text>
        </>
      )}
    </svg>
  )
}
