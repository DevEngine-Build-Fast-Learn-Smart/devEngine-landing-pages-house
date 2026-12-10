import { useRef, useState, type FormEvent } from 'react'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { descriptor, families, formatBDT, looks, styles, type Family, type Look, type StyleId } from '../data/catalog.ts'
import { fitGuide } from '../data/content.ts'
import { images } from '../data/images.ts'
import { match, type Answers, type Match } from '../lib/finder.ts'
import { useShop } from '../lib/shop.tsx'

const EMPTY: Answers = { style: null, finish: null, look: null }

function Question<T extends string>({ name, legend, step, options, value, onChange }: {
  name: string
  legend: string
  step: string
  options: Array<{ value: T; label: string }>
  value: T | null
  onChange: (v: T) => void
}) {
  return (
    <fieldset className="q">
      <legend className="q__legend"><span className="num">{step}</span> {legend}</legend>
      <div className="q__row">
        {options.map((o) => (
          <label key={o.value} className="pill">
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function Finder() {
  const { open } = useShop()
  const [answers, setAnswers] = useState<Answers>(EMPTY)
  const [results, setResults] = useState<Match[] | null>(null)
  const [error, setError] = useState('')
  const resultsRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const set = <K extends keyof Answers>(key: K) => (v: Answers[K]) => {
    setAnswers((a) => ({ ...a, [key]: v }))
    setError('')
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!answers.style && !answers.finish && !answers.look) {
      setError('Choose at least one answer to see matching frames.')
      return
    }
    setResults(match(answers))
    window.requestAnimationFrame(() => resultsRef.current?.focus())
  }

  const restart = () => {
    setAnswers(EMPTY)
    setResults(null)
    setError('')
    window.requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>('input')?.focus())
  }

  return (
    <section id="finder" className="section finder" aria-labelledby="finder-title">
      <div className="shell finder__grid">
        <div className="finder__visual" data-reveal>
          <Picture image={images.finder} sizes="(min-width: 1024px) 34vw, 92vw" className="finder__img" />
          <p className="finder__badge"><span className="num">3</span> questions · no camera, no face scan</p>
        </div>

        <div className="finder__main">
          <div data-reveal>
            <p className="eyebrow"><span className="num">04</span> Frame guide</p>
            <h2 id="finder-title" className="display-2">Your Style. <em>Your Perspective.</em></h2>
            <p className="section-lede">Find a frame that feels like you.</p>
          </div>

          {results === null ? (
            <form ref={formRef} className="finder__form" onSubmit={submit} noValidate>
              <Question<StyleId> name="f-style" step="01" legend="Which silhouette draws you in?" options={styles.map((s) => ({ value: s.id, label: s.name }))} value={answers.style} onChange={set('style')} />
              <Question<Family> name="f-finish" step="02" legend="Which frame finish?" options={families.map((f) => ({ value: f, label: f }))} value={answers.finish} onChange={set('finish')} />
              <Question<Look> name="f-look" step="03" legend="Which look feels most like you?" options={looks.map((l) => ({ value: l, label: l }))} value={answers.look} onChange={set('look')} />
              <div className="finder__submit">
                <button type="submit" className="btn btn--ink">Show my frames <Icon name="arrow" className="size-4" /></button>
                <p className={error ? 'field-error' : 'field-hint'} role={error ? 'alert' : undefined}>
                  {error || 'A simple matching rule on your answers — silhouette first, then finish, then look.'}
                </p>
              </div>
            </form>
          ) : (
            <div ref={resultsRef} tabIndex={-1} className="results" aria-labelledby="results-title">
              <div className="results__head">
                <h3 id="results-title" className="results__title">
                  {results.length ? `${results.length} frames for you` : 'No close match'}
                </h3>
                <button type="button" className="text-link" onClick={restart}><Icon name="restart" className="size-4" /> Start again</button>
              </div>
              <p className="field-hint">
                You chose: {[answers.style && styles.find((s) => s.id === answers.style)?.name, answers.finish, answers.look].filter(Boolean).join(' · ')}
              </p>
              {results.length === 0 ? (
                <p className="results__empty">Nothing matched those answers. Try another combination or browse every frame.</p>
              ) : (
                <ol className="results__list">
                  {results.map((m, i) => (
                    <li key={m.product.id} className="result">
                      <Picture image={images[m.product.image]} sizes="96px" className="result__img" decorative />
                      <div className="result__main">
                        <p className="result__rank num">0{i + 1}</p>
                        <p className="result__name">{m.product.code} <span>{descriptor(m.product)}</span></p>
                        <p className="result__why">{m.reasons.join(' · ')}</p>
                        <p className="result__price num">{formatBDT(m.product.price)} · {m.frame}</p>
                      </div>
                      <button type="button" className="btn btn--line btn--sm" onClick={() => open({ type: 'quick', id: m.product.id, frame: m.frame })}>
                        View Frame<span className="sr-only"> {m.product.code}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}

          <details className="fit">
            <summary>
              <span><Icon name="ruler" className="size-4" /> Fit guide — reading frame measurements</span>
              <Icon name="plus" className="fit__icon size-4" />
            </summary>
            <div className="fit__body">
              <div className="fit__diagram" aria-hidden="true">
                <svg viewBox="0 0 320 140" className="fit__svg">
                  <circle cx="92" cy="62" r="40" />
                  <circle cx="228" cy="62" r="40" />
                  <path d="M132 56c12-8 44-8 56 0" />
                  <path d="M52 52 18 40M268 52l34-12" />
                  <path className="fit__dim" d="M52 114h80M188 114h80M132 14h56" />
                  <text x="92" y="132">lens width</text>
                  <text x="160" y="9">bridge</text>
                  <text x="228" y="132">lens width</text>
                </svg>
              </div>
              <dl className="fit__list">
                {fitGuide.map((f) => (
                  <div key={f.term}><dt>{f.term}</dt><dd>{f.body}</dd></div>
                ))}
              </dl>
              <div className="fit__example">
                <p className="fit__tag">Example only</p>
                <p>
                  A temple arm printed <strong className="num">52 □ 20 — 145</strong> would mean a 52 mm lens, a 20 mm
                  bridge and a 145 mm temple. Comparing these with a pair you already find comfortable is a simple
                  starting point. There is no single “right” size for any face shape, and SOLAIRE measurements are
                  illustrative.
                </p>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  )
}
