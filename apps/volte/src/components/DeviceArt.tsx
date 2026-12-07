import { useId, type ReactNode } from 'react'
import { finishes, type Product } from '../data/catalog.ts'

/**
 * Original, unbranded SVG renderings of every VOLTÉ product form. The body takes the
 * selected finish colour, so swatches visibly change the object. Three "views" give the
 * product page a working gallery without photography.
 */
export type DeviceView = 'front' | 'angle' | 'detail'

type Kind =
  | 'phone' | 'dock' | 'powerbank' | 'laptop' | 'monitor' | 'keyboard' | 'headphones' | 'earbuds' | 'speaker' | 'desk-speakers'
  | 'watch' | 'band' | 'tag' | 'ring' | 'mouse' | 'gaming-keyboard' | 'controller' | 'mic' | 'light-panel' | 'smart-speaker'
  | 'camera' | 'hub'

const BY_SUBCATEGORY: Record<string, Kind> = {
  Smartphone: 'phone', Charging: 'dock', 'Power bank': 'powerbank', Laptop: 'laptop', Monitor: 'monitor', Keyboard: 'keyboard',
  Headphones: 'headphones', Earbuds: 'earbuds', Speaker: 'speaker', 'Desktop audio': 'desk-speakers', Smartwatch: 'watch',
  'Fitness tracker': 'band', 'Gaming mouse': 'mouse', 'Gaming keyboard': 'gaming-keyboard', Controller: 'controller',
  'Gaming accessory': 'mic', 'Smart lights': 'light-panel', 'Smart speaker': 'smart-speaker', 'Smart camera': 'camera',
  'Smart-home accessory': 'hub',
}

function deviceKind(product: Product): Kind {
  if (product.subcategory === 'Smart accessory') return product.id.includes('ring') ? 'ring' : 'tag'
  return BY_SUBCATEGORY[product.subcategory] ?? 'hub'
}

const LIGHT = new Set(['Silver', 'Cloud', 'Lime'])

const VIEW: Record<DeviceView, string> = {
  front: '',
  angle: 'rotate(-9 120 100) translate(4 2)',
  detail: 'translate(-84 -70) scale(1.7)',
}

type Paint = { body: string; edge: string; detail: string; screen: string; glow: string; shade: string }

export function DeviceArt({ product, color, view = 'front', className = '' }: { product: Product; color?: string; view?: DeviceView; className?: string }) {
  const uid = useId().replace(/:/g, '')
  const finish = color ?? product.colors[0]
  const base = finishes[finish] ?? '#1b1f28'
  const light = LIGHT.has(finish)
  const p: Paint = {
    body: `url(#b${uid})`,
    edge: light ? '#9aa1ad' : '#0b0d12',
    detail: light ? '#1a1f2a' : '#3a4150',
    screen: `url(#s${uid})`,
    glow: '#4d7bff',
    shade: light ? '#00000014' : '#ffffff1a',
  }
  const kind = deviceKind(product)

  return (
    <svg className={`device-art ${className}`} viewBox="0 0 240 200" role="img" aria-label={`Illustration of ${product.name} in ${finish}`}>
      <defs>
        <linearGradient id={`b${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={mix(base, '#ffffff', light ? 0.35 : 0.22)} />
          <stop offset="0.55" stopColor={base} />
          <stop offset="1" stopColor={mix(base, '#000000', light ? 0.12 : 0.35)} />
        </linearGradient>
        <linearGradient id={`s${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0c1430" />
          <stop offset="0.6" stopColor="#13235c" />
          <stop offset="1" stopColor="#2a5cff" />
        </linearGradient>
        <radialGradient id={`f${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#0f1729" stopOpacity="0.28" />
          <stop offset="1" stopColor="#0f1729" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="120" cy="182" rx="78" ry="9" fill={`url(#f${uid})`} />
      <g transform={VIEW[view]}>{SHAPES[kind](p)}</g>
    </svg>
  )
}

function mix(hex: string, target: string, amount: number) {
  const parse = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [a, b] = [parse(hex), parse(target)]
  return `#${a.map((v, i) => Math.round(v + (b[i] - v) * amount).toString(16).padStart(2, '0')).join('')}`
}

const SHAPES: Record<Kind, (p: Paint) => ReactNode> = {
  phone: (p) => (
    <>
      <rect x="86" y="22" width="68" height="150" rx="15" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <rect x="91" y="27" width="58" height="140" rx="11" fill={p.screen} />
      <path d="M91 120c18-14 36-30 58-34v81H102a11 11 0 0 1-11-11Z" fill={p.glow} opacity=".35" />
      <rect x="111" y="32" width="18" height="5" rx="2.5" fill="#05070c" />
      <path d="M99 44h20" stroke="#ffffff55" strokeWidth="3" strokeLinecap="round" />
      <path d="M99 52h12" stroke="#ffffff33" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  dock: (p) => (
    <>
      <path d="M70 168h100l-10-20H80Z" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <path d="M112 150 132 52a6 6 0 0 1 7-4l4 1a6 6 0 0 1 4 7l-19 94Z" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <circle cx="133" cy="92" r="16" fill="none" stroke={p.glow} strokeWidth="3" opacity=".8" />
      <circle cx="133" cy="92" r="5" fill={p.glow} />
      <path d="M78 164h84" stroke={p.shade} strokeWidth="2" />
    </>
  ),
  powerbank: (p) => (
    <>
      <rect x="78" y="40" width="84" height="132" rx="18" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <rect x="96" y="64" width="48" height="28" rx="6" fill="#0a0f1d" />
      <text x="120" y="83" textAnchor="middle" fontSize="13" fontWeight="700" fill="#c8ff39" fontFamily="Inter, sans-serif">86%</text>
      <rect x="106" y="150" width="10" height="5" rx="2.5" fill={p.detail} />
      <rect x="124" y="150" width="10" height="5" rx="2.5" fill={p.detail} />
      <path d="M90 48h60" stroke={p.shade} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  laptop: (p) => (
    <>
      <rect x="56" y="40" width="128" height="88" rx="8" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <rect x="62" y="46" width="116" height="76" rx="4" fill={p.screen} />
      <path d="M62 104c30-6 62-30 116-36v54H62Z" fill={p.glow} opacity=".3" />
      <path d="M36 134h168l-8 14H44Z" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <path d="M104 134h32v4h-32Z" fill={p.detail} opacity=".5" />
    </>
  ),
  monitor: (p) => (
    <>
      <rect x="40" y="28" width="160" height="100" rx="8" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <rect x="46" y="34" width="148" height="86" rx="4" fill={p.screen} />
      <circle cx="160" cy="62" r="34" fill={p.glow} opacity=".25" />
      <path d="M112 128h16l6 34h-28Z" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <rect x="88" y="160" width="64" height="8" rx="4" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
    </>
  ),
  keyboard: (p) => keyboardShape(p, false),
  'gaming-keyboard': (p) => keyboardShape(p, true),
  headphones: (p) => (
    <>
      <path d="M70 116V96a50 50 0 0 1 100 0v20" fill="none" stroke={p.body} strokeWidth="13" strokeLinecap="round" />
      <path d="M70 116V96a50 50 0 0 1 100 0v20" fill="none" stroke={p.edge} strokeWidth="1.5" opacity=".6" />
      <rect x="52" y="104" width="38" height="64" rx="18" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <rect x="150" y="104" width="38" height="64" rx="18" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <rect x="80" y="112" width="12" height="48" rx="6" fill={p.detail} />
      <rect x="148" y="112" width="12" height="48" rx="6" fill={p.detail} />
      <circle cx="68" cy="122" r="3" fill={p.glow} />
    </>
  ),
  earbuds: (p) => (
    <>
      <rect x="64" y="104" width="112" height="66" rx="30" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <path d="M64 128h112" stroke={p.edge} strokeWidth="1.5" opacity=".7" />
      <circle cx="120" cy="146" r="3" fill={p.glow} />
      <g>
        <ellipse cx="96" cy="72" rx="15" ry="17" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
        <rect x="90" y="80" width="12" height="30" rx="6" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
        <ellipse cx="144" cy="72" rx="15" ry="17" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
        <rect x="138" y="80" width="12" height="30" rx="6" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
        <circle cx="96" cy="70" r="6" fill={p.detail} />
        <circle cx="144" cy="70" r="6" fill={p.detail} />
      </g>
    </>
  ),
  speaker: (p) => (
    <>
      <rect x="74" y="36" width="92" height="136" rx="40" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <circle cx="120" cy="96" r="30" fill={p.detail} opacity=".85" />
      <circle cx="120" cy="96" r="18" fill="none" stroke={p.shade} strokeWidth="3" />
      <circle cx="120" cy="96" r="6" fill={p.glow} />
      <path d="M100 148h40" stroke={p.glow} strokeWidth="3" strokeLinecap="round" opacity=".8" />
    </>
  ),
  'desk-speakers': (p) => (
    <>
      {[58, 136].map((x) => (
        <g key={x}>
          <rect x={x} y="48" width="46" height="122" rx="10" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
          <circle cx={x + 23} cy="80" r="10" fill={p.detail} />
          <circle cx={x + 23} cy="128" r="17" fill={p.detail} />
          <circle cx={x + 23} cy="128" r="6" fill={p.glow} opacity=".9" />
        </g>
      ))}
    </>
  ),
  watch: (p) => (
    <>
      <path d="M100 20h40l4 40h-48ZM96 140h48l-4 40h-40Z" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <rect x="84" y="54" width="72" height="92" rx="22" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <rect x="91" y="61" width="58" height="78" rx="16" fill={p.screen} />
      <path d="M100 116a24 24 0 0 1 40-26" fill="none" stroke="#c8ff39" strokeWidth="5" strokeLinecap="round" />
      <path d="M100 116a24 24 0 0 1 8-30" fill="none" stroke={p.glow} strokeWidth="5" strokeLinecap="round" />
      <rect x="156" y="84" width="6" height="18" rx="3" fill={p.detail} />
    </>
  ),
  band: (p) => (
    <>
      <ellipse cx="120" cy="104" rx="66" ry="54" fill="none" stroke={p.body} strokeWidth="18" />
      <ellipse cx="120" cy="104" rx="66" ry="54" fill="none" stroke={p.edge} strokeWidth="1.2" opacity=".5" />
      <rect x="92" y="34" width="56" height="34" rx="14" fill="#0b1020" stroke={p.edge} strokeWidth="1.5" />
      <path d="M102 52h16M102 58h28" stroke={p.glow} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  tag: (p) => (
    <>
      <path d="M120 40c-18 0-30 12-30 28v4" fill="none" stroke={p.detail} strokeWidth="6" strokeLinecap="round" />
      <circle cx="120" cy="116" r="48" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <circle cx="120" cy="116" r="30" fill="none" stroke={p.shade} strokeWidth="3" />
      <circle cx="120" cy="116" r="8" fill={p.glow} />
      <circle cx="120" cy="56" r="10" fill="none" stroke={p.body} strokeWidth="6" />
    </>
  ),
  ring: (p) => (
    <>
      <ellipse cx="120" cy="112" rx="56" ry="56" fill="none" stroke={p.body} strokeWidth="20" />
      <ellipse cx="120" cy="112" rx="66" ry="66" fill="none" stroke={p.edge} strokeWidth="1.2" opacity=".6" />
      <ellipse cx="120" cy="112" rx="46" ry="46" fill="none" stroke={p.edge} strokeWidth="1.2" opacity=".6" />
      <circle cx="120" cy="56" r="4" fill={p.glow} />
      <circle cx="104" cy="58" r="2.5" fill="#c8ff39" />
    </>
  ),
  mouse: (p) => (
    <>
      <path d="M120 30c-30 0-44 24-44 58v26c0 34 18 56 44 56s44-22 44-56V88c0-34-14-58-44-58Z" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <path d="M120 30v52" stroke={p.edge} strokeWidth="1.5" />
      <rect x="115" y="50" width="10" height="20" rx="5" fill={p.detail} />
      <path d="M86 132c10 20 58 20 68 0" fill="none" stroke={p.glow} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  controller: (p) => (
    <>
      <path d="M78 68h84c22 0 36 18 38 40l4 30c2 20-20 30-34 16l-18-18H88l-18 18c-14 14-36 4-34-16l4-30c2-22 16-40 38-40Z" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <path d="M78 98v24M66 110h24" stroke={p.detail} strokeWidth="6" strokeLinecap="round" />
      <circle cx="160" cy="98" r="6" fill={p.detail} />
      <circle cx="174" cy="112" r="6" fill={p.glow} />
      <circle cx="146" cy="112" r="6" fill={p.detail} />
      <circle cx="160" cy="126" r="6" fill="#c8ff39" />
      <rect x="108" y="84" width="24" height="8" rx="4" fill={p.shade} />
    </>
  ),
  mic: (p) => (
    <>
      <rect x="98" y="26" width="44" height="80" rx="22" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      {[44, 56, 68, 80].map((y) => <path key={y} d={`M106 ${y}h28`} stroke={p.shade} strokeWidth="2.5" strokeLinecap="round" />)}
      <path d="M86 84a34 34 0 0 0 68 0" fill="none" stroke={p.detail} strokeWidth="6" strokeLinecap="round" />
      <path d="M120 118v40" stroke={p.detail} strokeWidth="6" />
      <rect x="88" y="156" width="64" height="12" rx="6" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <circle cx="120" cy="96" r="3.5" fill={p.glow} />
    </>
  ),
  'light-panel': (p) => (
    <>
      {[[72, 54], [112, 77], [72, 100], [152, 54], [112, 123]].map(([x, y], i) => (
        <path
          key={i}
          d={`M${x} ${y}l20-12 20 12v24l-20 12-20-12Z`}
          fill={i % 2 ? p.body : `${p.glow}`}
          opacity={i % 2 ? 1 : 0.85 - i * 0.08}
          stroke={p.edge}
          strokeWidth="1.5"
        />
      ))}
    </>
  ),
  'smart-speaker': (p) => (
    <>
      <path d="M72 140c0-44 20-80 48-80s48 36 48 80c0 18-22 30-48 30s-48-12-48-30Z" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <ellipse cx="120" cy="72" rx="22" ry="7" fill={p.detail} opacity=".6" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={102 + i * 12} cy="72" r="2" fill={p.glow} />)}
      <path d="M84 132c22 10 50 10 72 0" fill="none" stroke={p.shade} strokeWidth="3" />
    </>
  ),
  camera: (p) => (
    <>
      <path d="M112 128h16l4 30h-24Z" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <rect x="92" y="156" width="56" height="12" rx="6" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <circle cx="120" cy="82" r="50" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <circle cx="120" cy="82" r="32" fill="#070a12" />
      <circle cx="120" cy="82" r="18" fill={p.screen} />
      <circle cx="112" cy="74" r="5" fill="#ffffff66" />
      <circle cx="148" cy="52" r="3" fill="#c8ff39" />
    </>
  ),
  hub: (p) => (
    <>
      <rect x="62" y="62" width="116" height="100" rx="28" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      <circle cx="120" cy="112" r="26" fill={p.detail} opacity=".8" />
      <circle cx="120" cy="112" r="10" fill={p.glow} />
      {[24, 36, 48].map((r) => <path key={r} d={`M${120 - r} ${54 - r / 3}a${r} ${r} 0 0 1 ${r * 2} 0`} fill="none" stroke={p.glow} strokeWidth="3" strokeLinecap="round" opacity={1 - r / 70} />)}
    </>
  ),
}

function keyboardShape(p: Paint, gaming: boolean) {
  // Rows 0–2: ten keys; row 3: three keys, a space bar, three keys. 13px keys on a 16px pitch.
  const keys: Array<[number, number, number]> = []
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) keys.push([40 + r * 3 + i * 16, 92 + r * 15, 13])
  ;[0, 1, 2].forEach((i) => keys.push([42 + i * 16, 137, 13]))
  keys.push([90, 137, 61])
  ;[0, 1, 2].forEach((i) => keys.push([154 + i * 16, 137, 13]))
  return (
    <>
      <path d="M32 82h176l10 74H22Z" fill={p.body} stroke={p.edge} strokeWidth="1.5" />
      {keys.map(([x, y, w], i) => {
        const lit = gaming && i % 5 === 1
        return <rect key={i} x={x} y={y} width={w} height="10" rx="2.5" fill={lit ? p.glow : p.detail} opacity={lit ? 0.95 : 0.75} />
      })}
      {gaming && <path d="M28 154h184" stroke={p.glow} strokeWidth="3" strokeLinecap="round" opacity=".9" />}
    </>
  )
}
