import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Heading } from '../components/ui/Heading.tsx'
import { ArrowRight, BottleIcon, ChatIcon, CheckIcon, ClockIcon, CloseIcon, InfoIcon, MinusIcon, ShirtIcon, ShoeIcon } from '../components/ui/Icons.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { comparison, introPackages, planById, plans, type IntroPackageId, type PlanId } from '../data/memberships.ts'
import { site } from '../data/site.ts'
import { scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import { useStore, type Inquiry } from '../state/store.tsx'

/* ==========================================================================
   11 — Membership (illustrative values; plan selector, intro package, comparison)
   ========================================================================== */
export function Membership() {
  const { dispatch } = useStore()
  const [selected, setSelected] = useState<PlanId>('core')
  const [intro, setIntro] = useState<IntroPackageId>('none')
  const [compare, setCompare] = useState(false)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const plan = planById[selected]
  const introPkg = introPackages.find((p) => p.id === intro) ?? introPackages[0]

  const onKey = (event: KeyboardEvent) => {
    const i = plans.findIndex((p) => p.id === selected)
    let n = -1
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') n = (i + 1) % plans.length
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') n = (i - 1 + plans.length) % plans.length
    if (n < 0) return
    event.preventDefault()
    setSelected(plans[n].id)
    refs.current[n]?.focus()
  }

  return (
    <section id="membership" aria-labelledby="membership-title" className="section bg-charcoal">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Heading
            id="membership-title"
            eyebrow="Membership"
            title="Choose how you move."
            intro="Three illustrative plans, from a first look at the studio to flexible access across every program. Select a plan to see its details."
          />
          <p className="demo-note shrink-0 rounded-full border border-line px-4 py-2" data-reveal="">
            <InfoIcon size={14} /> Demonstration prices — not real offers
          </p>
        </div>

        <div role="radiogroup" aria-label="Membership plan" onKeyDown={onKey} className="mt-12 grid gap-3 md:grid-cols-3 md:gap-4">
          {plans.map((p, i) => {
            const on = p.id === selected
            return (
              <button
                key={p.id}
                ref={(el) => {
                  refs.current[i] = el
                }}
                type="button"
                role="radio"
                aria-checked={on}
                tabIndex={on ? 0 : -1}
                onClick={() => setSelected(p.id)}
                className={`group relative flex flex-col rounded-[var(--radius)] border p-5 text-left transition-[border-color,background-color,transform] duration-300 sm:p-7 ${on ? 'border-lime bg-surface md:-translate-y-1.5' : 'border-line bg-charcoal hover:border-grey'}`}
                data-reveal=""
                style={cssVars({ '--reveal-delay': i })}
              >
                <span className="flex flex-wrap items-center justify-between gap-2">
                  <span className="display text-[1.9rem] leading-none">{p.name}</span>
                  {p.featured && <span className="tag tag-lime">Most balanced</span>}
                </span>
                <span className="mt-2 text-[0.9375rem] text-grey">{p.audience}</span>
                <span className="mt-6 flex items-end gap-2">
                  <span className="display num text-[clamp(3.5rem,3rem+2vw,4.75rem)] leading-[0.8] text-white">
                    <span className="align-top text-[0.45em]">$</span>
                    {p.price}
                  </span>
                  <span className="pb-1 text-[0.8125rem] font-semibold text-grey">{p.cadence}</span>
                </span>
                <span className="mt-1 text-[0.6875rem] font-bold tracking-[0.1em] text-grey uppercase">Sample price</span>
                <span className="mt-6 flex items-center gap-3 border-t border-line pt-4 text-[0.8125rem] font-bold tracking-[0.06em] uppercase">
                  <span aria-hidden="true" className={`grid size-5 place-items-center rounded-full border-2 ${on ? 'border-lime bg-lime text-carbon' : 'border-grey'}`}>
                    {on && <CheckIcon size={12} />}
                  </span>
                  {on ? 'Selected' : 'Select plan'}
                </span>
              </button>
            )
          })}
        </div>

        {/* Detail view for the selected plan */}
        <div key={selected} className="swap-in mt-4 grid gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line lg:grid-cols-12" aria-live="polite">
          <div className="bg-surface p-5 sm:p-8 lg:col-span-4">
            <p className="label accent">Plan details</p>
            <h3 className="display d-md mt-2">{plan.name}</h3>
            <ul className="mt-5 space-y-2.5">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-3 text-[0.9375rem]">
                  <CheckIcon size={16} className="mt-0.5 shrink-0 text-lime" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <fieldset className="bg-surface p-5 sm:p-8 lg:col-span-5">
            <legend className="sr-only">Introductory package</legend>
            <p aria-hidden="true" className="label accent">
              Introductory package
            </p>
            <p className="mt-2 text-[0.9375rem] text-grey">Optional, illustrative add-ons to help you settle in.</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {introPackages.map((p) => (
                <label
                  key={p.id}
                  className={`flex cursor-pointer flex-col rounded-[var(--radius-sm)] border p-3 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-lime ${intro === p.id ? 'border-lime bg-lime/10' : 'border-line hover:border-grey'}`}
                >
                  <input type="radio" name="intro-package" value={p.id} checked={intro === p.id} onChange={() => setIntro(p.id)} className="sr-only" />
                  <span className="flex items-center gap-2 text-[0.875rem] font-bold">
                    <span aria-hidden="true" className={`size-3 rounded-full border-2 ${intro === p.id ? 'border-lime bg-lime' : 'border-grey'}`} />
                    {p.label}
                  </span>
                  <span className="mt-1 text-[0.8125rem] text-grey">{p.note}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-col bg-carbon p-5 sm:p-8 lg:col-span-3">
            <p className="label accent">Your selection</p>
            <dl className="mt-4 space-y-3 text-[0.9375rem]">
              <div className="flex justify-between gap-3">
                <dt className="text-grey">Plan</dt>
                <dd className="font-bold">{plan.name}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-grey">Sample price</dt>
                <dd className="num font-bold">
                  ${plan.price} <span className="font-normal text-grey">{plan.cadence}</span>
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-grey">Intro</dt>
                <dd className="text-right font-bold">{introPkg.label}</dd>
              </div>
            </dl>
            <button type="button" className="btn btn-lime mt-6 w-full lg:mt-auto" onClick={() => dispatch({ type: 'inquiry', inquiry: { kind: 'membership', planId: selected, intro } })}>
              Membership inquiry <ArrowRight className="arrow" />
            </button>
            <p className="mt-3 text-[0.75rem] text-grey">No payment, account or membership is created.</p>
          </div>
        </div>

        <div className="mt-6">
          <button type="button" className="btn btn-sm btn-line" aria-expanded={compare} aria-controls="plan-compare" onClick={() => setCompare((c) => !c)}>
            {compare ? 'Hide comparison' : 'Compare all plans'}
          </button>
          <div id="plan-compare" hidden={!compare} className="mt-4">
            <div className="overflow-x-auto rounded-[var(--radius)] border border-line">
              <table className="w-full min-w-[36rem] text-left text-[0.9375rem]">
                <caption className="sr-only">Illustrative plan comparison. The selected plan is highlighted.</caption>
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="p-4 label text-grey">
                      Feature
                    </th>
                    {plans.map((p) => (
                      <th key={p.id} scope="col" className={`p-4 ${p.id === selected ? 'bg-lime text-carbon' : ''}`}>
                        <span className="display text-[1.4rem]">{p.name}</span>
                        <span className="num block text-[0.8125rem] font-semibold">${p.price}</span>
                        {p.id === selected && <span className="sr-only"> (selected)</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.label} className="border-b border-line last:border-0">
                      <th scope="row" className="p-4 font-semibold text-white/85">
                        {row.label}
                      </th>
                      {plans.map((p) => {
                        const v = row.values[p.id]
                        return (
                          <td key={p.id} className={`p-4 ${p.id === selected ? 'bg-lime/10' : ''}`}>
                            {v === true ? (
                              <>
                                <CheckIcon size={17} className="text-lime" />
                                <span className="sr-only">Included</span>
                              </>
                            ) : v === false ? (
                              <>
                                <MinusIcon size={17} className="text-grey" />
                                <span className="sr-only">Not included</span>
                              </>
                            ) : (
                              v
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   12 — First visit
   ========================================================================== */
const STEPS = [
  ['Choose Your Class', 'Discover a suitable training format — the schedule’s level filter highlights beginner-friendly sessions.'],
  ['Arrive Prepared', 'Learn what to bring and how the demonstration studio experience is structured.'],
  ['Meet Your Coach', 'Your coach introduces the session, shows each movement and is there for questions throughout.'],
  ['Move at Your Pace', 'Choose an intensity that suits you today and let the coach know about anything you need.'],
  ['Build Your Routine', 'Explore different training programs and find a rhythm that fits your week.'],
]
const TIPS = [
  { icon: ShirtIcon, title: 'Comfortable clothes', copy: 'Anything you can move freely in.' },
  { icon: ShoeIcon, title: 'Suitable footwear', copy: 'Trainers for most classes; bare feet or grip socks for FLOW and RESTORE.' },
  { icon: BottleIcon, title: 'Water bottle', copy: 'Stay hydrated through the session.' },
  { icon: ClockIcon, title: 'Arrive a little early', copy: 'Ten minutes gives time to settle in and meet the coach.' },
  { icon: ChatIcon, title: 'Ask questions', copy: 'Before class is the perfect moment to ask anything.' },
]

export function FirstVisit() {
  const { dispatch } = useStore()
  return (
    <section id="first-visit" aria-labelledby="first-visit-title" className="on-light section bg-neutral">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <Heading
            id="first-visit-title"
            eyebrow="First time at PULSEFORM"
            title="Your first session starts here."
            intro="Everyone starts somewhere. Here is how a first visit to the studio is designed to feel — welcoming, clear and at your own pace."
          />
          <ol className="mt-10 border-t border-line-light">
            {STEPS.map(([title, copy], i) => (
              <li key={title} className="group grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-b border-line-light py-5 sm:grid-cols-[5rem_minmax(0,1fr)]" data-reveal="" style={cssVars({ '--reveal-delay': i })}>
                <span className="display num text-[2.6rem] leading-none text-[#7c8379] transition-colors duration-300 group-hover:text-lime-ink sm:text-[3.4rem]">0{i + 1}</span>
                <div>
                  <h3 className="display text-[1.7rem] leading-none">{title}</h3>
                  <p className="mt-2 max-w-lg text-slate">{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <aside className="lg:col-span-5" aria-labelledby="tips-title">
          <div className="rounded-[var(--radius)] bg-charcoal p-6 text-white sm:p-8 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]" data-reveal="">
            <p className="eyebrow text-lime!">Sample information</p>
            <h3 id="tips-title" className="display d-md mt-3">
              What to bring
            </h3>
            <ul className="mt-6 space-y-4">
              {TIPS.map(({ icon: Icon, title, copy }) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lime text-carbon">
                    <Icon size={20} />
                  </span>
                  <span>
                    <span className="block font-bold">{title}</span>
                    <span className="block text-[0.875rem] text-grey">{copy}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-4 text-[0.8125rem] text-grey">
              General guidance, not a personal exercise prescription. If you have a health concern, please speak to a qualified professional first.
            </p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <button type="button" className="btn btn-lime" onClick={() => dispatch({ type: 'book', classId: null })}>
                Book a first session
              </button>
              <button type="button" className="btn btn-line" onClick={() => scrollToSection('schedule')}>
                Browse classes
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}

/* ==========================================================================
   Membership / consultation inquiry dialog (demo — nothing is sent or stored)
   ========================================================================== */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function InquiryDialog() {
  const { state, dispatch } = useStore()
  const [last, setLast] = useState<Inquiry | null>(state.inquiry)
  if (state.inquiry && state.inquiry !== last) setLast(state.inquiry)
  const close = () => dispatch({ type: 'inquiry', inquiry: null })
  return (
    <Modal open={state.inquiry !== null} onClose={close} labelledBy="inquiry-title" className="is-scroll">
      <div className="dialog-center">
        <div className="dialog-card card relative w-full max-w-xl bg-charcoal">
          <button type="button" onClick={close} className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full text-white hover:bg-white/10" aria-label="Close inquiry">
            <CloseIcon />
          </button>
          {last && <InquiryForm key={JSON.stringify(last)} inquiry={last} onClose={close} />}
        </div>
      </div>
    </Modal>
  )
}

function InquiryForm({ inquiry, onClose }: { inquiry: Inquiry; onClose: () => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [done, setDone] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const isMembership = inquiry.kind === 'membership'
  const plan = isMembership ? planById[inquiry.planId] : null
  const intro = isMembership ? introPackages.find((p) => p.id === inquiry.intro) : null
  const title = isMembership ? 'Membership inquiry' : 'Personal training consultation'

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const e: typeof errors = {}
    if (!name.trim()) e.name = 'Enter your name.'
    if (!email.trim()) e.email = 'Enter your email address.'
    else if (!EMAIL.test(email.trim())) e.email = 'Enter a valid email address, e.g. name@example.com.'
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setDone(true)
    requestAnimationFrame(() => document.getElementById('inquiry-result')?.focus())
  }

  const summary: [string, string][] = [
    ...(plan ? ([['Plan', `${plan.name} — $${plan.price} ${plan.cadence} (sample)`], ['Intro package', intro?.label ?? '—']] as [string, string][]) : [['Service', 'One-to-one consultation (concept)'] as [string, string]]),
    ['Name', name.trim()],
    ['Email', email.trim()],
    ...(note.trim() ? [['Note', note.trim()] as [string, string]] : []),
  ]

  if (done) {
    return (
      <div className="p-5 sm:p-8">
        <p className="demo-note">
          <CheckIcon size={14} /> Inquiry preview
        </p>
        <h2 id="inquiry-title" className="display d-md mt-3 pr-10">
          {title} summary
        </h2>
        <p id="inquiry-result" tabIndex={-1} role="status" className="mt-4 rounded-[var(--radius-sm)] border border-lime/50 bg-lime/10 p-4 text-[0.9375rem]">
          Your {isMembership ? 'membership' : 'consultation'} inquiry preview is ready. This is a demonstration experience: no payment has been taken, no account or
          membership has been created, and nothing has been sent.
        </p>
        <dl className="mt-6 divide-y divide-line border-y border-line text-[0.9375rem]">
          {summary.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-3 py-2.5">
              <dt className="text-grey">{k}</dt>
              <dd className="num font-semibold break-words">{v}</dd>
            </div>
          ))}
        </dl>
        {site.studioEmail && (
          <a className="btn btn-line mt-6 w-full" href={`mailto:${site.studioEmail}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(summary.map(([k, v]) => `${k}: ${v}`).join('\n'))}`}>
            Email this inquiry to the studio
          </a>
        )}
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={() => setDone(false)} className="btn btn-sm btn-line">
            Edit inquiry
          </button>
          <button type="button" onClick={onClose} className="btn btn-sm btn-lime">
            Done
          </button>
        </div>
      </div>
    )
  }

  return (
    <form ref={formRef} noValidate onSubmit={submit} className="p-5 sm:p-8">
      <p className="demo-note">
        <InfoIcon size={14} /> Demonstration only
      </p>
      <h2 id="inquiry-title" className="display d-md mt-3 pr-10">
        {title}
      </h2>
      {plan ? (
        <p className="mt-3 rounded-[var(--radius-sm)] border border-line p-3 text-[0.9375rem]">
          <span className="font-bold">{plan.name}</span> · <span className="num">${plan.price}</span> {plan.cadence} <span className="text-grey">(sample price)</span>
          <br />
          <span className="text-grey">Intro package:</span> {intro?.label}
        </p>
      ) : (
        <p className="mt-2 text-[0.9375rem] text-grey">Share a little about what you would like from one-to-one coaching. This preview is not sent to a trainer.</p>
      )}
      <p className="mt-3 text-[0.8125rem] text-grey">
        PULSEFORM is fictional: there is no payment, account, subscription or real class access. Your details stay on this device.
      </p>
      <div className="mt-6 grid gap-4">
        <div>
          <label htmlFor="iq-name" className="field-label">
            Name *
          </label>
          <input id="iq-name" name="name" className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? 'iq-name-error' : undefined} />
          {errors.name && (
            <p id="iq-name-error" className="field-error">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="iq-email" className="field-label">
            Email *
          </label>
          <input id="iq-email" name="email" type="email" inputMode="email" className="field" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? 'iq-email-error' : undefined} />
          {errors.email && (
            <p id="iq-email-error" className="field-error">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="iq-note" className="field-label">
            {isMembership ? 'Questions' : 'What would you like to work on?'} <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <textarea id="iq-note" name="note" className="field" maxLength={400} value={note} onChange={(e) => setNote(e.target.value)} />
          <p className="mt-1.5 text-[0.75rem] text-grey">Please don’t include health information.</p>
        </div>
      </div>
      <button type="submit" className="btn btn-lime mt-7 w-full sm:w-auto">
        Prepare inquiry preview <ArrowRight className="arrow" />
      </button>
    </form>
  )
}
