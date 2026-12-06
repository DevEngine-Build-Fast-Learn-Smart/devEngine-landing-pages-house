import { categoryById } from '../../data/categories.ts'
import type { Project } from '../../data/projects.ts'

/** Sample project previews — schematic "what you'll make" compositions. viewBox 400×260. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const cat = categoryById[project.category]
  const ink = cat.ink
  const W = '#ffffff'
  const B = '#3156d8'
  return (
    <svg viewBox="0 0 400 260" className={`block h-auto w-full ${className}`} role="img" aria-label={`Illustrated preview of the sample project ${project.title}`} focusable="false" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="260" fill={cat.tone} />
      {project.id === 'website' && (
        <>
          <rect x="40" y="34" width="250" height="180" rx="12" fill={W} />
          <rect x="40" y="34" width="250" height="22" rx="12" fill={ink} opacity=".1" />
          <rect x="58" y="74" width="120" height="14" rx="7" fill={ink} />
          <rect x="58" y="96" width="90" height="8" rx="4" fill={ink} opacity=".3" />
          <rect x="58" y="120" width="60" height="22" rx="11" fill={B} />
          <rect x="190" y="70" width="84" height="76" rx="8" fill={cat.tone} />
          {[0, 1, 2].map((i) => <rect key={i} x={58 + i * 74} y="160" width="66" height="38" rx="6" fill={cat.tone} />)}
          <rect x="300" y="84" width="66" height="132" rx="12" fill={W} stroke={ink} strokeWidth="2" />
          <rect x="310" y="104" width="46" height="8" rx="4" fill={ink} />
          <rect x="310" y="120" width="46" height="30" rx="5" fill={cat.tone} />
          <rect x="310" y="160" width="30" height="12" rx="6" fill={B} />
        </>
      )}
      {project.id === 'brand' && (
        <>
          <rect x="40" y="40" width="150" height="180" rx="12" fill={W} />
          <circle cx="115" cy="110" r="38" fill={ink} />
          <path d="M98 122v-24c8 8 26 8 34 0v24" stroke={W} strokeWidth="5" strokeLinecap="round" fill="none" />
          <text x="115" y="186" textAnchor="middle" fontFamily="Sora Variable, sans-serif" fontWeight="600" fontSize="16" fill={ink} letterSpacing="3">CRUMB</text>
          {['#a24a16', '#ffe7d4', '#202746', '#ffffff'].map((c, i) => <rect key={c} x={210 + (i % 2) * 74} y={40 + Math.floor(i / 2) * 64} width="66" height="56" rx="8" fill={c} stroke={ink} strokeOpacity=".15" />)}
          <rect x="210" y="172" width="140" height="48" rx="8" fill={W} />
          <text x="224" y="203" fontFamily="Sora Variable, sans-serif" fontWeight="600" fontSize="22" fill={ink}>Aa</text>
          <rect x="262" y="188" width="70" height="6" rx="3" fill={ink} opacity=".3" />
          <rect x="262" y="200" width="50" height="6" rx="3" fill={ink} opacity=".3" />
        </>
      )}
      {project.id === 'campaign' && (
        <>
          {[0, 1, 2, 3].map((w) => (
            <g key={w}>
              <text x={60 + w * 76} y="50" fontFamily="Inter Variable, sans-serif" fontSize="11" fontWeight="600" fill={ink}>Week {w + 1}</text>
              {[0, 1, 2].map((r) => (r + w) % 3 !== 2 && <rect key={r} x={56 + w * 76} y={64 + r * 52} width="66" height="42" rx="8" fill={(r + w) % 4 === 0 ? B : W} />)}
            </g>
          ))}
          <path d="M56 230h300" stroke={ink} strokeWidth="2" opacity=".3" />
        </>
      )}
      {project.id === 'dataset' && (
        <>
          <rect x="36" y="36" width="150" height="188" rx="10" fill={W} />
          {Array.from({ length: 7 }, (_, r) => (
            <g key={r}>
              {[0, 1, 2].map((c) => <rect key={c} x={48 + c * 46} y={50 + r * 24} width="38" height="10" rx="3" fill={ink} opacity={r === 0 ? 0.8 : 0.18} />)}
            </g>
          ))}
          <rect x="204" y="36" width="160" height="188" rx="10" fill={W} />
          {[50, 80, 64, 110, 94].map((h, i) => <rect key={i} x={222 + i * 27} y={200 - h} width="18" height={h} rx="4" fill={i === 3 ? B : ink} opacity={i === 3 ? 1 : 0.35} />)}
          <path d="M218 200h132" stroke={ink} strokeWidth="2" opacity=".3" />
        </>
      )}
      {project.id === 'product' && (
        <>
          <rect x="40" y="40" width="148" height="80" rx="12" fill={W} />
          <text x="56" y="66" fontFamily="Inter Variable, sans-serif" fontSize="11" fontWeight="600" fill={ink}>Problem</text>
          <rect x="56" y="78" width="110" height="7" rx="3.5" fill={ink} opacity=".3" />
          <rect x="56" y="92" width="80" height="7" rx="3.5" fill={ink} opacity=".3" />
          <rect x="40" y="140" width="148" height="80" rx="12" fill={W} />
          <text x="56" y="166" fontFamily="Inter Variable, sans-serif" fontSize="11" fontWeight="600" fill={ink}>User</text>
          <circle cx="72" cy="194" r="12" fill={cat.tone} />
          <rect x="92" y="188" width="70" height="7" rx="3.5" fill={ink} opacity=".3" />
          <rect x="212" y="40" width="148" height="180" rx="12" fill={W} />
          <text x="228" y="66" fontFamily="Inter Variable, sans-serif" fontSize="11" fontWeight="600" fill={ink}>Priorities</text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="228" y={80 + i * 32} width="22" height="22" rx="6" fill={i === 0 ? B : cat.tone} />
              <rect x="258" y={87 + i * 32} width={80 - i * 12} height="8" rx="4" fill={ink} opacity={0.6 - i * 0.1} />
            </g>
          ))}
        </>
      )}
      {project.id === 'portfolio' && (
        <>
          <rect x="70" y="30" width="110" height="200" rx="16" fill={W} />
          <circle cx="125" cy="70" r="18" fill={cat.tone} />
          <rect x="95" y="98" width="60" height="8" rx="4" fill={ink} />
          <rect x="88" y="124" width="74" height="40" rx="8" fill={cat.tone} />
          <rect x="88" y="172" width="74" height="40" rx="8" fill={B} opacity=".85" />
          <path d="M190 130h34" stroke={ink} strokeWidth="2.5" strokeDasharray="2 6" strokeLinecap="round" />
          <rect x="232" y="30" width="110" height="200" rx="16" fill={W} />
          <rect x="246" y="46" width="82" height="60" rx="8" fill={cat.tone} />
          <rect x="246" y="118" width="70" height="8" rx="4" fill={ink} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x="246" y={136 + i * 14} width={82 - i * 10} height="6" rx="3" fill={ink} opacity=".25" />)}
        </>
      )}
    </svg>
  )
}
