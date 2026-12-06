import { categoryById } from '../../data/categories.ts'
import { courseById } from '../../data/courses.ts'
import { images } from '../../data/images.ts'
import { articles } from '../../data/journal.ts'
import { plans, type PlanId } from '../../data/plans.ts'
import { projectById, type ProjectId } from '../../data/projects.ts'
import { useLatest } from '../../hooks/useLatest.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { useProgress } from '../../lib/store.tsx'
import { useUi, type DialogState } from '../../lib/ui.tsx'
import { Icon } from '../art/Icon.tsx'
import { LumenMark } from '../art/Logo.tsx'
import { ProjectArt } from '../art/ProjectArt.tsx'
import { Modal } from '../ui/Modal.tsx'
import { Picture } from '../ui/Picture.tsx'

function CloseButton({ label }: { label: string }) {
  const { close } = useUi()
  return (
    <button type="button" onClick={close} className="icon-btn absolute top-3 right-3 z-10 bg-white/90" aria-label={label}>
      <Icon name="close" />
    </button>
  )
}

export function ProjectDialog() {
  const { dialog, close, open } = useUi()
  const { state, toggleProject } = useProgress()
  const id = useLatest<ProjectId>(dialog?.kind === 'project' ? dialog.id : null)
  const p = id ? projectById(id) : null
  return (
    <Modal open={dialog?.kind === 'project'} onClose={close} labelledBy="project-title" className="is-scroll">
      {p && (
        <div className="dialog-center">
          <div className="dialog-card relative w-full max-w-3xl overflow-hidden rounded-[1.75rem] bg-paper">
            <CloseButton label="Close project" />
            <ProjectArt project={p} className="aspect-[16/8]" />
            <div className="p-6 sm:p-8">
              <p className="flex flex-wrap items-center gap-2">
                <span className="tag" style={{ background: categoryById[p.category].tone, color: categoryById[p.category].ink }}>
                  {categoryById[p.category].short}
                </span>
                <span className="concept-tag">Sample demonstration</span>
              </p>
              <h2 id="project-title" className="display mt-4 text-[clamp(1.75rem,1.4rem+1.5vw,2.5rem)]">
                {p.title}
              </h2>
              <p className="mt-3 text-muted">{p.description}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
                  <h3 className="label text-muted">Steps</h3>
                  <ol className="mt-3 space-y-2 text-sm">
                    {p.steps.map((s, i) => (
                      <li key={s} className="flex gap-3">
                        <span className="num grid size-5 shrink-0 place-items-center rounded-full bg-blue-soft text-[0.6875rem] font-semibold text-cobalt-deep">{i + 1}</span> {s}
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="space-y-4">
                  <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
                    <h3 className="label text-muted">Expected output</h3>
                    <p className="mt-2 text-sm">{p.output}</p>
                  </div>
                  <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
                    <h3 className="label text-muted">Skills practised</h3>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {p.skills.map((s) => (
                        <li key={s} className="tag tag-outline">
                          {s}
                        </li>
                      ))}
                    </ul>
                    <p className="num mt-3 text-xs text-muted">About {p.hours} hours</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" className="btn btn-primary" onClick={() => open({ kind: 'course', id: p.courseId })}>
                  Related course: {courseById[p.courseId].title}
                </button>
                <button type="button" className="btn btn-secondary" aria-pressed={state.submitted.includes(p.id)} onClick={() => toggleProject(p.id)}>
                  <Icon name="check" className="size-4" /> {state.submitted.includes(p.id) ? 'Marked submitted (demo)' : 'Mark submitted (demo)'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}

export function ArticleDialog() {
  const { dialog, close } = useUi()
  const id = useLatest(dialog?.kind === 'article' ? dialog.id : null)
  const a = articles.find((x) => x.id === id)
  const idx = a ? articles.indexOf(a) : -1
  const nextA = idx >= 0 ? articles[(idx + 1) % articles.length] : null
  const { open } = useUi()
  return (
    <Modal open={dialog?.kind === 'article'} onClose={close} labelledBy="article-title" className="is-scroll">
      {a && (
        <div className="dialog-center">
          <article className="dialog-card relative w-full max-w-2xl overflow-hidden rounded-[1.75rem] bg-white">
            <CloseButton label="Close article" />
            <Picture image={images[a.image]} sizes="(min-width: 768px) 42rem, 100vw" className="aspect-[16/9] w-full object-cover" />
            <div className="p-6 sm:p-10">
              <p className="text-xs font-semibold text-muted">
                <span className="text-cobalt">{a.category}</span> · <span className="num">{a.minutes} min read</span> · LUMORA Journal
              </p>
              <h2 id="article-title" className="display mt-3 text-[clamp(1.75rem,1.4rem+1.5vw,2.5rem)]">
                {a.title}
              </h2>
              <p className="lead mt-4 font-medium">{a.intro}</p>
              <div className="prose-lesson mt-6 text-ink/90">
                {a.body.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
              <p className="mt-8 border-t border-line pt-5 text-xs text-muted">A short preview written for this concept — reflections, not research findings.</p>
              {nextA && (
                <button type="button" onClick={() => open({ kind: 'article', id: nextA.id })} className="group mt-5 flex w-full items-center justify-between gap-4 rounded-2xl bg-paper p-4 text-left">
                  <span>
                    <span className="block text-xs text-muted">Next article</span>
                    <span className="heading block text-base group-hover:text-cobalt">{nextA.title}</span>
                  </span>
                  <Icon name="arrow" className="size-5 text-cobalt" />
                </button>
              )}
            </div>
          </article>
        </div>
      )}
    </Modal>
  )
}

type InfoKind = Extract<NonNullable<DialogState>, { kind: 'signin' | 'plan' | 'teams' }>

/** Honest information dialogs for Sign In, plan CTAs and the teams concept. */
export function InfoDialog() {
  const { dialog, close } = useUi()
  const info = useLatest<InfoKind>(dialog && (dialog.kind === 'signin' || dialog.kind === 'plan' || dialog.kind === 'teams') ? dialog : null)
  const isOpen = !!dialog && (dialog.kind === 'signin' || dialog.kind === 'plan' || dialog.kind === 'teams')
  const plan = info?.kind === 'plan' ? plans.find((p) => p.id === (info.id as PlanId)) : null

  const go = (id: string) => {
    close()
    window.setTimeout(() => scrollToSection(id), 360)
  }

  return (
    <Modal open={isOpen} onClose={close} labelledBy="info-title" className="is-scroll">
      {info && (
        <div className="dialog-center">
          <div className="dialog-card relative w-full max-w-lg overflow-hidden rounded-[1.75rem] bg-white p-7 sm:p-9">
            <CloseButton label="Close" />
            <LumenMark className="size-11" />
            {info.kind === 'signin' && (
              <>
                <h2 id="info-title" className="heading mt-5 text-2xl">
                  Sign in isn’t part of this concept
                </h2>
                <p className="mt-3 text-muted">LUMORA is a fictional platform, so there are no accounts and no passwords to enter. Instead, explore the dashboard preview with a fictional sample learner — your demo progress is kept only in this browser.</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button type="button" className="btn btn-primary" onClick={() => go('dashboard')}>
                    Open dashboard preview <Icon name="arrow" className="arrow size-4" />
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={close}>
                    Close
                  </button>
                </div>
              </>
            )}
            {info.kind === 'plan' && plan && (
              <>
                <p className="label mt-5 text-cobalt">{plan.name} · concept</p>
                <h2 id="info-title" className="heading mt-2 text-2xl">
                  Memberships can’t be purchased
                </h2>
                <p className="mt-3 text-muted">
                  The {plan.name} plan{plan.price ? ` ($${plan.price} ${plan.cadence})` : ''} is an illustrative concept. No payment is taken and no payment details are ever requested. Here is what it would include:
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Icon name="check" className="mt-0.5 size-4 text-cobalt" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button type="button" className="btn btn-primary" onClick={() => go('explore')}>
                    Explore the catalog
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={close}>
                    Close
                  </button>
                </div>
              </>
            )}
            {info.kind === 'teams' && (
              <>
                <p className="label mt-5 text-violet-ink">For teams · concept</p>
                <h2 id="info-title" className="heading mt-2 text-2xl">
                  An idea, not a product
                </h2>
                <p className="mt-3 text-muted">A team version of LUMORA could offer shared learning paths, group progress views and project reviews. It exists only as an idea within this design concept — there is no team plan, contract or sales contact.</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button type="button" className="btn btn-primary" onClick={() => go('paths')}>
                    See learning paths
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={close}>
                    Close
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </Modal>
  )
}
