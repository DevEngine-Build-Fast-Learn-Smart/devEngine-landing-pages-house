import { useMemo, useState } from 'react'
import { Icon } from '../components/Icon.tsx'
import { ProductArt } from '../components/ProductArt.tsx'
import {
  concealerShades,
  foundationShades,
  fromPrice,
  money,
  productBySlug,
  productsIn,
  type Depth,
  type Product,
  type Undertone,
} from '../data/catalog.ts'
import { finderQuestions } from '../data/content.ts'
import { matchBeautyFinder, type FinderAnswers } from '../lib/filters.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

/* ================================================================ BEAUTY FINDER */

export function BeautyFinderView() {
  const { add, toggleSaved, isSaved } = useShop()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<FinderAnswers>({})
  const [done, setDone] = useState(false)

  const currentQuestion = finderQuestions[step]
  const matches = useMemo(() => matchBeautyFinder(answers), [answers])

  const selectOption = (value: string) => {
    const next = { ...answers, [currentQuestion.key]: value }
    setAnswers(next)
    if (step < finderQuestions.length - 1) {
      setStep((s) => s + 1)
    } else {
      setDone(true)
    }
  }

  const restart = () => {
    setAnswers({})
    setStep(0)
    setDone(false)
  }

  return (
    <section className="shell page finder-page">
      <nav className="crumb" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Beauty Finder</span>
      </nav>

      <header className="finder-page-head">
        <p className="eyebrow">Interactive Discovery · Not Medical Advice</p>
        <h1>Discover your kind of <em>beauty.</em></h1>
        <p className="page-lead">
          A transparent six-step shopping preference guide matched deterministically against the 29 fictional products
          in the GLOSSÉ sample catalogue.
        </p>
      </header>

      <div className="finder-card">
        <div className="finder-progress-bar" aria-label="Quiz progress">
          <div
            className="finder-progress-fill"
            style={{ width: `${done ? 100 : Math.round(((step + 1) / finderQuestions.length) * 100)}%` }}
          />
        </div>

        {!done ? (
          <div className="finder-step-body">
            <div className="finder-step-meta">
              <span>
                Step {step + 1} of {finderQuestions.length}
              </span>
              <button type="button" className="text-link" onClick={() => setDone(true)}>
                Skip to sample edit →
              </button>
            </div>

            <h2>{currentQuestion.title}</h2>

            <div className="finder-option-grid">
              {currentQuestion.options.map((opt) => {
                const active = answers[currentQuestion.key] === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    className={`finder-option-btn ${active ? 'is-active' : ''}`}
                    onClick={() => selectOption(opt.value)}
                  >
                    <strong>{opt.label}</strong>
                    {opt.hint && <span>{opt.hint}</span>}
                  </button>
                )
              })}
            </div>

            <div className="finder-step-nav">
              <button
                type="button"
                className="button button-outline"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                ← Back
              </button>
              <div className="finder-step-dots" aria-hidden="true">
                {finderQuestions.map((q, idx) => (
                  <span key={q.key} className={idx <= step ? 'is-on' : ''} />
                ))}
              </div>
              <button
                type="button"
                className="button button-dark"
                onClick={() => (step < finderQuestions.length - 1 ? setStep((s) => s + 1) : setDone(true))}
              >
                {step === finderQuestions.length - 1 ? 'See sample edit' : 'Next'}
              </button>
            </div>
          </div>
        ) : (
          <div className="finder-results-view">
            <div className="finder-results-head">
              <div>
                <p className="eyebrow">Your Sample Edit ({matches.length} matched pieces)</p>
                <h2>Matched from your preferences</h2>
                <p className="muted-p">
                  Shopping discovery preview only — not dermatological or clinical advice. No preferences were stored.
                </p>
              </div>
              <button type="button" className="button button-outline" onClick={restart}>
                Restart quiz
              </button>
            </div>

            <div className="finder-match-grid">
              {matches.map(({ product, reasons }) => {
                const saved = isSaved(product.id)
                return (
                  <article key={product.id} className="finder-match-card">
                    <a href={link(`product/${product.slug}`)} className={`finder-match-stage tone-${product.tone}`}>
                      <ProductArt product={product} size="card" />
                    </a>
                    <div className="finder-match-copy">
                      <p className="eyebrow">
                        {product.category.replace('-', ' & ')} · {product.type}
                      </p>
                      <h3>
                        <a href={link(`product/${product.slug}`)}>{product.name}</a>
                      </h3>
                      <p className="finder-match-sub">{product.subtitle}</p>
                      <ul className="match-reasons">
                        {reasons.map((r) => (
                          <li key={r}>
                            <Icon name="check" className="icon icon-xs" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="finder-match-foot">
                        <strong className="price-num">{money(fromPrice(product))}</strong>
                        <div className="finder-match-actions">
                          <button
                            type="button"
                            className={`icon-square ${saved ? 'is-saved' : ''}`}
                            onClick={() => toggleSaved(product)}
                            aria-pressed={saved}
                            aria-label={`Save ${product.name}`}
                          >
                            <Icon name="heart" filled={saved} className="icon icon-xs" />
                          </button>
                          <a className="button button-outline button-sm" href={link(`product/${product.slug}`)}>
                            View
                          </a>
                          <button
                            type="button"
                            className="button button-dark button-sm"
                            onClick={() => add(product)}
                          >
                            Add to bag
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ================================================================ SHADE FINDER */

const DEPTH_NOTES: Record<Depth, string> = {
  fair: 'Porcelain to light ivory complexions',
  light: 'Light beige, petal and oat tones',
  medium: 'Mid-tone sand, olive and golden beige',
  tan: 'Sun-warmed terracotta, sienna and amber',
  deep: 'Rich cedar, walnut and espresso depths',
}

const UNDERTONE_NOTES: Record<Undertone, string> = {
  cool: 'Subtle pink, rosy or berry undertones',
  neutral: 'Balanced blend of warm and cool tones',
  warm: 'Golden, peach or olive undertones',
}

export function ShadeFinderView() {
  const { add } = useShop()
  const [depth, setDepth] = useState<Depth>('medium')
  const [undertone, setUndertone] = useState<Undertone>('neutral')
  const [finishPref, setFinishPref] = useState<'natural' | 'dewy'>('natural')

  const skinVeil = productBySlug('skin-veil')!
  const softSculpt = productBySlug('soft-sculpt')!

  const depthOptions = foundationShades.filter((s) => s.depth === depth)
  const recommendedFoundation =
    depthOptions.find((s) => s.undertone === undertone && s.available) ||
    depthOptions.find((s) => s.available) ||
    foundationShades[0]

  const concealerOptions = concealerShades.filter((s) => s.depth === depth)
  const recommendedConcealer =
    concealerOptions.find((s) => s.undertone === undertone && s.available) ||
    concealerOptions.find((s) => s.available) ||
    concealerShades[0]

  const neighboringFoundation = foundationShades.filter(
    (s) => s.depth === depth && s.code !== recommendedFoundation.code,
  )

  return (
    <section className="shell page shade-finder-page">
      <nav className="crumb" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Shade Finder</span>
      </nav>

      <header className="finder-page-head">
        <p className="eyebrow">Manual Shade Studio · Camera-Free</p>
        <h1>Find a shade that feels like <em>yours.</em></h1>
        <p className="page-lead">
          Select depth, undertone and finish preference below to preview matching sample shades across SKIN VEIL
          foundation and SOFT SCULPT concealer. Illustrative matching only — no facial photos or biometric analysis.
        </p>
      </header>

      <div className="shade-finder-layout">
        <div className="shade-finder-controls">
          <fieldset className="sf-fieldset">
            <legend>1. Select shade depth</legend>
            <div className="sf-pill-grid">
              {(['fair', 'light', 'medium', 'tan', 'deep'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={depth === d}
                  className={`sf-pill ${depth === d ? 'is-active' : ''}`}
                  onClick={() => setDepth(d)}
                >
                  <strong>{d[0].toUpperCase() + d.slice(1)}</strong>
                  <small>{DEPTH_NOTES[d]}</small>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="sf-fieldset">
            <legend>2. Select undertone preference</legend>
            <div className="sf-pill-grid sf-3col">
              {(['cool', 'neutral', 'warm'] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  aria-pressed={undertone === u}
                  className={`sf-pill ${undertone === u ? 'is-active' : ''}`}
                  onClick={() => setUndertone(u)}
                >
                  <strong>{u[0].toUpperCase() + u.slice(1)}</strong>
                  <small>{UNDERTONE_NOTES[u]}</small>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="sf-fieldset">
            <legend>3. Preferred finish</legend>
            <div className="sf-pill-grid sf-2col">
              <button
                type="button"
                aria-pressed={finishPref === 'natural'}
                className={`sf-pill ${finishPref === 'natural' ? 'is-active' : ''}`}
                onClick={() => setFinishPref('natural')}
              >
                <strong>Natural Satin</strong>
                <small>SKIN VEIL — sheer, buildable second-skin finish</small>
              </button>
              <button
                type="button"
                aria-pressed={finishPref === 'dewy'}
                className={`sf-pill ${finishPref === 'dewy' ? 'is-active' : ''}`}
                onClick={() => setFinishPref('dewy')}
              >
                <strong>Soft Dewy Layering</strong>
                <small>Pair SKIN VEIL with PETAL FLUSH cream cheek colour</small>
              </button>
            </div>
          </fieldset>
        </div>

        <aside className="shade-finder-result" aria-live="polite">
          <p className="eyebrow">Illustrative Sample Pair</p>

          <div className="sf-pair-cards">
            <div className="sf-match-card">
              <div className={`sf-match-art tone-${skinVeil.tone}`}>
                <ProductArt product={skinVeil} shadeHex={recommendedFoundation.hex} size="card" />
              </div>
              <div>
                <p className="eyebrow">Foundation</p>
                <h3>
                  {recommendedFoundation.code} — {recommendedFoundation.name}
                </h3>
                <p className="sf-meta">
                  {recommendedFoundation.family} · {recommendedFoundation.undertone} undertone ·{' '}
                  {money(fromPrice(skinVeil))}
                </p>
                <div className="sf-match-actions">
                  <button
                    type="button"
                    className="button button-dark button-sm"
                    onClick={() => add(skinVeil, skinVeil.sizes[0].label, recommendedFoundation.code)}
                  >
                    Add SKIN VEIL
                  </button>
                  <a href={link('product/skin-veil')} className="text-link">
                    Details →
                  </a>
                </div>
              </div>
            </div>

            <div className="sf-match-card">
              <div className={`sf-match-art tone-${softSculpt.tone}`}>
                <ProductArt product={softSculpt} shadeHex={recommendedConcealer.hex} size="card" />
              </div>
              <div>
                <p className="eyebrow">Paired Concealer</p>
                <h3>
                  {recommendedConcealer.code} — {recommendedConcealer.name}
                </h3>
                <p className="sf-meta">
                  {recommendedConcealer.family} · {recommendedConcealer.undertone} undertone ·{' '}
                  {money(fromPrice(softSculpt))}
                </p>
                <div className="sf-match-actions">
                  <button
                    type="button"
                    className="button button-dark button-sm"
                    onClick={() => add(softSculpt, softSculpt.sizes[0].label, recommendedConcealer.code)}
                  >
                    Add SOFT SCULPT
                  </button>
                  <a href={link('product/soft-sculpt')} className="text-link">
                    Details →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {neighboringFoundation.length > 0 && (
            <div className="sf-neighbors">
              <p className="eyebrow">Neighboring {depth} shades to explore</p>
              <div className="sf-neighbor-row">
                {neighboringFoundation.map((s) => (
                  <button
                    key={s.code}
                    type="button"
                    disabled={!s.available}
                    className={`shade-chip ${!s.available ? 'is-unavailable' : ''}`}
                    onClick={() => {
                      if (s.undertone) setUndertone(s.undertone)
                    }}
                    title={`${s.code} ${s.name}${s.available ? '' : ' (sample unavailable)'}`}
                  >
                    <span className="shade-chip-dot" style={{ background: s.hex }} aria-hidden="true" />
                    <span>
                      {s.code} {s.name} ({s.undertone})
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className="demo-footnote">
            Illustrative shade suggestion only — this system does not claim clinical accuracy or determine complexion
            with certainty.
          </p>
        </aside>
      </div>
    </section>
  )
}

/* ================================================================ ROUTINE BUILDER */

type RoutineSlotKey = 'cleanse' | 'prep' | 'serum' | 'moisturise' | 'mask'

const ROUTINE_SLOTS: Array<{ key: RoutineSlotKey; label: string; types: string[]; note: string }> = [
  { key: 'cleanse', label: 'Cleanser', types: ['Cleanser'], note: 'First step to wash away the day or night.' },
  { key: 'prep', label: 'Essence / Toner', types: ['Essence', 'Toner'], note: 'Water-light prep before serum.' },
  { key: 'serum', label: 'Serum', types: ['Serum'], note: 'Concentrated fluid layer.' },
  { key: 'moisturise', label: 'Moisturizer', types: ['Moisturizer'], note: 'Seals comfort and texture.' },
  { key: 'mask', label: 'Overnight Mask', types: ['Mask'], note: 'Optional cushioned evening finish.' },
]

export function RoutineBuilderView() {
  const { addMany } = useShop()
  const [timeOfDay, setTimeOfDay] = useState<'morning' | 'evening'>('morning')
  const [stepCount, setStepCount] = useState<3 | 4 | 5>(4)
  const [choices, setChoices] = useState<Record<RoutineSlotKey, string>>({
    cleanse: 'soft-reset',
    prep: 'dewdrop',
    serum: 'quiet-current',
    moisturise: 'cloud-veil',
    mask: 'night-bloom',
  })
  const [removed, setRemoved] = useState<Partial<Record<RoutineSlotKey, boolean>>>({})

  const skincareProducts = productsIn('skincare')

  const activeSlots = ROUTINE_SLOTS.slice(0, stepCount).filter((slot) => !removed[slot.key])
  const selectedProducts = activeSlots
    .map((slot) => ({
      slot,
      product: productBySlug(choices[slot.key]) ?? skincareProducts.find((p) => slot.types.includes(p.type)),
    }))
    .filter((entry): entry is { slot: (typeof ROUTINE_SLOTS)[number]; product: Product } => Boolean(entry.product))

  const total = selectedProducts.reduce((sum, { product }) => sum + fromPrice(product), 0)

  const handleTimeChange = (nextTime: 'morning' | 'evening') => {
    setTimeOfDay(nextTime)
    if (nextTime === 'morning') {
      setChoices((c) => ({ ...c, cleanse: 'soft-reset', moisturise: 'cloud-veil' }))
      if (stepCount === 5) setStepCount(4)
    } else {
      setChoices((c) => ({ ...c, cleanse: 'milk-rinse', mask: 'night-bloom' }))
      if (stepCount < 4) setStepCount(4)
    }
  }

  const resetRoutine = () => {
    setRemoved({})
    setTimeOfDay('morning')
    setStepCount(4)
    setChoices({
      cleanse: 'soft-reset',
      prep: 'dewdrop',
      serum: 'quiet-current',
      moisturise: 'cloud-veil',
      mask: 'night-bloom',
    })
  }

  return (
    <section className="shell page routine-page">
      <nav className="crumb" aria-label="Breadcrumb">
        <a href={link('')}>Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Skincare Routine Builder</span>
      </nav>

      <header className="finder-page-head">
        <p className="eyebrow">Guided Shopping Experience · Sample Routine</p>
        <h1>Make room for your <em>ritual.</em></h1>
        <p className="page-lead">
          Choose morning or evening and how many steps you prefer. Swap or remove products in sequence — labelled as a
          sample beauty routine for shopping convenience, not an individualised treatment plan.
        </p>
      </header>

      <div className="routine-controls-bar">
        <fieldset className="routine-toggle-group">
          <legend>1. Time of day</legend>
          <div className="segmented-pills">
            <button
              type="button"
              aria-pressed={timeOfDay === 'morning'}
              className={timeOfDay === 'morning' ? 'is-active' : ''}
              onClick={() => handleTimeChange('morning')}
            >
              Morning ritual
            </button>
            <button
              type="button"
              aria-pressed={timeOfDay === 'evening'}
              className={timeOfDay === 'evening' ? 'is-active' : ''}
              onClick={() => handleTimeChange('evening')}
            >
              Evening ritual
            </button>
          </div>
        </fieldset>

        <fieldset className="routine-toggle-group">
          <legend>2. Number of steps</legend>
          <div className="segmented-pills">
            {([3, 4, 5] as const).map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={stepCount === n}
                className={stepCount === n ? 'is-active' : ''}
                onClick={() => {
                  setStepCount(n)
                  setRemoved({})
                }}
              >
                {n} steps
              </button>
            ))}
          </div>
        </fieldset>

        <button type="button" className="button button-outline button-sm" onClick={resetRoutine}>
          Start again
        </button>
      </div>

      <div className="routine-layout">
        <div className="routine-steps-list">
          {ROUTINE_SLOTS.slice(0, stepCount).map((slot, index) => {
            const options = skincareProducts.filter((p) => slot.types.includes(p.type))
            const isRemoved = Boolean(removed[slot.key])
            const current = productBySlug(choices[slot.key]) ?? options[0]

            return (
              <article key={slot.key} className={`routine-step-card ${isRemoved ? 'is-removed' : ''}`}>
                <div className="routine-step-num">0{index + 1}</div>

                {!isRemoved && current ? (
                  <>
                    <a href={link(`product/${current.slug}`)} className={`routine-step-art tone-${current.tone}`}>
                      <ProductArt product={current} size="thumb" />
                    </a>

                    <div className="routine-step-body">
                      <p className="eyebrow">
                        {slot.label} · {slot.note}
                      </p>
                      <h3>
                        <a href={link(`product/${current.slug}`)}>{current.name}</a>
                      </h3>
                      <p className="muted-p">
                        {current.subtitle} — {current.texture}
                      </p>

                      {options.length > 1 && (
                        <label className="routine-swap-label">
                          <span>Replace product:</span>
                          <select
                            value={current.slug}
                            onChange={(e) => setChoices((prev) => ({ ...prev, [slot.key]: e.target.value }))}
                          >
                            {options.map((opt) => (
                              <option key={opt.slug} value={opt.slug}>
                                {opt.name} — {opt.subtitle} ({money(fromPrice(opt))})
                              </option>
                            ))}
                          </select>
                        </label>
                      )}
                    </div>

                    <div className="routine-step-end">
                      <strong className="price-num">{money(fromPrice(current))}</strong>
                      <button
                        type="button"
                        className="bag-remove-btn"
                        onClick={() => setRemoved((prev) => ({ ...prev, [slot.key]: true }))}
                      >
                        Remove step
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="routine-step-removed">
                    <span>{slot.label} skipped</span>
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => setRemoved((prev) => ({ ...prev, [slot.key]: false }))}
                    >
                      Restore step
                    </button>
                  </div>
                )}
              </article>
            )
          })}
        </div>

        <aside className="routine-summary-box">
          <p className="eyebrow">Proposed {timeOfDay} sequence</p>
          <h2>Sample Beauty Routine</h2>
          <p className="muted-p">
            Ordered lightest to richest texture for shopping convenience — not an individualised skin treatment plan.
          </p>

          <ol className="routine-summary-list">
            {selectedProducts.map(({ slot, product }) => (
              <li key={slot.key}>
                <span>
                  <small>{slot.label}</small>
                  <strong>{product.name}</strong>
                </span>
                <b className="price-num">{money(fromPrice(product))}</b>
              </li>
            ))}
          </ol>

          <div className="routine-summary-total">
            <span>Selected routine total</span>
            <strong className="price-num">{money(total)}</strong>
          </div>

          <button
            type="button"
            className="button button-dark full-width"
            disabled={selectedProducts.length === 0}
            onClick={() => addMany(selectedProducts.map(({ product }) => ({ product })))}
          >
            Add all {selectedProducts.length} products to bag
          </button>
        </aside>
      </div>
    </section>
  )
}
