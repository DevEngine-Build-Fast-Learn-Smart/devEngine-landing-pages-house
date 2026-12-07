import { activeDimensions, type Product } from '../data/catalog.ts'

type Props = {
  product: Product
  activeConfigLabel?: string
}

/**
 * Architectural orthographic dimension diagram + strictly separated packaged box spec.
 * Designed around Baymard's furniture dimension clarity guidance: assembled vs. packaged never conflated.
 */
export function DimensionDiagram({ product, activeConfigLabel }: Props) {
  const dims = activeDimensions(product, activeConfigLabel)
  const { packaged } = product.dimensions

  const rows: Array<[string, string]> = [
    ['Assembled Width', `${dims.width} cm`],
    ['Assembled Depth', `${dims.depth} cm`],
    ['Assembled Height', `${dims.height} cm`],
  ]
  if (product.dimensions.diameter) rows.push(['Diameter', `${product.dimensions.diameter} cm`])
  if (product.dimensions.seatHeight) rows.push(['Seat Height', `${product.dimensions.seatHeight} cm`])
  if (product.dimensions.seatDepth) rows.push(['Seat Depth', `${product.dimensions.seatDepth} cm`])
  if (product.dimensions.armrestHeight) rows.push(['Armrest Height', `${product.dimensions.armrestHeight} cm`])
  if (product.dimensions.tabletopThickness) rows.push(['Top / Slab Profile', `${product.dimensions.tabletopThickness} cm`])
  if (product.dimensions.clearance) rows.push(['Underframe Clearance', `${product.dimensions.clearance} cm`])
  if (product.dimensions.weightKg) rows.push(['Approx. Assembled Weight', `${product.dimensions.weightKg} kg (sample)`])
  if (product.dimensions.capacityNote) rows.push(['Load Guidance', product.dimensions.capacityNote])

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      {/* Orthographic Blueprint Schematic */}
      <div className="rounded-sm border border-line bg-ivory p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="eyebrow">Orthographic Elevation &amp; Plan</p>
          <span className="font-mono text-[0.72rem] text-muted">Unit: cm (illustrative)</span>
        </div>
        <svg viewBox="0 0 420 230" className="mt-4 w-full" role="img" aria-label={`Dimension diagram for ${product.name}: ${dims.width} cm wide by ${dims.depth} cm deep by ${dims.height} cm high`}>
          {/* Architectural drafting frame */}
          <rect x="12" y="12" width="396" height="206" fill="#F5F1EA" stroke="rgba(31,36,33,0.14)" strokeWidth="1" />
          {/* Elevation block */}
          <rect className="blueprint-stroke" x="78" y="54" width="144" height="92" fill="#EAE3D8" stroke="#1F2421" strokeWidth="1.25" />
          <line x1="78" y1="108" x2="222" y2="108" stroke="rgba(31,36,33,0.28)" strokeDasharray="3 3" />
          {/* Top-down depth plan block */}
          <rect className="blueprint-stroke" x="262" y="76" width="96" height="70" fill="#DDD6CB" stroke="#1F2421" strokeWidth="1.25" />

          {/* Width callout */}
          <line x1="78" y1="168" x2="222" y2="168" stroke="#1F2421" strokeWidth="1" />
          <line x1="78" y1="162" x2="78" y2="174" stroke="#1F2421" strokeWidth="1" />
          <line x1="222" y1="162" x2="222" y2="174" stroke="#1F2421" strokeWidth="1" />
          <text x="150" y="184" textAnchor="middle" fill="#1F2421" fontSize="11" fontFamily="monospace">
            W {dims.width} cm
          </text>

          {/* Height callout */}
          <line x1="56" y1="54" x2="56" y2="146" stroke="#1F2421" strokeWidth="1" />
          <line x1="50" y1="54" x2="62" y2="54" stroke="#1F2421" strokeWidth="1" />
          <line x1="50" y1="146" x2="62" y2="146" stroke="#1F2421" strokeWidth="1" />
          <text x="48" y="102" textAnchor="end" fill="#1F2421" fontSize="11" fontFamily="monospace">
            H {dims.height} cm
          </text>

          {/* Depth callout */}
          <line x1="262" y1="168" x2="358" y2="168" stroke="#1F2421" strokeWidth="1" />
          <line x1="262" y1="162" x2="262" y2="174" stroke="#1F2421" strokeWidth="1" />
          <line x1="358" y1="162" x2="358" y2="174" stroke="#1F2421" strokeWidth="1" />
          <text x="310" y="184" textAnchor="middle" fill="#1F2421" fontSize="11" fontFamily="monospace">
            D {dims.depth} cm
          </text>

          {/* Optional Seat / Top Detail Annotation */}
          {product.dimensions.seatHeight && (
            <text x="150" y="124" textAnchor="middle" fill="#324B3F" fontSize="10" fontFamily="monospace">
              Seat H {product.dimensions.seatHeight} cm
            </text>
          )}
          {product.dimensions.tabletopThickness && !product.dimensions.seatHeight && (
            <text x="150" y="96" textAnchor="middle" fill="#324B3F" fontSize="10" fontFamily="monospace">
              Profile {product.dimensions.tabletopThickness} cm
            </text>
          )}
          <text x="150" y="38" textAnchor="middle" fill="#5D645E" fontSize="10" letterSpacing="1.5">
            FRONT ELEVATION
          </text>
          <text x="310" y="38" textAnchor="middle" fill="#5D645E" fontSize="10" letterSpacing="1.5">
            DEPTH / PLAN
          </text>
        </svg>
      </div>

      {/* Assembled vs Packaged Dimensions Tables */}
      <div className="flex flex-col gap-4">
        <div className="rounded-sm border border-line bg-surface p-5">
          <h3 className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink">
            Assembled Furniture Measurements
          </h3>
          <dl className="mt-3 divide-y divide-line text-[0.84rem]">
            {rows.map(([label, val]) => (
              <div key={label} className="flex items-center justify-between gap-4 py-2">
                <dt className="text-muted">{label}</dt>
                <dd className="font-mono font-medium text-ink">{val}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-sm border border-line bg-sand/55 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink">
              Packaged Delivery Carton
            </h3>
            <span className="rounded-full border border-line bg-ivory px-2.5 py-0.5 text-[0.68rem] uppercase tracking-[0.08em] text-muted">
              {packaged.boxes} {packaged.boxes === 1 ? 'box' : 'boxes'}
            </span>
          </div>
          <p className="mt-2 font-mono text-[0.88rem] font-medium text-ink">
            {packaged.width} × {packaged.depth} × {packaged.height} cm
          </p>
          <p className="mt-1.5 text-[0.78rem] leading-relaxed text-muted">
            Measure hallways, stairwell turns, lift doors and room entries against the packaged carton size before delivery.
          </p>
        </div>
      </div>
    </div>
  )
}
