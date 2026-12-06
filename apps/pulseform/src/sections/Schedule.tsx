import { useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowRight, CheckIcon, ClockIcon, CloseIcon, InfoIcon, LevelMeter, SearchIcon } from '../components/ui/Icons.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { classById, classes, dayById, days, endTime, featured, formatDate, upcomingDates, type ClassEntry, type Day } from '../data/classes.ts'
import { coachById, coaches, type CoachId } from '../data/coaches.ts'
import { levelLabel, programById, programs, type Level, type ProgramId } from '../data/programs.ts'
import { site } from '../data/site.ts'
import { cssVars } from '../lib/style.ts'
import { useStore, type Detail } from '../state/store.tsx'

const todayDay = (): Day => days.find((d) => d.js === new Date().getDay())?.id ?? 'mon'

type DayChoice = Day | 'all'

/* ==========================================================================
   07 — Interactive schedule
   ========================================================================== */
export function Schedule() {
  const { state, dispatch } = useStore()
  const [day, setDay] = useState<DayChoice>(todayDay)
  const [program, setProgram] = useState<ProgramId | 'all'>('all')
  const [level, setLevel] = useState<Level | 'all'>('all')
  const [coach, setCoach] = useState<CoachId | 'all'>('all')
  const [query, setQuery] = useState('')

  // Filters pushed from other sections (program tiles, footer links) — adjust state during render.
  const [appliedKey, setAppliedKey] = useState(state.scheduleKey)
  if (state.scheduleKey !== appliedKey) {
    setAppliedKey(state.scheduleKey)
    setProgram(state.schedulePreset.program)
    setDay(state.schedulePreset.day ?? 'all')
    setLevel('all')
    setCoach(state.schedulePreset.coach)
    setQuery('')
  }

  const q = query.trim().toLowerCase()
  const results = useMemo(
    () =>
      classes.filter((c) => {
        if (day !== 'all' && c.day !== day) return false
        if (program !== 'all' && c.programId !== program) return false
        if (level !== 'all' && c.level !== level) return false
        if (coach !== 'all' && c.coachId !== coach) return false
        if (q) {
          const hay = `${programById[c.programId].name} ${c.name} ${c.focus} ${coachById[c.coachId].name} ${programById[c.programId].category}`.toLowerCase()
          if (!hay.includes(q)) return false
        }
        return true
      }),
    [day, program, level, coach, q],
  )

  const filtersActive = program !== 'all' || level !== 'all' || coach !== 'all' || q !== ''
  const clear = () => {
    setProgram('all')
    setLevel('all')
    setCoach('all')
    setQuery('')
  }

  const grouped = day === 'all' ? days.map((d) => ({ day: d, items: results.filter((c) => c.day === d.id) })).filter((g) => g.items.length) : null
  const dayLabel = day === 'all' ? 'the whole week' : dayById[day].label

  return (
    <section id="schedule" aria-labelledby="schedule-title" className="section bg-carbon">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Heading
            id="schedule-title"
            eyebrow="Class schedule"
            title="Find your time. Make it count."
            intro="Browse the sample week, filter by program, level or coach, then open any class for details or a booking inquiry preview."
          />
          <p className="demo-note shrink-0 rounded-full border border-line px-4 py-2" data-reveal="">
            <InfoIcon size={14} /> Sample demonstration schedule
          </p>
        </div>

        {/* Controls */}
        <div className="mt-10 rounded-[var(--radius)] border border-line bg-charcoal p-3 sm:p-4">
          <DaySelector value={day} onChange={setDay} />
          <div className="mt-3 grid gap-3 border-t border-line pt-3 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.3fr)]">
            <FilterSelect label="Program" value={program} onChange={(v) => setProgram(v as ProgramId | 'all')} options={[['all', 'All programs'], ...programs.map((p) => [p.id, `${p.name} — ${p.category}`] as [string, string])]} />
            <FilterSelect label="Level" value={level} onChange={(v) => setLevel(v as Level | 'all')} options={[['all', 'All levels'], ...(Object.keys(levelLabel) as Level[]).map((l) => [l, levelLabel[l]] as [string, string])]} />
            <FilterSelect label="Coach" value={coach} onChange={(v) => setCoach(v as CoachId | 'all')} options={[['all', 'All coaches'], ...coaches.map((c) => [c.id, c.name] as [string, string])]} />
            <div>
              <label htmlFor="class-search" className="field-label">
                Search
              </label>
              <div className="relative">
                <SearchIcon size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-grey" />
                <input
                  id="class-search"
                  type="search"
                  className="field pl-10"
                  placeholder="Class, focus or coach"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoComplete="off"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="num text-[0.9375rem]" aria-live="polite" aria-atomic="true">
            <strong className="text-lime">{results.length}</strong> {results.length === 1 ? 'class' : 'classes'} for {dayLabel}
            {filtersActive && <span className="text-grey"> · filtered</span>}
          </p>
          {filtersActive && (
            <button type="button" onClick={clear} className="btn btn-sm btn-line">
              <CloseIcon size={14} /> Clear filters
            </button>
          )}
        </div>

        {/* Results */}
        <div className="mt-4">
          {results.length === 0 ? (
            <div className="card flex flex-col items-center px-6 py-14 text-center">
              <p className="display d-sm">No classes match these filters</p>
              <p className="mt-2 max-w-md text-grey">
                Try another day, choose “All levels”, or clear the filters to see the full {day === 'all' ? 'week' : dayById[day].label} schedule.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <button type="button" onClick={clear} className="btn btn-sm btn-lime">
                  Clear filters
                </button>
                {day !== 'all' && (
                  <button type="button" onClick={() => setDay('all')} className="btn btn-sm btn-line">
                    Show whole week
                  </button>
                )}
              </div>
            </div>
          ) : grouped ? (
            <div className="space-y-8">
              {grouped.map((g) => (
                <div key={g.day.id}>
                  <h3 className="label mb-3 flex items-center gap-3 text-white">
                    {g.day.label}
                    <span className="h-px flex-1 bg-line" aria-hidden="true" />
                    <span className="num text-grey">{g.items.length}</span>
                  </h3>
                  <ClassList nested items={g.items} onDetail={(id) => dispatch({ type: 'detail', detail: { kind: 'class', id } })} onBook={(id) => dispatch({ type: 'book', classId: id })} />
                </div>
              ))}
            </div>
          ) : (
            <ClassList key={day} items={results} onDetail={(id) => dispatch({ type: 'detail', detail: { kind: 'class', id } })} onBook={(id) => dispatch({ type: 'book', classId: id })} />
          )}
        </div>

        <p className="mt-6 flex items-start gap-2 text-[0.8125rem] text-grey">
          <InfoIcon size={14} className="mt-0.5 shrink-0" />
          Fictional sample sessions for demonstration. No live availability or remaining places are shown, and booking only prepares an inquiry
          preview on this device.
        </p>
      </div>
    </section>
  )
}

function DaySelector({ value, onChange }: { value: DayChoice; onChange: (d: DayChoice) => void }) {
  const options: { id: DayChoice; short: string; label: string }[] = [...days.map((d) => ({ id: d.id as DayChoice, short: d.short, label: d.label })), { id: 'all', short: 'Week', label: 'Whole week' }]
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const today = todayDay()
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = options.findIndex((o) => o.id === value)
    let next = -1
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % options.length
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + options.length) % options.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = options.length - 1
    if (next < 0) return
    event.preventDefault()
    onChange(options[next].id)
    refs.current[next]?.focus()
    refs.current[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
  return (
    <div role="radiogroup" aria-label="Day" onKeyDown={onKey} className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 py-0.5">
      {options.map((o, i) => {
        const checked = o.id === value
        return (
          <button
            key={o.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChange(o.id)}
            className="chip shrink-0 flex-col gap-0 px-4 py-1.5 sm:min-w-[5.25rem] lg:flex-1"
          >
            <span className="font-bold uppercase">{o.short}</span>
            <span className={`text-[0.625rem] font-semibold tracking-[0.08em] uppercase ${checked ? 'text-carbon/75' : 'text-grey'}`}>
              {o.id === today ? 'Today' : o.id === 'all' ? 'All 7 days' : <span className="sr-only">{o.label}</span>}
              {o.id !== today && o.id !== 'all' && <span aria-hidden="true">&nbsp;</span>}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <select id={id} className="field" value={value} onChange={(e) => onChange(e.target.value)} data-active={value !== 'all'}>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </div>
  )
}

function ClassList({ items, onDetail, onBook, nested = false }: { items: readonly ClassEntry[]; onDetail: (id: string) => void; onBook: (id: string) => void; nested?: boolean }) {
  const Title = nested ? 'h4' : 'h3'
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-[var(--radius)] border border-line bg-charcoal">
      {items.map((c, i) => {
        const program = programById[c.programId]
        const coach = coachById[c.coachId]
        return (
          <li key={c.id} className="rise-in group grid gap-3 p-4 transition-colors hover:bg-surface sm:p-5 md:grid-cols-[6.5rem_minmax(0,1fr)_auto] md:items-center md:gap-6 lg:grid-cols-[7rem_minmax(0,1.4fr)_minmax(0,1fr)_auto]" style={cssVars({ '--i': i })}>
            <div className="flex items-baseline gap-3 md:block">
              <p className="display num text-[2rem] leading-none text-white">{c.start}</p>
              <p className="num text-[0.8125rem] text-grey md:mt-1">
                <span className="sr-only">until </span>
                {endTime(c.start, c.duration)} · {c.duration} min
              </p>
            </div>
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2">
                <span className="tag tag-lime">{program.name}</span>
                <span className="text-[0.75rem] text-grey">{program.category}</span>
              </p>
              <Title className="mt-1.5 text-[1.125rem] leading-snug font-bold">
                <button type="button" onClick={() => onDetail(c.id)} className="min-h-7 text-left hover:text-lime">
                  {c.name}
                </button>
              </Title>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.875rem] text-white/85 md:col-span-2 md:col-start-2 md:row-start-2 lg:col-span-1 lg:col-start-auto lg:row-start-auto">
              <span>
                <span className="sr-only">Coach: </span>
                {coach.name}
              </span>
              <LevelMeter level={c.level} className="font-semibold" />
            </div>
            <div className="grid grid-cols-2 gap-2 md:col-start-3 md:row-span-2 md:row-start-1 md:flex md:flex-col lg:col-start-auto lg:row-span-1 lg:row-start-auto lg:flex-row">
              <button type="button" onClick={() => onDetail(c.id)} className="btn btn-sm btn-line">
                Details <span className="sr-only">for {program.name} {c.name}, {dayById[c.day].label} {c.start}</span>
              </button>
              <button type="button" onClick={() => onBook(c.id)} className="btn btn-sm btn-lime">
                Book <span className="sr-only">{program.name} {c.name}, {dayById[c.day].label} {c.start}</span>
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/* ==========================================================================
   08 — Class detail dialog (timetable entry or featured session)
   ========================================================================== */
function resolveDetail(detail: Detail) {
  if (detail.kind === 'class') {
    const c = classById[detail.id]
    return { name: c.name, programId: c.programId, level: c.level, focus: c.focus, description: c.description, coachId: c.coachId, entries: [c] }
  }
  const f = featured.find((s) => s.id === detail.id) ?? featured[0]
  return { name: f.name, programId: f.programId, level: f.level, focus: f.focus, description: f.description, coachId: f.coachId, entries: f.classIds.map((id) => classById[id]) }
}

export function ClassDialog() {
  const { state, dispatch } = useStore()
  const [last, setLast] = useState(state.detail)
  if (state.detail && state.detail !== last) setLast(state.detail)
  const close = () => dispatch({ type: 'detail', detail: null })
  const d = last ? resolveDetail(last) : null
  const program = d ? programById[d.programId] : null
  const coach = d ? coachById[d.coachId] : null

  return (
    <Modal open={state.detail !== null} onClose={close} labelledBy="class-title" className="is-scroll">
      {d && program && coach && (
        <div className="dialog-center">
          <div className="dialog-card card relative w-full max-w-4xl overflow-hidden bg-charcoal">
            <button type="button" onClick={close} className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-carbon/80 text-white hover:bg-carbon" aria-label="Close class details">
              <CloseIcon />
            </button>
            <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="relative">
                <div className="frame aspect-[16/10] rounded-none md:absolute md:inset-0 md:aspect-auto">
                  <Picture image={program.image} sizes="(min-width: 768px) 36rem, 100vw" />
                </div>
              </div>
              <div className="p-5 sm:p-8">
                <p className="flex flex-wrap items-center gap-2">
                  <span className="tag tag-lime">{program.name}</span>
                  <span className="label muted">{program.category}</span>
                </p>
                <h2 id="class-title" className="display d-lg mt-3">
                  {d.name}
                </h2>
                <p className="mt-3 text-white/85">{d.description}</p>
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-[0.875rem] sm:grid-cols-4">
                  <div>
                    <dt className="label muted">Duration</dt>
                    <dd className="num mt-1 inline-flex items-center gap-1.5 font-bold">
                      <ClockIcon size={14} className="text-lime" /> {program.duration} min
                    </dd>
                  </div>
                  <div>
                    <dt className="label muted">Level</dt>
                    <dd className="mt-1 font-semibold">
                      <LevelMeter level={d.level} />
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="label muted">Training style</dt>
                    <dd className="mt-1 font-semibold">
                      {program.style} · {d.focus}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="label text-white">What to expect</h3>
                    <ul className="mt-3 space-y-2 text-[0.875rem] text-white/85">
                      {program.expect.map((e) => (
                        <li key={e} className="flex gap-2.5">
                          <CheckIcon size={15} className="mt-0.5 shrink-0 text-lime" />
                          {e}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="label text-white">Equipment</h3>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {program.equipment.map((e) => (
                        <li key={e} className="tag">
                          {e}
                        </li>
                      ))}
                    </ul>
                    <h3 className="label mt-6 text-white">Coach</h3>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="frame size-14 shrink-0 rounded-full">
                        <Picture image={coach.image} sizes="56px" alt="" />
                      </div>
                      <div>
                        <p className="font-bold">{coach.name}</p>
                        <p className="text-[0.8125rem] text-grey">{coach.focus}</p>
                      </div>
                    </div>
                    <p className="mt-2 text-[0.8125rem] text-grey">{coach.approach} <span className="text-white/60">Fictional profile.</span></p>
                  </div>
                </div>

                <div className="mt-7 border-t border-line pt-5">
                  <h3 className="label text-white">{d.entries.length > 1 ? 'Times in the sample week' : 'Sample session'}</h3>
                  <ul className="mt-3 grid gap-2">
                    {d.entries.map((c) => (
                      <li key={c.id} className="flex flex-col gap-2 rounded-[var(--radius-sm)] border border-line p-3 sm:flex-row sm:items-center sm:justify-between">
                        <span className="num font-bold">
                          {dayById[c.day].label} · {c.start}–{endTime(c.start, c.duration)}
                          {c.name !== d.name && <span className="font-normal text-grey"> · {c.name}</span>}
                        </span>
                        <button type="button" onClick={() => dispatch({ type: 'book', classId: c.id })} className="btn btn-sm btn-lime">
                          Booking inquiry <ArrowRight size={14} className="arrow" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[0.75rem] text-grey">Demonstration schedule — no live availability is shown.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}

/* ==========================================================================
   Booking inquiry dialog (demo — nothing is sent or stored)
   ========================================================================== */
const EXPERIENCE = ['New to this format', 'Some experience', 'Train regularly'] as const
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

interface BookingValues {
  classId: string
  date: string
  name: string
  email: string
  experience: string
  note: string
}
type Errors = Partial<Record<keyof BookingValues, string>>

function validate(v: BookingValues): Errors {
  const e: Errors = {}
  if (!v.classId || !classById[v.classId]) e.classId = 'Choose a session from the sample schedule.'
  if (!v.date) e.date = 'Choose a date for this session.'
  else if (v.classId && classById[v.classId] && !upcomingDates(classById[v.classId].day).includes(v.date)) e.date = 'Choose one of the listed dates for this session.'
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!v.email.trim()) e.email = 'Enter your email address.'
  else if (!EMAIL.test(v.email.trim())) e.email = 'Enter a valid email address, e.g. name@example.com.'
  if (!v.experience) e.experience = 'Select your experience level.'
  return e
}

export function BookingDialog() {
  const { state, dispatch } = useStore()
  const close = () => dispatch({ type: 'closeBooking' })
  return (
    <Modal open={state.bookingOpen} onClose={close} labelledBy="booking-title" className="is-scroll">
      <div className="dialog-center">
        <div className="dialog-card card relative w-full max-w-2xl bg-charcoal">
          <button type="button" onClick={close} className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full text-white hover:bg-white/10" aria-label="Close booking inquiry">
            <CloseIcon />
          </button>
          <BookingForm key={state.bookingKey} initialClassId={state.bookingClassId} onClose={close} />
        </div>
      </div>
    </Modal>
  )
}

function BookingForm({ initialClassId, onClose }: { initialClassId: string | null; onClose: () => void }) {
  const [values, setValues] = useState<BookingValues>(() => ({
    classId: initialClassId ?? '',
    date: initialClassId ? upcomingDates(classById[initialClassId].day)[0] : '',
    name: '',
    email: '',
    experience: '',
    note: '',
  }))
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const selected = values.classId ? classById[values.classId] : null
  const dates = selected ? upcomingDates(selected.day) : []

  const set = <K extends keyof BookingValues>(key: K, value: BookingValues[K]) => {
    setValues((v) => {
      const next = { ...v, [key]: value }
      if (key === 'classId') next.date = value ? upcomingDates(classById[value as string].day)[0] : ''
      return next
    })
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const e = validate(values)
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setSubmitted(true)
    requestAnimationFrame(() => document.getElementById('booking-result')?.focus())
  }

  if (submitted && selected) {
    const program = programById[selected.programId]
    const rows: [string, string][] = [
      ['Class', `${program.name} — ${selected.name}`],
      ['Date', formatDate(values.date)],
      ['Start time', `${selected.start} (${selected.duration} min)`],
      ['Coach', coachById[selected.coachId].name],
      ['Name', values.name.trim()],
      ['Email', values.email.trim()],
      ['Experience', values.experience],
    ]
    if (values.note.trim()) rows.push(['Note', values.note.trim()])
    return (
      <div className="p-5 sm:p-8">
        <p className="demo-note">
          <CheckIcon size={14} /> Inquiry preview
        </p>
        <h2 id="booking-title" className="display d-md mt-3 pr-10">
          Your class inquiry summary
        </h2>
        <p id="booking-result" tabIndex={-1} role="status" className="mt-4 rounded-[var(--radius-sm)] border border-lime/50 bg-lime/10 p-4 text-[0.9375rem] text-white">
          Your class inquiry preview is ready. This is a demonstration experience; no actual class reservation has been created or sent.
        </p>
        <dl className="mt-6 divide-y divide-line border-y border-line text-[0.9375rem]">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 py-2.5">
              <dt className="text-grey">{k}</dt>
              <dd className="num font-semibold break-words">{v}</dd>
            </div>
          ))}
        </dl>
        {site.studioEmail && (
          <a
            className="btn btn-line mt-6 w-full"
            href={`mailto:${site.studioEmail}?subject=${encodeURIComponent(`Class inquiry: ${program.name} ${selected.name}`)}&body=${encodeURIComponent(rows.map(([k, v]) => `${k}: ${v}`).join('\n'))}`}
          >
            Email this inquiry to the studio
          </a>
        )}
        <p className="mt-5 text-[0.8125rem] text-grey">Your details stay on this device and disappear when you close the preview.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={() => setSubmitted(false)} className="btn btn-sm btn-line">
            Edit inquiry
          </button>
          <button type="button" onClick={onClose} className="btn btn-sm btn-lime">
            Done
          </button>
        </div>
      </div>
    )
  }

  const err = (key: keyof BookingValues) =>
    errors[key] ? (
      <p id={`bk-${key}-error`} className="field-error">
        {errors[key]}
      </p>
    ) : null
  const aria = (key: keyof BookingValues) => ({ 'aria-invalid': errors[key] ? true : undefined, 'aria-describedby': errors[key] ? `bk-${key}-error` : undefined })

  return (
    <form ref={formRef} noValidate onSubmit={submit} className="p-5 sm:p-8">
      <p className="demo-note">
        <InfoIcon size={14} /> Demonstration booking
      </p>
      <h2 id="booking-title" className="display d-md mt-3 pr-10">
        Class booking inquiry
      </h2>
      <p className="mt-2 text-[0.9375rem] text-grey">Prepare an inquiry preview for a sample class. Nothing is sent, stored or reserved.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="bk-class" className="field-label">
            Selected class *
          </label>
          <select id="bk-class" name="classId" className="field" value={values.classId} onChange={(e) => set('classId', e.target.value)} {...aria('classId')}>
            <option value="">Choose a session…</option>
            {days.map((d) => (
              <optgroup key={d.id} label={d.label}>
                {classes
                  .filter((c) => c.day === d.id)
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {d.short} {c.start} — {programById[c.programId].name} {c.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          {err('classId')}
        </div>
        <div>
          <label htmlFor="bk-date" className="field-label">
            Date *
          </label>
          <select id="bk-date" name="date" className="field num" value={values.date} onChange={(e) => set('date', e.target.value)} disabled={!selected} {...aria('date')}>
            {!selected && <option value="">Choose a class first</option>}
            {dates.map((iso) => (
              <option key={iso} value={iso}>
                {formatDate(iso)}
              </option>
            ))}
          </select>
          {err('date')}
        </div>
        <div>
          <label htmlFor="bk-time" className="field-label">
            Start time
          </label>
          <input id="bk-time" className="field num" readOnly value={selected ? `${selected.start} – ${endTime(selected.start, selected.duration)}` : '—'} aria-describedby="bk-time-hint" />
          <p id="bk-time-hint" className="mt-1.5 text-[0.75rem] text-grey">
            Set by the selected class.
          </p>
        </div>
        <div>
          <label htmlFor="bk-name" className="field-label">
            Name *
          </label>
          <input id="bk-name" name="name" className="field" autoComplete="name" value={values.name} onChange={(e) => set('name', e.target.value)} {...aria('name')} />
          {err('name')}
        </div>
        <div>
          <label htmlFor="bk-email" className="field-label">
            Email *
          </label>
          <input id="bk-email" name="email" type="email" inputMode="email" className="field" autoComplete="email" value={values.email} onChange={(e) => set('email', e.target.value)} {...aria('email')} />
          {err('email')}
        </div>
        <fieldset className="sm:col-span-2" aria-describedby={errors.experience ? 'bk-experience-error' : undefined}>
          <legend className="field-label">Experience level *</legend>
          <div className="flex flex-wrap gap-2">
            {EXPERIENCE.map((x) => (
              <label key={x} className="chip cursor-pointer has-checked:border-lime has-checked:bg-lime has-checked:text-carbon has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-lime">
                <input type="radio" name="experience" value={x} checked={values.experience === x} onChange={() => set('experience', x)} className="sr-only" />
                {x}
              </label>
            ))}
          </div>
          {err('experience')}
        </fieldset>
        <div className="sm:col-span-2">
          <label htmlFor="bk-note" className="field-label">
            Note <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <textarea id="bk-note" name="note" className="field" maxLength={400} value={values.note} onChange={(e) => set('note', e.target.value)} placeholder="Anything the coach should know about your goals or first visit" />
          <p className="mt-1.5 text-[0.75rem] text-grey">Please don’t include health information — speak to a professional about any health concerns.</p>
        </div>
      </div>

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.75rem] text-grey">* Required. Demonstration only.</p>
        <button type="submit" className="btn btn-lime">
          Prepare inquiry preview <ArrowRight className="arrow" />
        </button>
      </div>
    </form>
  )
}
