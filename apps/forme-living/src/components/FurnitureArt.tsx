import type { FurnitureShape } from '../data/catalog.ts'

type Props = {
  shape: FurnitureShape
  primaryHex?: string
  accentHex?: string
  mode?: 'studio' | 'detail'
  className?: string
  title?: string
}

/**
 * Architectural studio elevation illustrations across 25 furniture & object silhouettes.
 * Dynamically adapts upholstery, timber, stone and metal finishes from the active swatch.
 */
export function FurnitureArt({
  shape,
  primaryHex = '#EAE4DA',
  accentHex = '#9E7B56',
  mode = 'studio',
  className = '',
  title,
}: Props) {
  const viewBox = mode === 'detail' ? '70 60 180 128' : '0 0 320 240'
  const ink = '#2A2F2C'
  const line = 'rgba(31, 36, 33, 0.24)'
  const shadow = 'rgba(31, 36, 33, 0.08)'

  return (
    <svg
      viewBox={viewBox}
      className={`furniture-svg h-full w-full select-none ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* Subtle architectural baseline shadow */}
      <ellipse cx="160" cy="198" rx="96" ry="7" fill={shadow} />

      {renderShape(shape, primaryHex, accentHex, ink, line)}

      {mode === 'detail' && (
        <g opacity="0.28">
          <line x1="76" y1="68" x2="244" y2="68" stroke={ink} strokeWidth="0.5" strokeDasharray="3 3" />
          <line x1="76" y1="180" x2="244" y2="180" stroke={ink} strokeWidth="0.5" strokeDasharray="3 3" />
        </g>
      )}
    </svg>
  )
}

function renderShape(
  shape: FurnitureShape,
  primary: string,
  accent: string,
  ink: string,
  line: string,
) {
  switch (shape) {
    case 'sofa':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          {/* Recessed timber plinth */}
          <rect x="44" y="176" width="232" height="10" rx="2" fill={accent} />
          {/* Backrest pillows */}
          <rect x="42" y="92" width="114" height="62" rx="14" fill={primary} />
          <rect x="164" y="92" width="114" height="62" rx="14" fill={primary} />
          {/* Armrests */}
          <rect x="34" y="114" width="26" height="64" rx="10" fill={primary} />
          <rect x="260" y="114" width="26" height="64" rx="10" fill={primary} />
          {/* Deep seat decks */}
          <rect x="54" y="142" width="104" height="34" rx="10" fill={primary} />
          <rect x="162" y="142" width="104" height="34" rx="10" fill={primary} />
          {/* French seam stitching accent */}
          <line x1="60" y1="158" x2="152" y2="158" stroke={line} strokeWidth="1" />
          <line x1="168" y1="158" x2="260" y2="158" stroke={line} strokeWidth="1" />
        </g>
      )

    case 'loveseat':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <path d="M84 176v18M236 176v18" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <rect x="74" y="102" width="172" height="58" rx="16" fill={primary} />
          <rect x="66" y="122" width="24" height="56" rx="10" fill={primary} />
          <rect x="230" y="122" width="24" height="56" rx="10" fill={primary} />
          <rect x="82" y="142" width="156" height="34" rx="12" fill={primary} />
          <path d="M160 104v70" stroke={line} strokeWidth="1" />
        </g>
      )

    case 'lounge-chair':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <path d="M98 168l-6 26M222 168l6 26" stroke={accent} strokeWidth="4.2" strokeLinecap="round" />
          <path d="M108 168l4 20M212 168l-4 20" stroke={accent} strokeWidth="3.2" strokeLinecap="round" />
          {/* Curved cocoon back & wings */}
          <path d="M92 146c0-42 26-66 68-66s68 24 68 66v14H92Z" fill={primary} />
          {/* Seat cushion */}
          <rect x="86" y="146" width="148" height="26" rx="12" fill={primary} />
          <line x1="104" y1="158" x2="216" y2="158" stroke={line} strokeWidth="1" />
        </g>
      )

    case 'accent-chair':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <path d="M106 156l-6 38M214 156l6 38M112 108l10-16h76l10 16" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          {/* Woven backrest & seat */}
          <rect x="110" y="88" width="100" height="34" rx="10" fill={primary} />
          <rect x="104" y="138" width="112" height="22" rx="9" fill={primary} />
          <line x1="104" y1="126" x2="216" y2="126" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </g>
      )

    case 'bench':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <rect x="66" y="144" width="14" height="50" rx="2" fill={accent} />
          <rect x="240" y="144" width="14" height="50" rx="2" fill={accent} />
          <rect x="58" y="134" width="204" height="14" rx="3" fill={accent} />
          <rect x="62" y="116" width="196" height="20" rx="8" fill={primary} />
          <line x1="74" y1="126" x2="246" y2="126" stroke={line} strokeWidth="1" />
        </g>
      )

    case 'dining-chair':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <path d="M122 146l-6 48M198 146l6 48M124 80l4 66M196 80l-4 66" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <path d="M116 82c12-10 76-10 88 0l-6 26c-12 6-64 6-76 0Z" fill={accent} />
          <rect x="116" y="136" width="88" height="16" rx="7" fill={primary} />
        </g>
      )

    case 'dining-table':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          {/* Twin architectural monolith legs */}
          <rect x="76" y="114" width="26" height="80" rx="2" fill={accent} />
          <rect x="218" y="114" width="26" height="80" rx="2" fill={accent} />
          {/* Apron stretcher */}
          <rect x="102" y="120" width="116" height="10" fill={accent} opacity="0.85" />
          {/* Table top */}
          <rect x="44" y="102" width="232" height="14" rx="3" fill={primary} />
          <line x1="48" y1="109" x2="272" y2="109" stroke={line} strokeWidth="0.9" />
        </g>
      )

    case 'round-table':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          {/* Fluted drum pedestal */}
          <rect x="130" y="126" width="60" height="68" rx="4" fill={accent} />
          <line x1="142" y1="130" x2="142" y2="190" stroke={line} strokeWidth="1.1" />
          <line x1="154" y1="130" x2="154" y2="190" stroke={line} strokeWidth="1.1" />
          <line x1="166" y1="130" x2="166" y2="190" stroke={line} strokeWidth="1.1" />
          <line x1="178" y1="130" x2="178" y2="190" stroke={line} strokeWidth="1.1" />
          {/* Elliptical perspective top edge */}
          <ellipse cx="160" cy="116" rx="88" ry="12" fill={primary} />
          <rect x="72" y="116" width="176" height="10" rx="4" fill={primary} />
        </g>
      )

    case 'side-table':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <rect x="128" y="112" width="64" height="82" rx="4" fill={accent} />
          <ellipse cx="160" cy="110" rx="46" ry="9" fill={primary} />
          <line x1="138" y1="126" x2="182" y2="126" stroke={line} strokeWidth="1" />
        </g>
      )

    case 'console':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <rect x="66" y="116" width="12" height="78" rx="2" fill={accent} />
          <rect x="242" y="116" width="12" height="78" rx="2" fill={accent} />
          <rect x="78" y="158" width="164" height="10" rx="2" fill={accent} opacity="0.85" />
          <rect x="52" y="102" width="216" height="14" rx="2.5" fill={primary} />
        </g>
      )

    case 'desk':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <rect x="60" y="116" width="14" height="78" rx="2" fill={accent} />
          <rect x="246" y="116" width="14" height="78" rx="2" fill={accent} />
          {/* Two shallow drawers */}
          <rect x="74" y="114" width="86" height="22" rx="1.5" fill={accent} />
          <rect x="160" y="114" width="86" height="22" rx="1.5" fill={accent} />
          <rect x="52" y="102" width="216" height="12" rx="2.5" fill={primary} />
          <line x1="108" y1="125" x2="126" y2="125" stroke={line} strokeWidth="2" strokeLinecap="round" />
          <line x1="194" y1="125" x2="212" y2="125" stroke={line} strokeWidth="2" strokeLinecap="round" />
        </g>
      )

    case 'bed':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <rect x="52" y="176" width="10" height="18" rx="2" fill={accent} />
          <rect x="258" y="176" width="10" height="18" rx="2" fill={accent} />
          {/* Tall cushioned headboard */}
          <rect x="54" y="76" width="212" height="86" rx="14" fill={primary} />
          {/* Crisp linen pillows */}
          <rect x="76" y="106" width="76" height="34" rx="10" fill="#FAF8F5" />
          <rect x="168" y="106" width="76" height="34" rx="10" fill="#FAF8F5" />
          {/* Bed rail + duvet */}
          <rect x="44" y="140" width="232" height="36" rx="8" fill={primary} />
          <rect x="50" y="156" width="220" height="22" rx="4" fill={accent} opacity="0.92" />
        </g>
      )

    case 'bedside':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <path d="M114 174v20M206 174v20" stroke={accent} strokeWidth="4.2" strokeLinecap="round" />
          <rect x="106" y="108" width="108" height="66" rx="4" fill={primary} />
          <line x1="106" y1="142" x2="214" y2="142" stroke={ink} strokeWidth="1.1" />
          <line x1="150" y1="125" x2="170" y2="125" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="150" y1="158" x2="170" y2="158" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )

    case 'dresser':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <path d="M84 176v18M236 176v18M160 176v14" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <rect x="64" y="88" width="192" height="88" rx="4" fill={primary} />
          <line x1="160" y1="88" x2="160" y2="176" stroke={ink} strokeWidth="1.1" />
          <line x1="64" y1="118" x2="256" y2="118" stroke={ink} strokeWidth="1.1" />
          <line x1="64" y1="148" x2="256" y2="148" stroke={ink} strokeWidth="1.1" />
          {[103, 133, 163].map((y) => (
            <g key={y}>
              <circle cx="112" cy={y} r="2.5" fill={accent} />
              <circle cx="208" cy={y} r="2.5" fill={accent} />
            </g>
          ))}
        </g>
      )

    case 'floor-lamp':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          {/* Weighted disk base */}
          <ellipse cx="144" cy="192" rx="34" ry="6" fill={accent} />
          {/* Curved architectural arc stem */}
          <path d="M144 188V84c0-26 38-28 52-10l6 10" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          {/* Spun metal dome + warm diffuser glow */}
          <path d="M174 108c0-18 14-28 30-28s30 10 30 28Z" fill={primary} />
          <ellipse className="lamp-aura" cx="204" cy="109" rx="22" ry="4" fill="#F4DFBA" stroke="none" opacity="0.8" />
        </g>
      )

    case 'table-lamp':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          {/* Turned stoneware base */}
          <path d="M138 188c0-24 10-42 22-42s22 18 22 42Z" fill={accent} />
          {/* Soft conical shade */}
          <path d="M114 142l14-54h64l14 54Z" fill={primary} />
          <line x1="160" y1="142" x2="160" y2="148" stroke={ink} strokeWidth="2.5" />
        </g>
      )

    case 'pendant':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <line x1="160" y1="34" x2="160" y2="96" stroke={ink} strokeWidth="2" />
          <rect x="148" y="32" width="24" height="6" rx="2" fill={accent} />
          <path d="M104 150c0-34 24-54 56-54s56 20 56 54Z" fill={primary} />
          <ellipse className="lamp-aura" cx="160" cy="151" rx="48" ry="6" fill="#F4DFBA" stroke="none" opacity="0.85" />
        </g>
      )

    case 'wall-light':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <rect x="152" y="88" width="16" height="84" rx="8" fill={accent} />
          <circle cx="160" cy="112" r="24" fill={primary} />
          <circle className="lamp-aura" cx="160" cy="112" r="14" fill="#F4DFBA" stroke="none" opacity="0.65" />
        </g>
      )

    case 'shelving':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <line x1="88" y1="54" x2="88" y2="194" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <line x1="160" y1="54" x2="160" y2="194" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <line x1="232" y1="54" x2="232" y2="194" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          {[68, 108, 148, 182].map((y) => (
            <rect key={y} x="76" y={y} width="168" height="8" rx="2" fill={primary} />
          ))}
          {/* Subtle architectural books/vessel silhouettes */}
          <rect x="102" y="86" width="18" height="22" rx="1" fill={accent} opacity="0.45" />
          <rect x="122" y="92" width="14" height="16" rx="1" fill={line} />
          <circle cx="204" cy="138" r="10" fill={accent} opacity="0.4" />
        </g>
      )

    case 'sideboard':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <path d="M72 164v30M248 164v30M118 164v22M202 164v22" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <rect x="56" y="96" width="208" height="68" rx="4" fill={primary} />
          <line x1="125" y1="96" x2="125" y2="164" stroke={ink} strokeWidth="1" />
          <line x1="195" y1="96" x2="195" y2="164" stroke={ink} strokeWidth="1" />
          {/* Fluted door lines */}
          {[72, 84, 96, 108, 142, 154, 166, 178, 212, 224, 236, 246].map((x) => (
            <line key={x} x1={x} y1="102" x2={x} y2="158" stroke={line} strokeWidth="1" />
          ))}
        </g>
      )

    case 'rug':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <polygon points="74,98 246,98 268,186 52,186" fill={primary} />
          <polygon points="90,110 230,110 246,174 74,174" fill="none" stroke={accent} strokeWidth="1.4" strokeDasharray="4 4" />
          {/* Fringe accents */}
          <line x1="56" y1="186" x2="56" y2="193" stroke={accent} strokeWidth="1.5" />
          <line x1="112" y1="186" x2="112" y2="193" stroke={accent} strokeWidth="1.5" />
          <line x1="160" y1="186" x2="160" y2="193" stroke={accent} strokeWidth="1.5" />
          <line x1="208" y1="186" x2="208" y2="193" stroke={accent} strokeWidth="1.5" />
          <line x1="264" y1="186" x2="264" y2="193" stroke={accent} strokeWidth="1.5" />
        </g>
      )

    case 'vase':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <path d="M140 72h40l-4 28c18 14 24 38 18 66-3 14-12 24-34 24s-31-10-34-24c-6-28 0-52 18-66Z" fill={primary} />
          <path d="M138 118c14 6 30 6 44 0" fill="none" stroke={accent} strokeWidth="1.4" />
        </g>
      )

    case 'bowl':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <rect x="136" y="168" width="48" height="20" rx="4" fill={accent} />
          <path d="M84 114h152c0 34-34 56-76 56s-76-22-76-56Z" fill={primary} />
          <ellipse cx="160" cy="114" rx="76" ry="10" fill={primary} />
        </g>
      )

    case 'cushion':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <rect x="92" y="76" width="136" height="110" rx="22" fill={primary} />
          <path d="M108 92c34 10 70 10 104 0" fill="none" stroke={accent} strokeWidth="1.4" opacity="0.6" />
          <line x1="94" y1="131" x2="226" y2="131" stroke={line} strokeWidth="1" />
        </g>
      )

    case 'throw':
      return (
        <g stroke={ink} strokeWidth="1.25" strokeLinejoin="round">
          <rect x="84" y="88" width="152" height="86" rx="12" fill={primary} />
          <rect x="94" y="100" width="132" height="62" rx="8" fill={accent} opacity="0.32" />
          {[96, 118, 140, 162, 184, 206, 224].map((x) => (
            <line key={x} x1={x} y1="174" x2={x} y2="190" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          ))}
        </g>
      )
  }
}
