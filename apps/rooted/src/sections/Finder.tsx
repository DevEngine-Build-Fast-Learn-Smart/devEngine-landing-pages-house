import { useRef, useState, type CSSProperties } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { describe, formatBDT, petLabel } from '../data/catalog.ts'
import { primers } from '../data/content.ts'
import { images } from '../data/images.ts'
import { BUDGETS, CARE, LIGHTS, ROOMS, SIZES, match, unverifiedLight, type Answers } from '../lib/finder.ts'
import { useShop } from '../lib/shop.tsx'

const steps = [
  { key: 'room', q: 'Where will the plant live?', options: ROOMS },
  { key: 'light', q: 'How much natural light is available?', options: LIGHTS },
  { key: 'size', q: 'What plant size do you prefer?', options: SIZES },
  { key: 'care', q: 'How much care are you comfortable providing?', options: CARE },
  { key: 'budget', q: 'What is your approximate budget?', options: BUDGETS },
] as const

function Results({ answers, restart }: { answers: Required<Answers>; restart: () => void }) {
  const { add, open, isSaved, toggleSaved } = useShop()
  const results = match(answers)
  return (
    <div className="finder__results" aria-live="polite">
      <div className="finder__summary">
        <p className="eyebrow">Your matches</p>
        <p className="finder__chips">
          {Object.values(answers).map((v) => <span key={v} className="chip">{v}</span>)}
        </p>
      </div>
      {results.length ? (
        <ul className="matches">
          {results.map((m, i) => {
            const saved = isSaved(m.product.id)
            return (
              <li key={m.product.id} className="match" style={{ '--i': i } as CSSProperties}>
                <Picture image={images[m.product.images[0]]} sizes="(min-width: 900px) 160px, 30vw" className="match__img" decorative />
                <div className="match__body">
                  <h3 className="match__name">{m.product.name}</h3>
                  <p className="match__latin">{m.product.botanical}</p>
                  <ul className="match__why">
                    {m.reasons.map((r) => <li key={r}><Icon name="check" className="size-3.5" /> {r}</li>)}
                    {m.cautions.map((r) => <li key={r} className="is-caution"><Icon name="info" className="size-3.5" /> {r}</li>)}
                    <li className="is-caution"><Icon name="paw" className="size-3.5" /> {petLabel(m.product.pet)}</li>
                  </ul>
                  <div className="match__actions">
                    <button type="button" className="btn btn--ink btn--sm" onClick={() => add(m.product, m.config)}>
                      Add · {formatBDT(m.price)}
                    </button>
                    <button type="button" className="text-link" onClick={() => open({ type: 'quick', id: m.product.id })}>Details & care</button>
                    <button type="button" className="text-link" aria-pressed={saved} onClick={() => toggleSaved(m.product)}>
                      {saved ? 'Saved' : 'Save'}
                    </button>
                  </div>
                  <p className="match__config">Adds: {describe(m.product, m.config)}</p>
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="finder__empty">
          <p><strong>No verified match for that combination.</strong></p>
          <p>Try a different light level or a higher budget. We only recommend a plant when our sources support the light you have.</p>
        </div>
      )}
      <p className="finder__fine">
        Matching is a simple, transparent rule set — not AI. {unverifiedLight.length} plants (
        {unverifiedLight.map((p) => p.name.toLowerCase()).join(', ')}) are never matched because their light needs are not yet verified from our sources.
      </p>
      <button type="button" className="btn btn--line" onClick={restart}>
        <Icon name="restart" className="size-4" /> Start again
      </button>
    </div>
  )
}

export function Finder() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const panel = useRef<HTMLDivElement>(null)
  const done = step >= steps.length
  const current = steps[Math.min(step, steps.length - 1)]

  const go = (n: number) => {
    setStep(n)
    window.requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }))
  }
  const choose = (value: string) => {
    setAnswers((a) => ({ ...a, [current.key]: value }))
    go(step + 1)
  }
  const restart = () => {
    setAnswers({})
    go(0)
  }

  return (
    <section id="finder" className="section" aria-labelledby="finder-title">
      <div className="shell finder">
        <div className="finder__intro" data-reveal>
          <p className="eyebrow"><span className="num">04</span> Plant finder</p>
          <h2 id="finder-title" className="display-2">Not sure where <em>to start?</em></h2>
          <p className="section-lede">Find plants that better match your space, light, and everyday routine.</p>
          <ol className="primers">
            {primers.map((p, i) => (
              <li key={p.title} className="primer">
                <span className="primer__n num">0{i + 1}</span>
                <div>
                  <h3 className="primer__t">{p.title}</h3>
                  <p className="primer__b">{p.body}</p>
                  <p className="primer__s">{p.source}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="finder__card" data-reveal>
          <div className="finder__progress" aria-hidden="true">
            {steps.map((s, i) => <span key={s.key} className={i < step ? 'is-done' : i === step ? 'is-now' : ''} />)}
          </div>
          <div ref={panel} tabIndex={-1} className="finder__panel" key={done ? 'done' : step}>
            {done ? (
              <Results answers={answers as Required<Answers>} restart={restart} />
            ) : (
              <fieldset className="finder__step">
                <legend>
                  <span className="finder__count num">Step {step + 1} of {steps.length}</span>
                  <span className="finder__q">{current.q}</span>
                </legend>
                <div className="finder__options">
                  {current.options.map((o) => (
                    <button
                      key={o}
                      type="button"
                      className="finder__opt"
                      aria-pressed={answers[current.key] === o}
                      onClick={() => choose(o)}
                    >
                      {o}
                      <Icon name="arrow" className="size-4" />
                    </button>
                  ))}
                </div>
                {step > 0 && (
                  <button type="button" className="text-link mt-5" onClick={() => go(step - 1)}>
                    <Icon name="left" className="size-4" /> Back
                  </button>
                )}
              </fieldset>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
