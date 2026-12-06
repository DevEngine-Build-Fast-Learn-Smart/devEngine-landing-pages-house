import { categoryById } from '../../data/categories.ts'
import type { Course, CoverId } from '../../data/courses.ts'

/**
 * Original SVG cover artwork, one composition per course. Each uses its category's pastel
 * ground and ink, plus white and a single cobalt or violet detail — abstract "notebook"
 * diagrams of what the course is about, never stock imagery. viewBox 320×200.
 */
function Art({ id, ink, tone }: { id: CoverId; ink: string; tone: string }) {
  const W = '#ffffff'
  const B = '#3156d8'
  const line = { stroke: ink, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' }
  switch (id) {
    case 'web':
      return (
        <>
          <rect x="54" y="38" width="212" height="132" rx="12" fill={W} />
          <path d="M54 62h212" stroke={tone} strokeWidth="2" />
          <circle cx="70" cy="50" r="4" fill={ink} opacity=".35" />
          <circle cx="83" cy="50" r="4" fill={ink} opacity=".35" />
          <rect x="72" y="78" width="96" height="12" rx="6" fill={ink} />
          <rect x="72" y="98" width="70" height="8" rx="4" fill={ink} opacity=".3" />
          <rect x="72" y="124" width="54" height="30" rx="6" fill={tone} />
          <rect x="134" y="124" width="54" height="30" rx="6" fill={tone} />
          <rect x="196" y="78" width="52" height="76" rx="8" fill={B} />
        </>
      )
    case 'python':
      return (
        <>
          <rect x="48" y="40" width="150" height="120" rx="12" fill={W} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={i % 2 ? 84 : 66} y={60 + i * 18} width={[90, 64, 80, 50, 70][i]} height="8" rx="4" fill={i === 2 ? B : ink} opacity={i === 2 ? 1 : 0.55} />
          ))}
          <circle cx="232" cy="78" r="30" fill={ink} />
          <circle cx="252" cy="124" r="22" fill={W} />
          <circle cx="232" cy="78" r="8" fill={tone} />
        </>
      )
    case 'ux':
      return (
        <>
          <rect x="70" y="30" width="78" height="140" rx="14" fill={W} />
          <rect x="82" y="48" width="54" height="34" rx="6" fill={tone} />
          <rect x="82" y="92" width="40" height="7" rx="3.5" fill={ink} />
          <rect x="82" y="106" width="54" height="6" rx="3" fill={ink} opacity=".3" />
          <rect x="82" y="138" width="54" height="16" rx="8" fill={B} />
          <path d="M160 100c22 0 22-40 46-40s24 40 46 40" {...line} strokeDasharray="2 8" />
          <circle cx="206" cy="60" r="16" fill={ink} />
          <circle cx="252" cy="100" r="12" fill={W} stroke={ink} strokeWidth="3" />
          <rect x="190" y="118" width="70" height="44" rx="10" fill={W} />
          <path d="M202 140h20m-20 10h40" stroke={ink} strokeWidth="3" strokeLinecap="round" opacity=".4" />
        </>
      )
    case 'brand':
      return (
        <>
          <circle cx="110" cy="100" r="50" fill={ink} />
          <path d="M88 118V82l22 26 22-26v36" stroke={W} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {['#202746', '#3156d8', '#ffffff', '#ffe7d4'].map((c, i) => (
            <rect key={c} x={186 + i * 20} y={56} width="16" height="40" rx="4" fill={c} stroke={i === 2 ? ink : 'none'} strokeOpacity=".2" />
          ))}
          <text x="186" y="140" fontFamily="Sora Variable, sans-serif" fontWeight="600" fontSize="30" fill={ink}>Aa</text>
          <rect x="236" y="120" width="36" height="6" rx="3" fill={ink} opacity=".35" />
          <rect x="236" y="132" width="24" height="6" rx="3" fill={ink} opacity=".35" />
        </>
      )
    case 'motion':
      return (
        <>
          <path d="M40 150h240" stroke={ink} strokeWidth="2" opacity=".25" />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={70 + i * 46} cy={150 - Math.sin((i / 4) * Math.PI) * 90} r={14 - i * 0.6} fill={i === 4 ? B : ink} opacity={0.25 + i * 0.18} />
          ))}
          <path d="M70 150C110 40 210 40 254 150" {...line} strokeDasharray="3 9" />
          <rect x="40" y="172" width="240" height="8" rx="4" fill={W} />
          <rect x="40" y="172" width="150" height="8" rx="4" fill={ink} />
        </>
      )
    case 'product':
      return (
        <>
          <rect x="40" y="44" width="72" height="112" rx="10" fill={W} />
          <rect x="124" y="44" width="72" height="112" rx="10" fill={W} />
          <rect x="208" y="44" width="72" height="112" rx="10" fill={W} />
          <rect x="50" y="56" width="52" height="22" rx="5" fill={ink} />
          <rect x="50" y="84" width="52" height="22" rx="5" fill={tone} />
          <rect x="134" y="56" width="52" height="22" rx="5" fill={tone} />
          <rect x="134" y="84" width="52" height="22" rx="5" fill={B} />
          <rect x="218" y="56" width="52" height="22" rx="5" fill={tone} />
          <path d="M66 132h20m64 0h20m64 0h20" stroke={ink} strokeWidth="3" strokeLinecap="round" opacity=".35" />
        </>
      )
    case 'startup':
      return (
        <>
          <path d="M40 160h240" stroke={ink} strokeWidth="3" strokeLinecap="round" />
          <path d="M60 160c30-6 46-30 70-44s52-8 74-34 40-40 60-44" {...line} />
          <circle cx="264" cy="38" r="9" fill={B} />
          <rect x="70" y="60" width="90" height="44" rx="10" fill={W} />
          <path d="M84 76h50m-50 14h32" stroke={ink} strokeWidth="3" strokeLinecap="round" opacity=".45" />
          <path d="m170 82 20 0" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 6" />
        </>
      )
    case 'analytics':
      return (
        <>
          <rect x="44" y="36" width="232" height="128" rx="12" fill={W} />
          {[40, 66, 52, 84, 70, 98].map((h, i) => (
            <rect key={i} x={68 + i * 32} y={146 - h} width="18" height={h} rx="5" fill={i === 5 ? B : ink} opacity={i === 5 ? 1 : 0.3 + i * 0.1} />
          ))}
          <path d="M60 146h200" stroke={ink} strokeWidth="2" opacity=".3" />
        </>
      )
    case 'ai':
      return (
        <>
          {[
            [80, 60], [80, 100], [80, 140], [160, 80], [160, 120], [240, 100],
          ].map(([x, y], i, all) => (
            <g key={i}>
              {i < 3 && [3, 4].map((j) => <path key={j} d={`M${x} ${y}L${all[j][0]} ${all[j][1]}`} stroke={ink} strokeWidth="2" opacity=".35" />)}
              {(i === 3 || i === 4) && <path d={`M${x} ${y}L240 100`} stroke={ink} strokeWidth="2" opacity=".35" />}
            </g>
          ))}
          {[[80, 60], [80, 100], [80, 140]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="11" fill={W} stroke={ink} strokeWidth="3" />)}
          <circle cx="160" cy="80" r="13" fill={ink} />
          <circle cx="160" cy="120" r="13" fill={ink} />
          <circle cx="240" cy="100" r="18" fill={B} />
          <path d="M233 100h14m-7-7v14" stroke={W} strokeWidth="3" strokeLinecap="round" />
        </>
      )
    case 'marketing':
      return (
        <>
          <circle cx="110" cy="100" r="62" fill={W} />
          <circle cx="110" cy="100" r="42" fill={tone} stroke={ink} strokeWidth="3" />
          <circle cx="110" cy="100" r="20" fill={ink} />
          <circle cx="110" cy="100" r="6" fill={W} />
          <rect x="200" y="50" width="76" height="28" rx="14" fill={W} />
          <rect x="200" y="88" width="60" height="28" rx="14" fill={ink} />
          <rect x="200" y="126" width="70" height="28" rx="14" fill={B} />
        </>
      )
    case 'story':
      return (
        <>
          <path d="M40 140c40 0 50-70 90-70s40 50 80 50 40-60 70-60" {...line} />
          <circle cx="130" cy="70" r="8" fill={ink} />
          <circle cx="210" cy="120" r="8" fill={W} stroke={ink} strokeWidth="3" />
          <circle cx="280" cy="60" r="10" fill={B} />
          <rect x="44" y="156" width="70" height="8" rx="4" fill={ink} opacity=".35" />
          <path d="M60 50h40m-40 14h26" stroke={ink} strokeWidth="5" strokeLinecap="round" />
          <text x="44" y="64" fontFamily="Sora Variable, sans-serif" fontWeight="700" fontSize="34" fill={ink}>“</text>
        </>
      )
    case 'productivity':
      return (
        <>
          <rect x="44" y="42" width="140" height="116" rx="12" fill={W} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="60" y={60 + i * 30} width="18" height="18" rx="5" fill={i < 2 ? ink : 'none'} stroke={ink} strokeWidth="2.5" />
              {i < 2 && <path d={`M64 ${69 + i * 30}l4 4 7-8`} stroke={W} strokeWidth="2.5" strokeLinecap="round" fill="none" />}
              <rect x="90" y={64 + i * 30} width={[70, 56, 76][i]} height="9" rx="4.5" fill={ink} opacity={i < 2 ? 0.3 : 0.6} />
            </g>
          ))}
          <circle cx="236" cy="100" r="44" fill={W} />
          <path d="M236 100V72m0 28 18 12" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M236 56a44 44 0 0 1 44 44" stroke={B} strokeWidth="6" strokeLinecap="round" fill="none" />
        </>
      )
    case 'javascript':
      return (
        <>
          <rect x="48" y="40" width="224" height="120" rx="12" fill={ink} />
          <path d="M72 76l-14 14 14 14" stroke={W} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="88" y="70" width="70" height="8" rx="4" fill="#a9bdff" />
          <rect x="104" y="86" width="96" height="8" rx="4" fill={W} opacity=".55" />
          <rect x="104" y="102" width="60" height="8" rx="4" fill={W} opacity=".55" />
          <rect x="88" y="118" width="40" height="8" rx="4" fill="#a9bdff" />
          <text x="214" y="146" fontFamily="Sora Variable, sans-serif" fontWeight="700" fontSize="26" fill={W}>{'{ }'}</text>
        </>
      )
    case 'frontend':
      return (
        <>
          <rect x="40" y="56" width="110" height="88" rx="10" fill={W} />
          <rect x="52" y="68" width="40" height="40" rx="8" fill={tone} />
          <rect x="100" y="70" width="38" height="7" rx="3.5" fill={ink} />
          <rect x="100" y="84" width="28" height="6" rx="3" fill={ink} opacity=".35" />
          <rect x="52" y="118" width="86" height="14" rx="7" fill={B} />
          <path d="M150 100h24" stroke={ink} strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={182 + i * 8} y={40 + i * 16} width="86" height="96" rx="10" fill={W} stroke={ink} strokeWidth={i === 2 ? 3 : 1.5} strokeOpacity={i === 2 ? 1 : 0.3} />
          ))}
          <rect x="210" y="88" width="50" height="8" rx="4" fill={ink} />
          <rect x="210" y="104" width="34" height="8" rx="4" fill={ink} opacity=".35" />
        </>
      )
    case 'systems':
      return (
        <>
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const k = r * 5 + c
              const shape = k % 3
              const x = 62 + c * 46
              const y = 40 + r * 36
              return shape === 0 ? (
                <rect key={k} x={x - 14} y={y - 12} width="28" height="24" rx="6" fill={k === 7 ? B : W} />
              ) : shape === 1 ? (
                <circle key={k} cx={x} cy={y} r="12" fill={ink} opacity={0.2 + (k % 4) * 0.2} />
              ) : (
                <rect key={k} x={x - 14} y={y - 5} width="28" height="10" rx="5" fill={ink} />
              )
            }),
          )}
        </>
      )
    case 'dataviz':
      return (
        <>
          <rect x="44" y="36" width="232" height="128" rx="12" fill={W} />
          <path d="M64 140c26-10 40-40 66-46s38 18 62 8 40-46 64-56" {...line} />
          <path d="M64 140c26-10 40-40 66-46s38 18 62 8 40-46 64-56V146H64Z" fill={tone} opacity=".9" />
          <circle cx="256" cy="46" r="7" fill={B} />
          <circle cx="130" cy="94" r="5" fill={ink} />
          <circle cx="192" cy="102" r="5" fill={ink} />
        </>
      )
    case 'clarity':
      return (
        <>
          <rect x="44" y="50" width="130" height="64" rx="16" fill={W} />
          <path d="M70 114l-6 18 22-18" fill={W} />
          <rect x="62" y="70" width="80" height="8" rx="4" fill={ink} />
          <rect x="62" y="86" width="54" height="8" rx="4" fill={ink} opacity=".35" />
          <rect x="150" y="104" width="126" height="56" rx="16" fill={ink} />
          <path d="M250 160l6 16-22-16" fill={ink} />
          <rect x="168" y="122" width="64" height="8" rx="4" fill={W} />
          <rect x="168" y="138" width="40" height="8" rx="4" fill="#a9bdff" />
        </>
      )
  }
}

export function CourseCover({ course, className = '' }: { course: Course; className?: string }) {
  const cat = categoryById[course.category]
  return (
    <svg viewBox="0 0 320 200" className={`block h-auto w-full ${className}`} role="img" aria-label={`Abstract cover artwork for ${course.title}`} focusable="false" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="200" fill={cat.tone} />
      <g opacity=".5">
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={20 + i * 35} cy="18" r="1.4" fill={cat.ink} opacity=".35" />
        ))}
      </g>
      <Art id={course.cover} ink={cat.ink} tone={cat.tone} />
    </svg>
  )
}
