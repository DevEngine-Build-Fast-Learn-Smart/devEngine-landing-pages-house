import { roastScale, roastStep, type Roast } from '../data/catalog.ts'

/** Four-step roast meter. The level is always given in text, never by colour or fill alone. */
export function RoastMeter({ roast, compact = false }: { roast: Roast; compact?: boolean }) {
  const step = roastStep(roast)
  return (
    <div className={`roast ${compact ? 'roast--compact' : ''}`}>
      <span className="roast__track" aria-hidden="true">
        {roastScale.map((level, i) => (
          <span key={level} className={`roast__step ${i < step ? 'is-on' : ''}`} />
        ))}
      </span>
      <span className="roast__label">
        <span className="sr-only">Roast: </span>
        {roast === 'Decaf' ? 'Decaf · medium' : roast}
        {!compact && <span className="sr-only">, level {step} of 4</span>}
      </span>
    </div>
  )
}
