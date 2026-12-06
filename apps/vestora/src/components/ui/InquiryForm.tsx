import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { DEMO_MESSAGE } from '../../data/site.ts'
import { CheckIcon } from './Icons.tsx'

/**
 * Small declarative form engine for the four demonstration inquiries.
 * Validates on submit (then live), links an error summary to each invalid field,
 * and replaces the form with a preview — nothing is ever sent anywhere.
 */

export interface Option {
  value: string
  label: string
}

export interface FieldDef {
  name: string
  label: string
  type: 'text' | 'email' | 'select' | 'textarea' | 'date' | 'number' | 'radio'
  required?: boolean
  options?: readonly Option[]
  hint?: string
  autoComplete?: string
  placeholder?: string
  /** date: ISO bounds · number: numeric bounds */
  min?: string | number
  max?: string | number
  minLength?: number
  full?: boolean
}

export type Values = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(fields: readonly FieldDef[], values: Values) {
  const errors: Record<string, string> = {}
  for (const f of fields) {
    const v = (values[f.name] ?? '').trim()
    if (!v) {
      if (f.required) errors[f.name] = f.type === 'select' || f.type === 'radio' ? `Choose ${f.label.toLowerCase()}.` : `Enter ${f.label.toLowerCase()}.`
      continue
    }
    if (f.type === 'email' && !EMAIL.test(v)) errors[f.name] = 'Enter a valid email address, like name@example.com.'
    if (f.type === 'date') {
      const ok = /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(new Date(`${v}T00:00:00`).getTime())
      if (!ok) errors[f.name] = 'Enter a valid date.'
      else if (f.min && v < String(f.min)) errors[f.name] = 'Choose a date from today onwards.'
      else if (f.max && v > String(f.max)) errors[f.name] = 'Choose a date within the next 12 months.'
    }
    if (f.type === 'number') {
      const n = Number(v)
      if (!Number.isFinite(n)) errors[f.name] = 'Enter a number.'
      else if ((f.min !== undefined && n < Number(f.min)) || (f.max !== undefined && n > Number(f.max))) errors[f.name] = `Enter a value between ${f.min} and ${f.max}.`
    }
    if (f.minLength && v.length < f.minLength) errors[f.name] = `Please write at least ${f.minLength} characters.`
  }
  return errors
}

function display(f: FieldDef, v: string) {
  if (f.options) return f.options.find((o) => o.value === v)?.label ?? v
  if (f.type === 'date') return new Date(`${v}T00:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })
  if (f.type === 'number') return `${v} m²`
  return v
}

interface InquiryFormProps {
  id: string
  fields: readonly FieldDef[]
  initial?: Values
  submitLabel: string
  /** Extra note under the confirmation message. */
  afterNote?: ReactNode
  onDone?: () => void
  doneLabel?: string
}

export function InquiryForm({ id, fields, initial = {}, submitLabel, afterNote, onDone, doneLabel = 'Close' }: InquiryFormProps) {
  const [values, setValues] = useState<Values>(initial)
  const [submitted, setSubmitted] = useState(false)
  const [done, setDone] = useState(false)
  const [round, setRound] = useState(0)
  const summaryRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const errors = submitted ? validate(fields, values) : {}
  const errorList = Object.entries(errors)

  useEffect(() => {
    if (round > 0) summaryRef.current?.focus()
  }, [round])
  useEffect(() => {
    if (done) doneRef.current?.focus()
  }, [done])

  const set = (name: string, v: string) => setValues((x) => ({ ...x, [name]: v }))
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (Object.keys(validate(fields, values)).length) setRound((r) => r + 1)
    else setDone(true)
  }

  if (done) {
    return (
      <div className="fade-in" role="status">
        <p className="demo-note">
          <CheckIcon size={14} /> Preview only
        </p>
        <h3 ref={doneRef} tabIndex={-1} className="display d-md mt-3">
          Inquiry preview ready
        </h3>
        <p className="mt-4 border-l-2 border-sage bg-sage-soft/60 px-4 py-3 text-[0.9375rem]">{DEMO_MESSAGE}</p>
        {afterNote && <p className="muted mt-3 text-[0.875rem]">{afterNote}</p>}
        <dl className="mt-6 grid gap-2 text-[0.9375rem]">
          {fields
            .filter((f) => (values[f.name] ?? '').trim())
            .map((f) => (
              <div key={f.name} className="grid gap-1 border-t border-line pt-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
                <dt className="label muted pt-0.5">{f.label}</dt>
                <dd className="break-words whitespace-pre-line">{display(f, values[f.name].trim())}</dd>
              </div>
            ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-3">
          {onDone && (
            <button type="button" className="btn btn-ink" onClick={onDone}>
              {doneLabel}
            </button>
          )}
          <button
            type="button"
            className="btn btn-line"
            onClick={() => {
              setValues(initial)
              setSubmitted(false)
              setDone(false)
            }}
          >
            Start a new inquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={submit} aria-describedby={`${id}-note`}>
      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby={`${id}-err-title`} className="mb-6 border-l-2 border-error-ink bg-paper px-4 py-3">
          <p id={`${id}-err-title`} className="font-semibold text-error-ink">
            Please check {errorList.length === 1 ? '1 field' : `${errorList.length} fields`}:
          </p>
          <ul className="mt-2 grid gap-1 text-[0.875rem]">
            {errorList.map(([name, msg]) => (
              <li key={name}>
                <a
                  href={`#${id}-${name}`}
                  className="text-error-ink underline underline-offset-2"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById(`${id}-${name}`)?.focus()
                  }}
                >
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => {
          const fid = `${id}-${f.name}`
          const err = errors[f.name]
          const describedBy = [f.hint && `${fid}-hint`, err && `${fid}-err`].filter(Boolean).join(' ') || undefined
          const labelEl = (
            <>
              {f.label}
              {f.required ? <span aria-hidden="true"> *</span> : <span className="font-medium tracking-normal normal-case"> (optional)</span>}
            </>
          )
          const common = {
            id: fid,
            name: f.name,
            'aria-invalid': err ? true : undefined,
            'aria-describedby': describedBy,
            'aria-required': f.required || undefined,
          }
          return (
            <div key={f.name} className={f.full || f.type === 'textarea' || f.type === 'radio' ? 'sm:col-span-2' : ''}>
              {f.type === 'radio' ? (
                <fieldset aria-describedby={describedBy}>
                  <legend className="field-label">{labelEl}</legend>
                  <div className="flex flex-wrap gap-2">
                    {f.options?.map((o) => (
                      <label key={o.value} className={`chip cursor-pointer ${values[f.name] === o.value ? 'bg-ink! text-ivory! border-ink!' : ''}`}>
                        <input
                          type="radio"
                          name={`${id}-${f.name}`}
                          id={o.value === f.options?.[0].value ? fid : undefined}
                          value={o.value}
                          checked={values[f.name] === o.value}
                          onChange={() => set(f.name, o.value)}
                          className="sr-only"
                        />
                        {o.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : (
                <>
                  <label htmlFor={fid} className="field-label">
                    {labelEl}
                  </label>
                  {f.type === 'select' ? (
                    <select {...common} className="field" value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)}>
                      <option value="">Select…</option>
                      {f.options?.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  ) : f.type === 'textarea' ? (
                    <textarea {...common} className="field" rows={4} placeholder={f.placeholder} value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} maxLength={1200} />
                  ) : (
                    <input
                      {...common}
                      type={f.type}
                      className="field"
                      placeholder={f.placeholder}
                      autoComplete={f.autoComplete}
                      inputMode={f.type === 'number' ? 'numeric' : undefined}
                      min={f.min}
                      max={f.max}
                      value={values[f.name] ?? ''}
                      onChange={(e) => set(f.name, e.target.value)}
                      maxLength={f.type === 'text' || f.type === 'email' ? 120 : undefined}
                    />
                  )}
                </>
              )}
              {f.hint && (
                <p id={`${fid}-hint`} className="muted mt-1.5 text-[0.8125rem]">
                  {f.hint}
                </p>
              )}
              {err && (
                <p id={`${fid}-err`} className="field-error">
                  {err}
                </p>
              )}
            </div>
          )
        })}
      </div>
      <p id={`${id}-note`} className="muted mt-5 text-[0.8125rem]">
        Demonstration form — nothing is sent or stored. Please avoid entering sensitive personal or financial information.
      </p>
      <button type="submit" className="btn btn-ink mt-5 max-sm:w-full">
        {submitLabel}
      </button>
    </form>
  )
}
