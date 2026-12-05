import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { CheckIcon, CopyIcon, MinusIcon, PlusIcon } from '../components/ui/Icons.tsx'
import { destinationById, destinations, type DestinationId } from '../data/destinations.ts'
import { properties, propertyById } from '../data/properties.ts'
import { site } from '../data/site.ts'
import { formatPrice } from '../lib/catalog.ts'
import { addDays, formatDate, nightsBetween, today } from '../lib/dates.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

const PREFERENCES = ['Celebration', 'Honeymoon', 'Family travel', 'Wellness focus', 'Culinary interest', 'Private transfers', 'Accessibility needs']
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const LIMITS = { adults: [1, 8], children: [0, 6], rooms: [1, 4] } as const

interface Form {
  destinationId: DestinationId | ''
  propertyId: string
  checkIn: string
  checkOut: string
  adults: number
  children: number
  rooms: number
  preferences: string[]
  email: string
  message: string
}
type Field = 'destinationId' | 'checkIn' | 'checkOut' | 'rooms' | 'email'
type Errors = Partial<Record<Field, string>>

const empty: Form = { destinationId: '', propertyId: '', checkIn: '', checkOut: '', adults: 2, children: 0, rooms: 1, preferences: [], email: '', message: '' }

function validate(f: Form): Errors {
  const e: Errors = {}
  const min = today()
  if (!f.destinationId) e.destinationId = 'Choose a destination.'
  if (!f.checkIn) e.checkIn = 'Choose a check-in date.'
  else if (f.checkIn < min) e.checkIn = 'Check-in can’t be in the past.'
  if (!f.checkOut) e.checkOut = 'Choose a check-out date.'
  else if (f.checkIn && f.checkOut <= f.checkIn) e.checkOut = 'Check-out must be after check-in.'
  const p = propertyById(f.propertyId)
  const guests = f.adults + f.children
  if (f.rooms > f.adults) e.rooms = 'Each room needs at least one adult.'
  else if (p && guests > f.rooms * p.maxGuests) {
    const needed = Math.ceil(guests / p.maxGuests)
    e.rooms = `${p.name} welcomes up to ${p.maxGuests} guests per villa or suite — choose at least ${needed} for ${guests} guests.`
  }
  if (!f.email.trim()) e.email = 'Add an email address.'
  else if (!EMAIL.test(f.email.trim())) e.email = 'That email address doesn’t look complete.'
  return e
}

function summaryLines(f: Form): [string, string][] {
  const d = destinationById(f.destinationId)
  const p = propertyById(f.propertyId)
  const nights = nightsBetween(f.checkIn, f.checkOut)
  return [
    ['Destination', d ? `${d.name}, ${d.country}` : '—'],
    ['Preferred stay', p ? p.name : 'No preference — open to suggestions'],
    ['Dates', f.checkIn && f.checkOut ? `${formatDate(f.checkIn)} → ${formatDate(f.checkOut)}${nights > 0 ? ` · ${nights} ${nights === 1 ? 'night' : 'nights'}` : ''}` : '—'],
    ['Guests', `${f.adults} ${f.adults === 1 ? 'adult' : 'adults'}${f.children ? `, ${f.children} ${f.children === 1 ? 'child' : 'children'}` : ''}`],
    ['Rooms', `${f.rooms} ${f.rooms === 1 ? 'villa or suite' : 'villas or suites'}`],
    ['Preferences', f.preferences.length ? f.preferences.join(', ') : '—'],
  ]
}

function Stepper({ id, label, hint, value, min, max, onChange }: { id: string; label: string; hint: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div>
      <span id={`${id}-label`} className="field-label">
        {label}
      </span>
      <div className="stepper" role="group" aria-labelledby={`${id}-label`}>
        <span>
          <output id={id} aria-live="polite" className="price text-[1.25rem]">
            {value}
          </output>
          <span className="meta ml-2 text-muted">{hint}</span>
        </span>
        <span className="flex gap-1.5">
          <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={`Decrease ${label.toLowerCase()}`}>
            <MinusIcon size={16} />
          </button>
          <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`Increase ${label.toLowerCase()}`}>
            <PlusIcon size={16} />
          </button>
        </span>
      </div>
    </div>
  )
}

function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null
  return (
    <p id={id} className="field-error">
      {children}
    </p>
  )
}

export function Inquiry() {
  const { state } = useStore()
  const [form, setForm] = useState<Form>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState<Form | null>(null)
  const [copied, setCopied] = useState(false)
  const [syncedVersion, setSyncedVersion] = useState(0)
  const resultRef = useRef<HTMLDivElement>(null)

  // Merge pre-fills from the hero bar or a property (adjusting state during render, not in an effect).
  if (state.prefillVersion !== syncedVersion) {
    setSyncedVersion(state.prefillVersion)
    const pf = state.prefill
    setForm((f) => ({
      ...f,
      ...(pf.destinationId !== undefined && { destinationId: pf.destinationId }),
      ...(pf.propertyId !== undefined && { propertyId: pf.propertyId }),
      ...(pf.checkIn && { checkIn: pf.checkIn }),
      ...(pf.checkOut && { checkOut: pf.checkOut }),
      ...(pf.adults && { adults: pf.adults, rooms: Math.min(f.rooms, pf.adults) }),
    }))
    setSubmitted(null)
  }

  const set = (patch: Partial<Form>) => {
    setForm((f) => ({ ...f, ...patch }))
    setSubmitted(null)
    setCopied(false)
  }
  const clearError = (field: Field) => errors[field] && setErrors((e) => ({ ...e, [field]: undefined }))

  const available = form.destinationId ? properties.filter((p) => p.destinationId === form.destinationId) : properties
  const selected = propertyById(form.propertyId)
  const min = today()
  const nights = nightsBetween(form.checkIn, form.checkOut)
  const describe = (field: Field) => (errors[field] ? `${field}-error` : undefined)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validate(form)
    setErrors(found)
    const first = (Object.keys(found) as Field[]).find((k) => found[k])
    if (first) {
      event.currentTarget.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus()
      return
    }
    setSubmitted(form)
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' })
      resultRef.current?.focus({ preventScroll: true })
    }, 60)
  }

  const summaryText = (f: Form) =>
    ['AEROLUX — reservation inquiry (demonstration)', ...summaryLines(f).map(([k, v]) => `${k}: ${v}`), `Email: ${f.email.trim()}`, f.message.trim() && `Message: ${f.message.trim()}`]
      .filter(Boolean)
      .join('\n')

  const copy = async () => {
    if (!submitted) return
    try {
      await navigator.clipboard.writeText(summaryText(submitted))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="inquiry" aria-labelledby="inquiry-title" className="section bg-ivory">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="marker eyebrow text-gold-ink" data-reveal>
              <span>10</span>
              <span>Reservation inquiry</span>
            </p>
            <h2 id="inquiry-title" className="display d-xl mt-6" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
              Your next extraordinary journey <span className="italic-accent">begins here.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted md:col-span-5 md:justify-self-end" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            Share where and when you would like to travel. This is a design demonstration: nothing is booked, reserved or sent.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <form noValidate onSubmit={onSubmit} className="grid gap-8 lg:col-span-7" aria-describedby="inquiry-note">
            <fieldset className="grid gap-5 sm:grid-cols-2">
              <legend className="eyebrow mb-4 text-charcoal">Where</legend>
              <div>
                <label htmlFor="inq-destination" className="field-label">
                  Destination *
                </label>
                <select
                  id="inq-destination"
                  data-field="destinationId"
                  className="field"
                  value={form.destinationId}
                  aria-invalid={errors.destinationId ? true : undefined}
                  aria-describedby={describe('destinationId')}
                  onChange={(e) => {
                    const destinationId = e.target.value as DestinationId | ''
                    const keep = selected && selected.destinationId === destinationId
                    set({ destinationId, propertyId: keep ? form.propertyId : '' })
                    clearError('destinationId')
                  }}
                >
                  <option value="">Choose a destination</option>
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}, {d.country}
                    </option>
                  ))}
                </select>
                <FieldError id="destinationId-error">{errors.destinationId}</FieldError>
              </div>
              <div>
                <label htmlFor="inq-property" className="field-label">
                  Preferred property
                </label>
                <select
                  id="inq-property"
                  className="field"
                  value={form.propertyId}
                  onChange={(e) => {
                    const p = propertyById(e.target.value)
                    set({ propertyId: e.target.value, ...(p && { destinationId: p.destinationId }) })
                    if (p) clearError('destinationId')
                  }}
                >
                  <option value="">No preference — suggest one</option>
                  {available.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </fieldset>

            <fieldset className="grid gap-5 sm:grid-cols-2">
              <legend className="eyebrow mb-4 text-charcoal">When</legend>
              <div>
                <label htmlFor="inq-checkin" className="field-label">
                  Check-in *
                </label>
                <input
                  id="inq-checkin"
                  data-field="checkIn"
                  type="date"
                  className="field"
                  min={min}
                  value={form.checkIn}
                  aria-invalid={errors.checkIn ? true : undefined}
                  aria-describedby={describe('checkIn')}
                  onChange={(e) => {
                    const checkIn = e.target.value
                    const bump = checkIn && (!form.checkOut || form.checkOut <= checkIn)
                    set({ checkIn, ...(bump && { checkOut: addDays(checkIn, 3) }) })
                    clearError('checkIn')
                    if (bump) clearError('checkOut')
                  }}
                />
                <FieldError id="checkIn-error">{errors.checkIn}</FieldError>
              </div>
              <div>
                <label htmlFor="inq-checkout" className="field-label">
                  Check-out *
                </label>
                <input
                  id="inq-checkout"
                  data-field="checkOut"
                  type="date"
                  className="field"
                  min={form.checkIn ? addDays(form.checkIn, 1) : addDays(min, 1)}
                  value={form.checkOut}
                  aria-invalid={errors.checkOut ? true : undefined}
                  aria-describedby={describe('checkOut')}
                  onChange={(e) => {
                    set({ checkOut: e.target.value })
                    clearError('checkOut')
                  }}
                />
                <FieldError id="checkOut-error">{errors.checkOut}</FieldError>
              </div>
              {nights > 0 && (
                <p className="meta text-muted sm:col-span-2">
                  {nights} {nights === 1 ? 'night' : 'nights'} selected.
                </p>
              )}
            </fieldset>

            <fieldset className="grid gap-5 sm:grid-cols-3">
              <legend className="eyebrow mb-4 text-charcoal">Who</legend>
              <Stepper id="inq-adults" label="Adults" hint="18+" value={form.adults} min={LIMITS.adults[0]} max={LIMITS.adults[1]} onChange={(n) => (set({ adults: n }), clearError('rooms'))} />
              <Stepper id="inq-children" label="Children" hint="0–17" value={form.children} min={LIMITS.children[0]} max={LIMITS.children[1]} onChange={(n) => (set({ children: n }), clearError('rooms'))} />
              <div data-field="rooms" tabIndex={-1} aria-describedby={describe('rooms')}>
                <Stepper id="inq-rooms" label="Rooms" hint="villas / suites" value={form.rooms} min={LIMITS.rooms[0]} max={LIMITS.rooms[1]} onChange={(n) => (set({ rooms: n }), clearError('rooms'))} />
              </div>
              <FieldError id="rooms-error">{errors.rooms}</FieldError>
            </fieldset>

            <fieldset>
              <legend className="eyebrow mb-4 text-charcoal">Travel preferences</legend>
              <div className="flex flex-wrap gap-2">
                {PREFERENCES.map((p) => {
                  const on = form.preferences.includes(p)
                  return (
                    <button
                      key={p}
                      type="button"
                      className="chip"
                      aria-pressed={on}
                      onClick={() => set({ preferences: on ? form.preferences.filter((x) => x !== p) : [...form.preferences, p] })}
                    >
                      {on && <CheckIcon size={14} />}
                      {p}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="grid gap-5">
              <div>
                <label htmlFor="inq-email" className="field-label">
                  Email *
                </label>
                <input
                  id="inq-email"
                  data-field="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  className="field"
                  value={form.email}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={describe('email')}
                  onChange={(e) => {
                    set({ email: e.target.value })
                    clearError('email')
                  }}
                />
                <FieldError id="email-error">{errors.email}</FieldError>
              </div>
              <div>
                <label htmlFor="inq-message" className="field-label">
                  Additional message
                </label>
                <textarea
                  id="inq-message"
                  rows={4}
                  className="field resize-y"
                  placeholder="Anything we should know — an occasion, a pace, a wish."
                  value={form.message}
                  onChange={(e) => set({ message: e.target.value })}
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p id="inquiry-note" className="max-w-sm text-[0.8125rem] text-muted">
                * Required. Submitting prepares a summary on this page only — no reservation is created and no message is transmitted.
              </p>
              <button type="submit" className="btn btn-ocean shrink-0">
                Review my inquiry <span aria-hidden="true" className="arrow">→</span>
              </button>
            </div>
          </form>

          {/* Summary */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <div className="border border-stone bg-white">
                <div className="border-b border-stone px-6 py-4">
                  <p className="eyebrow text-gold-ink">Your inquiry</p>
                  {selected && (
                    <p className="meta mt-1 text-muted">
                      {selected.name} · from {formatPrice(selected.priceFrom)} / night (illustrative)
                    </p>
                  )}
                </div>
                <dl className="px-6 py-2">
                  {summaryLines(form).map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-sand py-3 last:border-b-0">
                      <dt className="meta text-muted">{k}</dt>
                      <dd className="text-[0.9375rem]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div ref={resultRef} tabIndex={-1} role="status" aria-live="polite" className="mt-6 focus:outline-none">
                {submitted && (
                  <div className="swap-in on-dark bg-ocean p-6 text-ivory">
                    <p className="eyebrow text-gold-soft">Inquiry summary prepared</p>
                    <p className="display d-sm mt-3">Thank you — here is what you would send.</p>
                    <p className="mt-3 text-[0.9375rem] text-pearl">
                      This is a demonstration on static hosting. No reservation has been created, no availability has been checked, and no
                      message has been transmitted to AEROLUX or any hotel.
                    </p>
                    <p className="meta mt-3 text-mist">Reply address given: {submitted.email.trim()}</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button type="button" className="btn btn-ivory" onClick={copy}>
                        {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                        {copied ? 'Summary copied' : 'Copy summary'}
                      </button>
                      {site.inquiryEmail && (
                        <a
                          className="btn btn-line-light"
                          href={`mailto:${site.inquiryEmail}?subject=${encodeURIComponent('Reservation inquiry')}&body=${encodeURIComponent(summaryText(submitted))}`}
                        >
                          Open email draft
                        </a>
                      )}
                    </div>
                    {!site.inquiryEmail && (
                      <p className="mt-4 text-[0.8125rem] text-mist">
                        No inquiry address is configured for this demonstration, so there is no email option.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
