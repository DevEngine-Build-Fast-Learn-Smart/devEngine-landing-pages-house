import { useRef, useState } from 'react'
import { quiz } from '../../data/quizzes.ts'
import { useProgress } from '../../lib/store.tsx'
import { cssVars } from '../../lib/style.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { Icon } from '../art/Icon.tsx'
import { Ring } from '../art/Ring.tsx'
import { SectionHead } from '../ui/SectionHead.tsx'

const letters = ['A', 'B', 'C', 'D']

/** Module knowledge check: select → submit → feedback + explanation → next → final score. */
export function Quiz() {
  const { recordQuiz, state, announce } = useProgress()
  const [index, setIndex] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [finished, setFinished] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const q = quiz[index]
  const correct = submitted && pick === q.answer
  const score = answers.filter(Boolean).length
  const best = state.quiz.reduce((m, a) => Math.max(m, a.score), 0)

  const submit = () => {
    if (pick === null) return
    setSubmitted(true)
    setAnswers((a) => [...a, pick === q.answer])
  }
  const next = () => {
    if (index === quiz.length - 1) {
      const final = answers.filter(Boolean).length
      setFinished(true)
      recordQuiz(final, quiz.length)
      announce(`Knowledge check complete. You scored ${final} out of ${quiz.length}. The lesson is marked complete.`)
    } else {
      setIndex(index + 1)
      setPick(null)
      setSubmitted(false)
    }
    window.setTimeout(() => headingRef.current?.focus(), 30)
  }
  const restart = () => {
    setIndex(0)
    setPick(null)
    setSubmitted(false)
    setAnswers([])
    setFinished(false)
    window.setTimeout(() => headingRef.current?.focus(), 30)
  }

  return (
    <section id="practice" aria-labelledby="practice-title" className="section bg-white">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead num="07" label="Knowledge check" id="practice-title" title="Check what you’ve learned." intro="Five questions on module 3. Each answer comes with an explanation, and finishing the check completes the lesson in your demo progress." />
          <p className="mt-6 flex items-start gap-2 rounded-xl bg-yellow-soft p-4 text-sm text-[#6b4a00]" data-reveal>
            <Icon name="info" className="mt-0.5 size-4" /> Sample practice questions — not an accredited assessment.
          </p>
          {state.quiz.length > 0 && (
            <p className="mt-4 text-sm text-muted">
              Best score in this browser: <span className="num font-semibold text-ink">{best}/{quiz.length}</span> · {state.quiz.length} {state.quiz.length === 1 ? 'attempt' : 'attempts'}
            </p>
          )}
        </div>

        <div className="lg:col-span-7 lg:col-start-6" data-reveal>
          <div className="card relative overflow-hidden p-6 sm:p-9">
            <div className="dot-grid pointer-events-none absolute -top-10 -right-10 size-48 opacity-70" aria-hidden="true" />
            {!finished ? (
              <div key={index} className="swap-in relative">
                <div className="flex items-center justify-between gap-4">
                  <p className="num text-sm font-semibold text-cobalt">
                    Question {index + 1} of {quiz.length}
                  </p>
                  <ol className="flex gap-1.5" aria-label="Quiz progress">
                    {quiz.map((item, i) => (
                      <li key={item.id} className={`h-1.5 w-7 rounded-full transition-colors ${i < answers.length ? (answers[i] ? 'bg-success' : 'bg-error-ink/70') : i === index ? 'bg-cobalt' : 'bg-line'}`}>
                        <span className="sr-only">
                          Question {i + 1}: {i < answers.length ? (answers[i] ? 'correct' : 'incorrect') : i === index ? 'current' : 'not answered'}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                <fieldset className="mt-6">
                  <legend>
                    <h3 ref={headingRef} tabIndex={-1} className="heading text-[clamp(1.375rem,1.1rem+1vw,1.875rem)]">
                      {q.question}
                    </h3>
                  </legend>
                  <div className="mt-6 grid gap-3">
                    {q.options.map((o, i) => {
                      const state = submitted ? (i === q.answer ? 'correct' : i === pick ? 'wrong' : undefined) : undefined
                      return (
                        <label key={o} data-state={state} className={`opt flex cursor-pointer items-center gap-4 rounded-2xl bg-paper p-4 ring-1 ring-line ${!submitted ? 'hover:ring-ink has-[:checked]:bg-blue-soft has-[:checked]:ring-2 has-[:checked]:ring-cobalt' : 'cursor-default'} ${state === 'wrong' ? 'shake' : ''}`}>
                          <input type="radio" name="quiz-option" className="sr-only" checked={pick === i} disabled={submitted} onChange={() => setPick(i)} />
                          <span className={`grid size-8 shrink-0 place-items-center rounded-lg font-display text-sm font-semibold ${state === 'correct' ? 'bg-success-ink text-white' : state === 'wrong' ? 'bg-error-ink text-white' : pick === i ? 'bg-cobalt text-white' : 'bg-white ring-1 ring-line-strong'}`}>
                            {state === 'correct' ? <Icon name="check" className="size-4" strokeWidth={2.5} /> : state === 'wrong' ? <Icon name="close" className="size-4" strokeWidth={2.5} /> : letters[i]}
                          </span>
                          <span className="font-medium">{o}</span>
                          {state && <span className="sr-only">{state === 'correct' ? ' — correct answer' : ' — your answer, incorrect'}</span>}
                        </label>
                      )
                    })}
                  </div>
                </fieldset>

                <div role="status" aria-live="polite">
                  {submitted && (
                    <div className={`pop mt-6 rounded-2xl p-5 ${correct ? 'bg-mint' : 'bg-[#fdecea]'}`}>
                      <p className={`flex items-center gap-2 font-semibold ${correct ? 'text-success-ink' : 'text-error-ink'}`}>
                        <Icon name={correct ? 'check' : 'info'} className="size-5" /> {correct ? 'Correct!' : `Not quite — the answer is “${q.options[q.answer]}”.`}
                      </p>
                      <p className="mt-2 text-[0.9375rem]">{q.explanation}</p>
                    </div>
                  )}
                </div>

                <div className="mt-7 flex justify-end">
                  {!submitted ? (
                    <button type="button" className="btn btn-primary" disabled={pick === null} onClick={submit}>
                      Submit answer
                    </button>
                  ) : (
                    <button type="button" className="btn btn-ink" onClick={next}>
                      {index === quiz.length - 1 ? 'See your score' : 'Next question'} <Icon name="arrow" className="arrow size-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="swap-in relative text-center">
                <Ring share={score / quiz.length} size={128} stroke={10} color={score >= 4 ? '#237a59' : '#3156d8'} className="pop mx-auto">
                  <span className="num font-display text-3xl font-semibold">
                    {score}/{quiz.length}
                  </span>
                </Ring>
                <h3 ref={headingRef} tabIndex={-1} className="heading mt-6 text-2xl">
                  {score === quiz.length ? 'Every answer right — well done.' : score >= 3 ? 'Solid understanding of module 3.' : 'A good start — review and try again.'}
                </h3>
                <p className="mx-auto mt-3 max-w-md text-muted">“Check your understanding” is now complete in your demo progress. The dashboard, course progress and skill views have updated.</p>
                <ul className="mx-auto mt-6 flex max-w-sm justify-center gap-2" aria-label="Your answers">
                  {answers.map((a, i) => (
                    <li key={i} className={`rise-in grid size-9 place-items-center rounded-full text-white ${a ? 'bg-success-ink' : 'bg-error-ink'}`} style={cssVars({ '--i': i })}>
                      <Icon name={a ? 'check' : 'close'} className="size-4" strokeWidth={2.5} />
                      <span className="sr-only">
                        Question {i + 1} {a ? 'correct' : 'incorrect'}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button type="button" className="btn btn-secondary" onClick={restart}>
                    <Icon name="reset" className="size-4" /> Try again
                  </button>
                  <button type="button" className="btn btn-primary" onClick={() => scrollToSection('dashboard')}>
                    View dashboard <Icon name="arrow" className="arrow size-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
