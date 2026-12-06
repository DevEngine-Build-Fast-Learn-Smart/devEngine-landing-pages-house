import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Heading } from '../components/ui/Heading.tsx'
import { CheckIcon, InfoIcon, Lozenge } from '../components/ui/Icons.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { site } from '../data/site.ts'
import { useStore, type ExperienceChoice } from '../state/store.tsx'

const EXPERIENCES: { id: ExperienceChoice; title: string; text: string }[] = [
  { id: 'standard', title: 'Standard dining', text: 'À la carte in the dining room' },
  { id: 'tasting', title: 'Tasting journey', text: 'Eight courses, about three hours' },
  { id: 'private', title: 'Private dining inquiry', text: 'Celebrations, chef’s table, events' },
]

/** Preferred arrival times — a preference only; no availability is implied. */
const TIMES = ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30']
const GUESTS = Array.from({ length: 12 }, (_, i) => i + 1)

interface Form {
  date: string
  time: string
  guests: string
  experience: ExperienceChoice | ''
  name: string
  email: string
  dietary: string
  requests: string
}
type Errors = Partial<Record<keyof Form, string>>

const EMPTY: Form = { date: '', time: '', guests: '2', experience: '', name: '', email: '', dietary: '', requests: '' }
const ORDER: (keyof Form)[] = ['date', 'time', 'guests', 'experience', 'name', 'email']

const isoToday = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

function validate(f: Form, today: string): Errors {
  const e: Errors = {}
  if (!f.date) e.date = 'Choose a preferred date.'
  else if (f.date < today) e.date = 'Choose today or a later date.'
  if (!f.time) e.time = 'Choose a preferred time.'
  if (!f.guests) e.guests = 'Choose the number of guests.'
  if (!f.experience) e.experience = 'Choose an experience.'
  if (f.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Enter a valid email address, e.g. name@example.com.'
  return e
}

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.8125rem] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export function Reservation() {
  const { state } = useStore()
  const uid = useId()
  const id = (k: string) => `${uid}-${k}`
  const [today] = useState(isoToday)
  const [form, setForm] = useState<Form>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState<Form | null>(null)
  const [presetKey, setPresetKey] = useState(state.presetKey)
  const previewRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  // Apply an experience chosen elsewhere on the page (menu, private dining).
  if (state.presetKey !== presetKey) {
    setPresetKey(state.presetKey)
    if (state.preset) {
      setForm((f) => ({ ...f, experience: state.preset ?? f.experience }))
      setSubmitted(null)
    }
  }

  useEffect(() => {
    if (submitted) previewRef.current?.focus()
  }, [submitted])

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(form, today)
    setErrors(found)
    const first = ORDER.find((k) => found[k])
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)
      el?.focus()
      return
    }
    setSubmitted(form)
  }

  const describe = (k: keyof Form, hint = false) => (errors[k] ? `${id(k)}-error` : hint ? `${id(k)}-hint` : undefined)
  const experienceTitle = EXPERIENCES.find((x) => x.id === submitted?.experience)?.title
  const mailto =
    site.reservationEmail && submitted
      ? `mailto:${site.reservationEmail}?subject=${encodeURIComponent(`Reservation request — ${submitted.date}`)}&body=${encodeURIComponent(
          `Name: ${submitted.name}\nDate: ${submitted.date} ${submitted.time}\nGuests: ${submitted.guests}\nExperience: ${experienceTitle}\nDietary: ${submitted.dietary || '—'}\nRequests: ${submitted.requests || '—'}`,
        )}`
      : null

  return (
    <section id="reservation" aria-labelledby="reservation-title" className="section bg-cream">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Heading
            id="reservation-title"
            eyebrow="Reservations"
            title={
              <>
                Your table, <em>your moment.</em>
              </>
            }
            intro="Tell us when you would like to join us and how we can make the evening yours. This demonstration prepares a preview of your request."
          />
          <div className="frame arch mt-10 hidden aspect-[4/5] max-w-sm lg:block" data-reveal="mask">
            <Picture image={images.gallery3} sizes="24rem" />
          </div>
          <ul className="mt-10 grid gap-3 text-[0.9375rem] lg:mt-8">
            {['Preferred times are requests, not confirmed availability.', 'Dietary requirements help a real kitchen prepare.', 'Parties larger than eight: choose a private dining inquiry.'].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <Lozenge size={7} className="mt-2 shrink-0 text-copper" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div className="card-light p-5 sm:p-8 lg:p-10">
            {submitted ? (
              <div role="status" className="swap-in">
                <p className="demo-note">
                  <CheckIcon /> Demonstration only
                </p>
                <h3 ref={previewRef} tabIndex={-1} className="display d-md mt-4">
                  Reservation Preview Prepared
                </h3>
                <p className="mt-4">Your reservation request preview is ready. This is a demonstration experience; no actual booking has been created or sent.</p>
                <dl className="mt-8 grid gap-x-8 gap-y-5 border-y border-line py-6 sm:grid-cols-2">
                  {[
                    ['Date', formatDate(submitted.date)],
                    ['Preferred time', submitted.time],
                    ['Guests', `${submitted.guests} ${submitted.guests === '1' ? 'guest' : 'guests'}`],
                    ['Experience', experienceTitle],
                    ['Name', submitted.name],
                    ['Email', submitted.email],
                    ['Dietary requirements', submitted.dietary || 'None noted'],
                    ['Special requests', submitted.requests || 'None noted'],
                  ].map(([k, v]) => (
                    <div key={k} className="min-w-0">
                      <dt className="field-label mb-1">{k}</dt>
                      <dd className="break-words">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 flex items-start gap-3 bg-ivory p-4 text-[0.875rem]">
                  <InfoIcon className="mt-0.5 shrink-0 text-copper-ink" />
                  <span>
                    This is a demonstration experience. No actual table has been reserved and no inquiry has been transmitted.
                  </span>
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button type="button" className="btn btn-wine" onClick={() => setSubmitted(null)}>
                    Edit details
                  </button>
                  <button
                    type="button"
                    className="btn btn-line"
                    onClick={() => {
                      setForm(EMPTY)
                      setSubmitted(null)
                    }}
                  >
                    Start over
                  </button>
                  {mailto && (
                    <a href={mailto} className="btn btn-line">
                      Send by email
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby={id('note')}>
                <p id={id('note')} className="demo-note">
                  <Lozenge size={6} /> Demonstration form — nothing is sent
                </p>
                <div className="mt-6 grid gap-5 sm:grid-cols-3">
                  <Field id={id('date')} label="Date" error={errors.date}>
                    <input
                      id={id('date')}
                      data-field="date"
                      type="date"
                      min={today}
                      value={form.date}
                      onChange={(e) => set('date', e.target.value)}
                      className="field"
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={describe('date')}
                      required
                    />
                  </Field>
                  <Field id={id('time')} label="Preferred time" error={errors.time}>
                    <select id={id('time')} data-field="time" value={form.time} onChange={(e) => set('time', e.target.value)} className="field" aria-invalid={Boolean(errors.time)} aria-describedby={describe('time')} required>
                      <option value="">Select</option>
                      {TIMES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </Field>
                  <Field id={id('guests')} label="Guests" error={errors.guests}>
                    <select id={id('guests')} data-field="guests" value={form.guests} onChange={(e) => set('guests', e.target.value)} className="field" aria-invalid={Boolean(errors.guests)} aria-describedby={describe('guests')} required>
                      {GUESTS.map((g) => (
                        <option key={g} value={g}>
                          {g} {g === 1 ? 'guest' : 'guests'}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <fieldset className="mt-6" aria-describedby={errors.experience ? id('experience-error') : undefined}>
                  <legend className="field-label">Experience</legend>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {EXPERIENCES.map((x, i) => (
                      <label
                        key={x.id}
                        className="relative flex cursor-pointer flex-col gap-1 rounded-(--radius) border border-line bg-soft p-4 transition-colors hover:border-burgundy has-checked:border-burgundy has-checked:bg-ivory has-checked:shadow-[inset_0_0_0_1px_var(--color-burgundy)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-burgundy"
                      >
                        <input
                          type="radio"
                          name={id('experience')}
                          value={x.id}
                          data-field={i === 0 ? 'experience' : undefined}
                          checked={form.experience === x.id}
                          onChange={() => set('experience', x.id)}
                          className="sr-only"
                          aria-invalid={Boolean(errors.experience)}
                        />
                        <span className="font-semibold text-[0.9375rem]">{x.title}</span>
                        <span className="text-[0.8125rem] text-muted">{x.text}</span>
                      </label>
                    ))}
                  </div>
                  {errors.experience && (
                    <p id={id('experience-error')} className="field-error">
                      {errors.experience}
                    </p>
                  )}
                </fieldset>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field id={id('name')} label="Full name" error={errors.name}>
                    <input id={id('name')} data-field="name" type="text" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} className="field" aria-invalid={Boolean(errors.name)} aria-describedby={describe('name')} required />
                  </Field>
                  <Field id={id('email')} label="Email" error={errors.email}>
                    <input id={id('email')} data-field="email" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={(e) => set('email', e.target.value)} className="field" aria-invalid={Boolean(errors.email)} aria-describedby={describe('email')} required />
                  </Field>
                </div>
                <div className="mt-5 grid gap-5">
                  <Field id={id('dietary')} label="Dietary requirements (optional)" hint="Allergies, intolerances or preferences.">
                    <input id={id('dietary')} type="text" value={form.dietary} onChange={(e) => set('dietary', e.target.value)} className="field" aria-describedby={describe('dietary', true)} />
                  </Field>
                  <Field id={id('requests')} label="Special requests (optional)">
                    <textarea id={id('requests')} value={form.requests} onChange={(e) => set('requests', e.target.value)} className="field" rows={3} placeholder="An occasion, seating preference or anything we should know" />
                  </Field>
                </div>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[0.8125rem] text-muted">No booking is created and no details leave your browser.</p>
                  <button type="submit" className="btn btn-wine">
                    Prepare Preview
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
