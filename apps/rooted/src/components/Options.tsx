import type { Swatch } from '../data/catalog.ts'

type Choice = { value: string; label: string; hint?: string }

/** Radio group with visible text labels. Selection is never communicated by colour alone. */
export function ChoiceGroup({ name, legend, choices, value, onChange }: {
  name: string
  legend: string
  choices: Choice[]
  value: string | undefined
  onChange: (v: string) => void
}) {
  return (
    <fieldset className="opts">
      <legend className="field-label">
        {legend} <span className="opts__current">{value}</span>
      </legend>
      <div className="opts__row">
        {choices.map((c) => (
          <label key={c.value} className="opt">
            <input type="radio" name={name} value={c.value} checked={value === c.value} onChange={() => onChange(c.value)} />
            <span>
              {c.label}
              {c.hint && <span className="opt__hint">{c.hint}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function SwatchGroup({ name, legend, swatches, value, onChange }: {
  name: string
  legend: string
  swatches: Swatch[]
  value: string | undefined
  onChange: (v: string) => void
}) {
  return (
    <fieldset className="opts">
      <legend className="field-label">
        {legend} <span className="opts__current">{value}</span>
      </legend>
      <div className="opts__row">
        {swatches.map((s) => (
          <label key={s.name} className="swatch" title={s.name}>
            <input type="radio" name={name} value={s.name} checked={value === s.name} onChange={() => onChange(s.name)} />
            <span className="swatch__chip" style={{ background: s.hex }} aria-hidden="true" />
            <span className="sr-only">{s.name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
