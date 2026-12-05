import type { ArtKey } from '../../data/projects.ts'

/**
 * Original project artwork, drawn as SVG for MONOGRAPH. Each fictional project has its
 * own visual identity. Variants: `cover` (portfolio cover) and `detail` (an application).
 * SVGs use `slice` so the frame's aspect ratio decides the crop.
 */
export type ArtVariant = 'cover' | 'detail'

interface ArtProps {
  id: ArtKey
  variant?: ArtVariant
  className?: string
  title?: string
}

const SANS = "'Archivo Variable', Archivo, sans-serif"
const SERIF = "'Instrument Serif', Georgia, serif"
const MONO = "'IBM Plex Mono', monospace"

/* ---------------- Kinfield — botanical personal care ---------------- */
function Bottle({ x, h, w, color, stem, label = '#F4EFE4' }: { x: number; h: number; w: number; color: string; stem: number; label?: string }) {
  const base = 420
  return (
    <g>
      <ellipse cx={x + w / 2} cy={base + 4} rx={w * 0.62} ry={7} fill="#2E3328" opacity="0.14" />
      <rect x={x + w * 0.32} y={base - h - 26} width={w * 0.36} height={30} rx={4} fill="#2E3328" />
      <rect x={x} y={base - h} width={w} height={h} rx={w * 0.18} fill={color} />
      <rect x={x + 8} y={base - h * 0.62} width={w - 16} height={h * 0.42} fill={label} />
      <text x={x + w / 2} y={base - h * 0.62 + 18} textAnchor="middle" fontFamily={SANS} fontSize={w * 0.11} fontWeight="700" textLength={w - 24} lengthAdjust="spacingAndGlyphs" style={{ fontVariationSettings: "'wdth' 125" }} fill="#2E3328">
        KINFIELD
      </text>
      <line x1={x + w / 2} x2={x + w / 2} y1={base - h * 0.62 + 30} y2={base - h * 0.62 + 30 + stem} stroke="#2E3328" strokeWidth="1.2" />
      <circle cx={x + w / 2} cy={base - h * 0.62 + 30 + stem} r="2.2" fill="#2E3328" />
    </g>
  )
}

function KinfieldArt({ variant }: { variant: ArtVariant }) {
  if (variant === 'detail') {
    return (
      <>
        <rect width="400" height="500" fill="#9AA58C" />
        <rect x="70" y="70" width="260" height="360" fill="#F4EFE4" />
        <text x="200" y="128" textAnchor="middle" fontFamily={SANS} fontSize="26" fontWeight="700" letterSpacing="7" style={{ fontVariationSettings: "'wdth' 125" }} fill="#2E3328">
          KINFIELD
        </text>
        <line x1="96" x2="304" y1="150" y2="150" stroke="#2E3328" strokeWidth="0.8" />
        <line x1="200" x2="200" y1="176" y2="300" stroke="#2E3328" strokeWidth="1.4" />
        <circle cx="200" cy="300" r="4" fill="#2E3328" />
        <path d="M200 228c-22-6-34-22-36-40 20 2 33 16 36 40zM200 256c24-6 36-24 38-42-22 2-35 18-38 42z" fill="none" stroke="#2E3328" strokeWidth="1" />
        <text x="200" y="340" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="20" fill="#2E3328">
          Rosemary
        </text>
        <text x="200" y="362" textAnchor="middle" fontFamily={MONO} fontSize="9" letterSpacing="1" fill="#2E3328">
          SALVIA ROSMARINUS
        </text>
        <text x="96" y="410" fontFamily={MONO} fontSize="9" fill="#2E3328">
          No. 03 · Hair oil
        </text>
        <text x="304" y="410" textAnchor="end" fontFamily={MONO} fontSize="9" fill="#2E3328">
          30 ml
        </text>
      </>
    )
  }
  return (
    <>
      <rect width="400" height="500" fill="#E9E2D2" />
      <rect y="420" width="400" height="80" fill="#DCD3C0" />
      <circle cx="318" cy="96" r="58" fill="#B9714F" opacity="0.18" />
      <Bottle x={64} w={70} h={170} color="#B9714F" stem={28} />
      <Bottle x={160} w={86} h={250} color="#9AA58C" stem={58} />
      <Bottle x={272} w={62} h={130} color="#D9CDB4" stem={14} />
      <text x="24" y="40" fontFamily={MONO} fontSize="10" fill="#2E3328">
        KF — 01 / Packaging system
      </text>
    </>
  )
}

/* ---------------- Open Form — cultural institution ---------------- */
function OpenFormArt({ variant }: { variant: ArtVariant }) {
  const grid = Array.from({ length: 7 }, (_, i) => i * (400 / 6))
  const cobalt = variant === 'detail'
  const bg = cobalt ? '#304CFF' : '#F4F4F2'
  const ink = cobalt ? '#F4F4F2' : '#111111'
  return (
    <>
      <rect width="400" height="500" fill={bg} />
      {grid.map((g) => (
        <line key={`v${g}`} x1={g} x2={g} y1="0" y2="500" stroke={ink} strokeWidth="0.4" opacity="0.18" />
      ))}
      {grid.map((g) => (
        <line key={`h${g}`} x1="0" x2="400" y1={g * 1.25} y2={g * 1.25} stroke={ink} strokeWidth="0.4" opacity="0.18" />
      ))}
      {/* the open frame */}
      <path d="M66.7 83.3H333.3V250M333.3 333.3V416.7H66.7V83.3" fill="none" stroke={ink} strokeWidth="14" />
      {!cobalt && <path d="M266.7 250A66.7 66.7 0 0 1 333.3 316.7V250Z" fill="#304CFF" />}
      <rect x={cobalt ? 290 : 300} y={cobalt ? 150 : 115} width="22" height="22" fill="#F05A3A" />
      <text x="88" y="200" fontFamily={SANS} fontSize={cobalt ? 74 : 86} fontWeight="800" textLength="220" lengthAdjust="spacingAndGlyphs" style={{ fontVariationSettings: cobalt ? "'wdth' 125" : "'wdth' 62" }} fill={ink}>
        OPEN
      </text>
      <text x="88" y="300" fontFamily={SANS} fontSize={cobalt ? 74 : 86} fontWeight="800" textLength="220" lengthAdjust="spacingAndGlyphs" style={{ fontVariationSettings: cobalt ? "'wdth' 62" : "'wdth' 125" }} fill={ink}>
        FORM
      </text>
      <text x="88" y="384" fontFamily={MONO} fontSize="11" fill={ink}>
        {cobalt ? 'Sound residency · Spring' : 'Sculpture after objects'}
      </text>
      <text x="88" y="400" fontFamily={MONO} fontSize="11" fill={ink}>
        {cobalt ? 'Programme 02' : 'Exhibition · Programme 01'}
      </text>
    </>
  )
}

/* ---------------- Signal Earth — environmental intelligence ---------------- */
function contour(level: number, cx: number, cy: number, seed: number) {
  const pts: string[] = []
  const steps = 72
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2
    const r = level * (1 + 0.16 * Math.sin(a * 3 + seed) + 0.09 * Math.sin(a * 5 + seed * 2) + 0.05 * Math.cos(a * 7 + level * 0.05))
    pts.push(`${i ? 'L' : 'M'}${(cx + Math.cos(a) * r * 1.15).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`)
  }
  return pts.join(' ') + 'Z'
}

function SignalEarthArt({ variant }: { variant: ArtVariant }) {
  if (variant === 'detail') {
    const series = [62, 58, 64, 61, 66, 70, 68, 74, 72, 79, 77, 84]
    const pts = series.map((v, i) => `${50 + i * 28},${400 - v * 3}`).join(' ')
    return (
      <>
        <rect width="400" height="500" fill="#0E1B2A" />
        <text x="50" y="70" fontFamily={MONO} fontSize="10" fill="#6FA3C7">
          SE / REPORT 03 — COASTAL WATERS
        </text>
        <text x="50" y="112" fontFamily={SANS} fontSize="26" fontWeight="650" fill="#E6ECEF">
          Change, in one line.
        </text>
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="50" x2="360" y1={160 + i * 50} y2={160 + i * 50} stroke="#6FA3C7" strokeWidth="0.5" opacity="0.3" />
        ))}
        <polyline points={pts} fill="none" stroke="#6FA3C7" strokeWidth="1.5" opacity="0.6" />
        <polyline points={pts.split(' ').slice(8).join(' ')} fill="none" stroke="#D7F25A" strokeWidth="3" />
        <circle cx={50 + 11 * 28} cy={400 - 84 * 3} r="5" fill="#D7F25A" />
        <text x="50" y="440" fontFamily={MONO} fontSize="10" fill="#6FA3C7">
          Illustrative series · one highlight per view
        </text>
      </>
    )
  }
  return (
    <>
      <rect width="400" height="500" fill="#0E1B2A" />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={contour(30 + i * 19, 210, 270, 1.3)} fill="none" stroke={i === 6 ? '#D7F25A' : '#6FA3C7'} strokeWidth={i === 6 ? 2.2 : 0.9} opacity={i === 6 ? 1 : 0.55} />
      ))}
      <circle cx="262" cy="214" r="4" fill="#D7F25A" />
      <line x1="262" y1="214" x2="320" y2="150" stroke="#D7F25A" strokeWidth="0.8" />
      <text x="324" y="146" fontFamily={MONO} fontSize="10" fill="#D7F25A">
        Δ observed
      </text>
      <text x="24" y="40" fontFamily={MONO} fontSize="10" fill="#6FA3C7">
        SIGNAL EARTH — CONTOUR MARK
      </text>
      <text x="24" y="476" fontFamily={MONO} fontSize="10" fill="#6FA3C7">
        N 00°00′ · reading the planet
      </text>
    </>
  )
}

/* ---------------- Still House — slow hospitality ---------------- */
function StillHouseArt({ variant }: { variant: ArtVariant }) {
  if (variant === 'detail') {
    return (
      <>
        <rect width="400" height="500" fill="#EFE8DC" />
        <rect x="56" y="80" width="288" height="340" fill="#FBF8F2" stroke="#C9BBA6" />
        <text x="84" y="128" fontFamily={SERIF} fontSize="30" fill="#3B2F2A">
          Still House
        </text>
        <text x="84" y="156" fontFamily={MONO} fontSize="9" letterSpacing="1" fill="#6E6A7C">
          PLAN A STAY — CONCEPT INTERFACE
        </text>
        {[
          ['Arrive', 'Thursday, late light'],
          ['Stay', 'Three slow nights'],
          ['Room', 'The North Room'],
        ].map(([k, v], i) => (
          <g key={k}>
            <line x1="84" x2="316" y1={190 + i * 56} y2={190 + i * 56} stroke="#C9BBA6" />
            <text x="84" y={212 + i * 56} fontFamily={MONO} fontSize="9" fill="#6E6A7C">
              {k.toUpperCase()}
            </text>
            <text x="84" y={232 + i * 56} fontFamily={SERIF} fontSize="18" fill="#3B2F2A">
              {v}
            </text>
          </g>
        ))}
        <rect x="84" y="370" width="232" height="32" fill="#3B2F2A" />
        <text x="200" y="390" textAnchor="middle" fontFamily={MONO} fontSize="10" letterSpacing="1.5" fill="#EFE8DC">
          CONTINUE, UNHURRIED
        </text>
      </>
    )
  }
  return (
    <>
      <defs>
        <linearGradient id="sh-dusk" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#6E6A7C" />
          <stop offset="0.62" stopColor="#C9BBA6" />
          <stop offset="1" stopColor="#E9D9C2" />
        </linearGradient>
        <clipPath id="sh-arch">
          <path d="M110 430V210a90 90 0 0 1 180 0v220Z" />
        </clipPath>
      </defs>
      <rect width="400" height="500" fill="#EFE8DC" />
      <g clipPath="url(#sh-arch)">
        <rect x="100" y="110" width="200" height="330" fill="url(#sh-dusk)" />
        <circle cx="200" cy="318" r="22" fill="#F4E3C8" />
        <path d="M100 352c40-14 70-10 100-2s70 10 100-4v94H100Z" fill="#8A8172" />
        <path d="M100 378c50-10 90-4 130 2s50 4 70-2v62H100Z" fill="#5C5448" />
      </g>
      <path d="M110 430V210a90 90 0 0 1 180 0v220" fill="none" stroke="#3B2F2A" strokeWidth="1.2" />
      <line x1="60" x2="340" y1="430" y2="430" stroke="#3B2F2A" strokeWidth="1.2" />
      <text x="200" y="470" textAnchor="middle" fontFamily={SERIF} fontSize="24" fill="#3B2F2A">
        Still House
      </text>
      <text x="24" y="40" fontFamily={MONO} fontSize="10" fill="#6E6A7C">
        SH — Room to arrive
      </text>
    </>
  )
}

/* ---------------- Afterimage — festival campaign ---------------- */
function AfterimageArt({ variant }: { variant: ArtVariant }) {
  const word = (y: number, text: string, wdth: number, size: number) => (
    <g>
      <text x="28" y={y} fontFamily={SANS} fontSize={size} fontWeight="800" textLength="330" lengthAdjust="spacingAndGlyphs" style={{ fontVariationSettings: `'wdth' ${wdth}` }} fill="#304CFF" transform="translate(10 8)">
        {text}
      </text>
      <text x="28" y={y} fontFamily={SANS} fontSize={size} fontWeight="800" textLength="330" lengthAdjust="spacingAndGlyphs" style={{ fontVariationSettings: `'wdth' ${wdth}` }} fill="#FFB3C7" transform="translate(-6 -4)" opacity="0.85">
        {text}
      </text>
      <text x="28" y={y} fontFamily={SANS} fontSize={size} fontWeight="800" textLength="330" lengthAdjust="spacingAndGlyphs" style={{ fontVariationSettings: `'wdth' ${wdth}` }} fill="#F05A3A">
        {text}
      </text>
    </g>
  )
  return (
    <>
      <rect width="400" height="500" fill="#0B0B0D" />
      {Array.from({ length: 25 }, (_, i) => (
        <rect key={i} x="0" y={i * 20} width="400" height="1" fill="#FFFFFF" opacity="0.05" />
      ))}
      <circle cx={variant === 'detail' ? 90 : 300} cy={variant === 'detail' ? 380 : 120} r="70" fill="none" stroke="#304CFF" strokeWidth="18" />
      {variant === 'detail' ? (
        <>
          {word(150, 'IMAGE', 62, 120)}
          {word(250, 'AFTER', 125, 92)}
          <rect x="220" y="330" width="152" height="120" fill="#F4F4F2" />
          <text x="232" y="356" fontFamily={MONO} fontSize="10" fill="#0B0B0D">
            SOUND · MOVEMENT
          </text>
          <text x="232" y="372" fontFamily={MONO} fontSize="10" fill="#0B0B0D">
            VISUAL ART
          </text>
          <text x="232" y="420" fontFamily={SANS} fontSize="22" fontWeight="800" fill="#0B0B0D">
            3 nights
          </text>
          <text x="232" y="438" fontFamily={MONO} fontSize="9" fill="#0B0B0D">
            Concept festival
          </text>
        </>
      ) : (
        <>
          {word(270, 'AFTER', 92, 104)}
          {word(372, 'IMAGE', 112, 104)}
          <text x="28" y="460" fontFamily={MONO} fontSize="11" fill="#F4F4F2">
            A festival of sound, movement & light
          </text>
        </>
      )}
      <text x="28" y="44" fontFamily={MONO} fontSize="10" fill="#F4F4F2">
        AI — 05 / {variant === 'detail' ? 'Poster B' : 'Campaign key visual'}
      </text>
    </>
  )
}

const ART: Record<ArtKey, (p: { variant: ArtVariant }) => React.JSX.Element> = {
  kinfield: KinfieldArt,
  openform: OpenFormArt,
  signalearth: SignalEarthArt,
  stillhouse: StillHouseArt,
  afterimage: AfterimageArt,
}

export function ProjectArt({ id, variant = 'cover', className = '', title }: ArtProps) {
  const Art = ART[id]
  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`block size-full ${className}`}
    >
      <Art variant={variant} />
    </svg>
  )
}
