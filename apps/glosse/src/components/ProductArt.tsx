import { useId } from 'react'
import type { Product } from '../data/catalog.ts'

/**
 * Original sculptural SVG packaging rendering for every GLOSSÉ sample product.
 * Dynamically adapts its fill/bullet/pot colour to the currently selected shade or colourway,
 * so changing a shade swatch visibly updates the vessel.
 */
export function ProductArt({
  product,
  shadeHex,
  size = 'card',
  closeup = false,
}: {
  product: Product
  shadeHex?: string
  size?: 'card' | 'detail' | 'thumb'
  closeup?: boolean
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const { pack } = product
  const body = shadeHex && ['bottle', 'pump', 'wand', 'stone', 'pouch'].includes(pack.kind) ? shadeHex : pack.body
  const fill = shadeHex || pack.fill || pack.body
  const cap = pack.cap
  const ink = pack.ink === 'light' ? '#FAF8F5' : '#302422'
  const line = pack.ink === 'light' ? 'rgba(250,248,245,0.28)' : 'rgba(48,36,34,0.16)'

  const vb = closeup ? '55 55 150 190' : '0 0 260 300'

  return (
    <svg
      viewBox={vb}
      className={`pack-svg pack-svg-${size}`}
      role="img"
      aria-label={`${product.name} — ${product.subtitle} concept packaging`}
    >
      <defs>
        <linearGradient id={`gloss-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="72%" stopColor="#302422" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#302422" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id={`cap-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#302422" stopOpacity="0.2" />
        </linearGradient>
        <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#302422" stopOpacity="0.24" />
          <stop offset="70%" stopColor="#302422" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#302422" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft plinth contact shadow */}
      <ellipse cx="130" cy="260" rx="68" ry="12" fill={`url(#shadow-${uid})`} />

      {pack.kind === 'tube' && (
        <g>
          <path d="M72 48 L188 48 L174 218 Q130 226 86 218 Z" fill={body} />
          <path d="M72 48 L188 48 L174 218 Q130 226 86 218 Z" fill={`url(#gloss-${uid})`} />
          <rect x="72" y="48" width="116" height="9" fill={cap} opacity="0.5" />
          <path d="M72 52 L188 52" stroke={line} strokeWidth="1" />
          <rect x="98" y="218" width="64" height="34" rx="5" fill={cap} />
          <rect x="98" y="218" width="64" height="34" rx="5" fill={`url(#cap-${uid})`} />
          <text x="130" y="120" textAnchor="middle" fill={ink} fontSize="12" fontWeight="700" letterSpacing="4">
            GLOSSÉ
          </text>
          <text x="130" y="138" textAnchor="middle" fill={ink} fontSize="7.5" opacity="0.72" letterSpacing="1.6">
            {product.name}
          </text>
        </g>
      )}

      {pack.kind === 'jar' && (
        <g>
          <rect x="64" y="142" width="132" height="106" rx="18" fill={body} />
          <rect x="64" y="142" width="132" height="106" rx="18" fill={`url(#gloss-${uid})`} />
          <rect x="64" y="142" width="132" height="106" rx="18" fill="none" stroke={line} strokeWidth="1" />
          {/* Cream band highlight */}
          <rect x="74" y="164" width="112" height="58" rx="6" fill={ink === '#FAF8F5' ? '#582B37' : '#FFFDFC'} opacity="0.48" />
          <rect x="60" y="110" width="140" height="36" rx="10" fill={cap} />
          <rect x="60" y="110" width="140" height="36" rx="10" fill={`url(#cap-${uid})`} />
          <text x="130" y="191" textAnchor="middle" fill={ink} fontSize="12" fontWeight="700" letterSpacing="4">
            GLOSSÉ
          </text>
          <text x="130" y="208" textAnchor="middle" fill={ink} fontSize="7.5" opacity="0.75" letterSpacing="1.4">
            {product.name}
          </text>
        </g>
      )}

      {pack.kind === 'dropper' && (
        <g>
          {/* Pipette bulb & collar */}
          <path d="M118 46 Q130 34 142 46 L142 74 L118 74 Z" fill="#FAF8F5" stroke={line} strokeWidth="0.8" />
          <rect x="108" y="74" width="44" height="24" rx="3" fill={cap} />
          <rect x="108" y="74" width="44" height="24" rx="3" fill={`url(#cap-${uid})`} />
          {/* Glass shoulder & bottle */}
          <path d="M108 98 L152 98 Q172 114 172 134 L172 242 Q172 254 158 254 L102 254 Q88 254 88 242 L88 134 Q88 114 108 98 Z" fill={body} />
          <path d="M96 140 L164 140 L164 240 Q164 246 156 246 L104 246 Q96 246 96 240 Z" fill={fill} opacity="0.72" />
          <path d="M108 98 L152 98 Q172 114 172 134 L172 242 Q172 254 158 254 L102 254 Q88 254 88 242 L88 134 Q88 114 108 98 Z" fill={`url(#gloss-${uid})`} />
          <rect x="128.5" y="108" width="3" height="122" rx="1.5" fill="#FFFDFC" opacity="0.55" />
          <rect x="97" y="156" width="66" height="58" rx="3" fill="#FAF8F5" opacity="0.88" />
          <text x="130" y="182" textAnchor="middle" fill="#302422" fontSize="10.5" fontWeight="700" letterSpacing="3.5">
            GLOSSÉ
          </text>
          <text x="130" y="198" textAnchor="middle" fill="#433633" fontSize="6.8" letterSpacing="1.2">
            {product.name}
          </text>
        </g>
      )}

      {pack.kind === 'bottle' && (
        <g>
          <rect x="104" y="54" width="52" height="44" rx="6" fill={cap} />
          <rect x="104" y="54" width="52" height="44" rx="6" fill={`url(#cap-${uid})`} />
          <rect x="84" y="98" width="92" height="156" rx="18" fill={body} />
          <rect x="92" y="118" width="76" height="128" rx="12" fill={fill} opacity="0.6" />
          <rect x="84" y="98" width="92" height="156" rx="18" fill={`url(#gloss-${uid})`} />
          <rect x="95" y="142" width="70" height="68" rx="3" fill={ink === '#FAF8F5' ? '#422C24' : '#FFFDFC'} opacity="0.85" />
          <text x="130" y="172" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700" letterSpacing="3.5">
            GLOSSÉ
          </text>
          <text x="130" y="188" textAnchor="middle" fill={ink} fontSize="7" opacity="0.78" letterSpacing="1.3">
            {product.name}
          </text>
        </g>
      )}

      {pack.kind === 'pump' && (
        <g>
          <path d="M122 50 L156 50 Q162 50 162 56 L162 62 L138 62 L138 82 L122 82 Z" fill={cap} />
          <rect x="114" y="82" width="32" height="16" rx="2" fill={cap} opacity="0.85" />
          <rect x="84" y="98" width="92" height="156" rx="14" fill={body} />
          <rect x="92" y="120" width="76" height="126" rx="8" fill={fill} opacity="0.82" />
          <rect x="84" y="98" width="92" height="156" rx="14" fill={`url(#gloss-${uid})`} />
          <rect x="96" y="146" width="68" height="62" rx="2" fill="#FFFDFC" opacity="0.84" />
          <text x="130" y="174" textAnchor="middle" fill="#302422" fontSize="10.5" fontWeight="700" letterSpacing="3.5">
            GLOSSÉ
          </text>
          <text x="130" y="190" textAnchor="middle" fill="#433633" fontSize="6.8" letterSpacing="1.2">
            {product.name}
          </text>
        </g>
      )}

      {(pack.kind === 'wand' || pack.kind === 'mascara') && (
        <g>
          <rect x="110" y="54" width="40" height="72" rx="10" fill={cap} />
          <rect x="110" y="54" width="40" height="72" rx="10" fill={`url(#cap-${uid})`} />
          <rect x="108" y="126" width="44" height="128" rx="12" fill={body} />
          <rect x="113" y="136" width="34" height="110" rx="8" fill={fill} opacity="0.85" />
          <rect x="108" y="126" width="44" height="128" rx="12" fill={`url(#gloss-${uid})`} />
          <text x="130" y="190" textAnchor="middle" fill={ink} fontSize="8.5" fontWeight="700" letterSpacing="2.4">
            GLOSSÉ
          </text>
          <text x="130" y="205" textAnchor="middle" fill={ink} fontSize="5.8" opacity="0.8" letterSpacing="1">
            {product.name}
          </text>
        </g>
      )}

      {pack.kind === 'pot' && (
        <g>
          {/* Open compact mirror + pan */}
          <ellipse cx="130" cy="112" rx="52" ry="44" fill={body} stroke={line} strokeWidth="1" />
          <ellipse cx="130" cy="112" rx="43" ry="36" fill="#FAF8F5" />
          <path d="M104 94 L142 132" stroke="#D8C4A7" strokeWidth="1.5" opacity="0.55" />
          <ellipse cx="130" cy="202" rx="64" ry="42" fill={cap} />
          <ellipse cx="130" cy="198" rx="58" ry="37" fill={body} />
          <ellipse cx="130" cy="198" rx="46" ry="29" fill={fill} />
          <ellipse cx="120" cy="192" rx="22" ry="11" fill="#FFFFFF" opacity="0.16" />
          <text x="130" y="116" textAnchor="middle" fill="#302422" fontSize="9.5" fontWeight="700" letterSpacing="3">
            GLOSSÉ
          </text>
        </g>
      )}

      {pack.kind === 'lipstick' && (
        <g>
          {/* Sculpted lipstick bullet */}
          <path d="M114 88 Q120 44 146 66 L146 122 L114 122 Z" fill={fill} />
          <path d="M114 88 Q120 44 146 66 L146 122 L114 122 Z" fill={`url(#gloss-${uid})`} />
          <rect x="110" y="122" width="40" height="36" rx="2" fill={cap} />
          <rect x="110" y="122" width="40" height="36" rx="2" fill={`url(#cap-${uid})`} />
          <rect x="104" y="158" width="52" height="96" rx="6" fill={body} />
          <rect x="104" y="158" width="52" height="96" rx="6" fill={`url(#gloss-${uid})`} />
          <text x="130" y="210" textAnchor="middle" fill="#FAF8F5" fontSize="9" fontWeight="700" letterSpacing="3">
            GLOSSÉ
          </text>
          <text x="130" y="224" textAnchor="middle" fill="#D8C4A7" fontSize="5.8" letterSpacing="1.2">
            {product.name}
          </text>
        </g>
      )}

      {pack.kind === 'perfume' && (
        <g>
          <rect x="106" y="62" width="48" height="34" rx="10" fill={cap} />
          <rect x="106" y="62" width="48" height="34" rx="10" fill={`url(#cap-${uid})`} />
          <rect x="118" y="96" width="24" height="12" fill="#D8C4A7" />
          <rect x="74" y="108" width="112" height="146" rx="12" fill={body} stroke={line} strokeWidth="1" />
          <rect x="84" y="122" width="92" height="122" rx="8" fill={fill} opacity="0.7" />
          <rect x="74" y="108" width="112" height="146" rx="12" fill={`url(#gloss-${uid})`} />
          <rect x="94" y="148" width="72" height="68" rx="2" fill="#FFFDFC" opacity="0.9" />
          <text x="130" y="177" textAnchor="middle" fill="#302422" fontSize="11" fontWeight="700" letterSpacing="3.5">
            GLOSSÉ
          </text>
          <text x="130" y="195" textAnchor="middle" fill="#433633" fontSize="7.2" letterSpacing="1.5">
            {product.name}
          </text>
        </g>
      )}

      {pack.kind === 'mist' && (
        <g>
          <rect x="112" y="50" width="36" height="38" rx="4" fill={cap} />
          <rect x="112" y="50" width="36" height="38" rx="4" fill={`url(#cap-${uid})`} />
          <rect x="94" y="88" width="72" height="166" rx="14" fill={body} stroke={line} strokeWidth="1" />
          <rect x="100" y="102" width="60" height="144" rx="10" fill={fill} opacity="0.7" />
          <rect x="94" y="88" width="72" height="166" rx="14" fill={`url(#gloss-${uid})`} />
          <rect x="129" y="92" width="2" height="148" fill="#FFFDFC" opacity="0.45" />
          <rect x="102" y="142" width="56" height="62" rx="2" fill="#FFFDFC" opacity="0.88" />
          <text x="130" y="169" textAnchor="middle" fill="#302422" fontSize="9.5" fontWeight="700" letterSpacing="3">
            GLOSSÉ
          </text>
          <text x="130" y="185" textAnchor="middle" fill="#433633" fontSize="6.5" letterSpacing="1.2">
            {product.name}
          </text>
        </g>
      )}

      {pack.kind === 'stone' && (
        <g>
          <path
            d="M72 184 C62 142 96 96 144 96 C188 96 202 132 188 172 C178 202 152 204 134 218 C110 236 80 218 72 184 Z"
            fill={body}
          />
          <path
            d="M72 184 C62 142 96 96 144 96 C188 96 202 132 188 172 C178 202 152 204 134 218 C110 236 80 218 72 184 Z"
            fill={`url(#gloss-${uid})`}
          />
          <text x="134" y="164" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700" letterSpacing="3" opacity="0.72">
            GLOSSÉ
          </text>
        </g>
      )}

      {pack.kind === 'pouch' && (
        <g>
          <rect x="120" y="92" width="20" height="8" rx="4" fill={cap} />
          <path d="M60 112 Q130 102 200 112 L212 224 Q212 246 188 246 L72 246 Q48 246 48 224 Z" fill={body} />
          <path d="M60 112 Q130 102 200 112 L212 224 Q212 246 188 246 L72 246 Q48 246 48 224 Z" fill={`url(#gloss-${uid})`} />
          <path d="M60 116 Q130 106 200 116" stroke={cap} strokeWidth="3" fill="none" />
          <text
            x="130"
            y="186"
            textAnchor="middle"
            fill={body === '#3A2B27' ? '#FAF8F5' : '#302422'}
            fontSize="12"
            fontWeight="700"
            letterSpacing="4"
          >
            GLOSSÉ
          </text>
        </g>
      )}

      {pack.kind === 'brush' && (
        <g>
          <path d="M104 102 C96 58 164 58 156 102 Z" fill="#F2E7DC" />
          <path d="M104 102 C108 76 152 76 156 102 Z" fill="#C9A299" opacity="0.45" />
          <rect x="114" y="102" width="32" height="36" fill={cap} />
          <rect x="114" y="102" width="32" height="36" fill={`url(#cap-${uid})`} />
          <path d="M117 138 L143 138 L139 248 Q130 254 121 248 Z" fill={body} />
          <text x="130" y="198" textAnchor="middle" fill="#FAF8F5" fontSize="6.5" fontWeight="700" letterSpacing="2">
            GLOSSÉ
          </text>
        </g>
      )}

      {pack.kind === 'brushset' && (
        <g>
          {[82, 114, 146, 178].map((x, idx) => (
            <g key={x} transform={`translate(0, ${idx % 2 === 0 ? 0 : 10})`}>
              <path d={`M${x - 14} 106 C${x - 18} 66 ${x + 18} 66 ${x + 14} 106 Z`} fill="#F2E7DC" />
              <rect x={x - 9} y="106" width="18" height="26" fill={cap} />
              <rect x={x - 7} y="132" width="14" height="114" rx="5" fill={body} />
            </g>
          ))}
        </g>
      )}

      {pack.kind === 'kit' && (
        <g>
          <rect x="54" y="114" width="152" height="134" rx="22" fill={body} />
          <rect x="54" y="114" width="152" height="134" rx="22" fill={`url(#gloss-${uid})`} />
          <path d="M54 152 L206 152" stroke={cap} strokeWidth="2.5" />
          <rect x="86" y="168" width="88" height="44" rx="4" fill="#FAF8F5" opacity="0.88" />
          <text x="130" y="188" textAnchor="middle" fill="#302422" fontSize="11" fontWeight="700" letterSpacing="3.5">
            GLOSSÉ
          </text>
          <text x="130" y="203" textAnchor="middle" fill="#433633" fontSize="6.5" letterSpacing="1.2">
            TRAVEL KIT · 4 PIECES
          </text>
        </g>
      )}
    </svg>
  )
}
