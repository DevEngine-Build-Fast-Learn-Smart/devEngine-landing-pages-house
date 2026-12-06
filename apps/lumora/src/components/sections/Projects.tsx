import { categoryById } from '../../data/categories.ts'
import { courseById } from '../../data/courses.ts'
import { projects } from '../../data/projects.ts'
import { useProgress } from '../../lib/store.tsx'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { Icon } from '../art/Icon.tsx'
import { ProjectArt } from '../art/ProjectArt.tsx'
import { SectionHead } from '../ui/SectionHead.tsx'

/** Project-based learning: a large lead project and a staggered grid of the rest. */
export function Projects() {
  const { open } = useUi()
  const { state } = useProgress()
  const [lead, ...rest] = projects

  return (
    <section id="projects" aria-labelledby="projects-title" className="section bg-white">
      <div className="wrap">
        <SectionHead
          num="11"
          label="Practice projects"
          id="projects-title"
          title="Knowledge becomes meaningful when you create."
          align="split"
          intro="Every course ends in a practical brief. These are sample demonstrations of the work a learner could make."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <article className="card lift group relative overflow-hidden lg:col-span-2 lg:row-span-2" data-reveal>
            <ProjectArt project={lead} className="aspect-[16/9] lg:aspect-[16/10]" />
            <div className="p-6 sm:p-8">
              <p className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="tag" style={{ background: categoryById[lead.category].tone, color: categoryById[lead.category].ink }}>
                  {categoryById[lead.category].short}
                </span>
                <span className="concept-tag">Sample</span>
                {state.submitted.includes(lead.id) && <span className="tag bg-mint text-success-ink">Submitted in demo</span>}
              </p>
              <h3 className="heading mt-4 text-2xl sm:text-3xl">{lead.title}</h3>
              <p className="mt-3 max-w-2xl text-muted">{lead.description}</p>
              <p className="mt-4 text-sm">
                <span className="font-semibold">Expected output:</span> <span className="text-muted">{lead.output}</span>
              </p>
              <p className="mt-1 text-sm text-muted">Related course: {courseById[lead.courseId].title}</p>
              <button type="button" onClick={() => open({ kind: 'project', id: lead.id })} className="btn btn-primary btn-sm mt-6 after:absolute after:inset-0 after:content-['']">
                View Project <Icon name="arrow" className="arrow size-4" />
              </button>
            </div>
          </article>
          {rest.map((p, i) => {
            const cat = categoryById[p.category]
            return (
              <article key={p.id} className="card lift group relative overflow-hidden" data-reveal style={cssVars({ '--reveal-delay': (i % 3) + 1 })}>
                <ProjectArt project={p} className="aspect-[16/9]" />
                <div className="p-5">
                  <p className="flex items-center gap-2 text-xs">
                    <span className="tag" style={{ background: cat.tone, color: cat.ink }}>
                      {cat.short}
                    </span>
                    {state.submitted.includes(p.id) && <span className="tag bg-mint text-success-ink">Submitted</span>}
                  </p>
                  <h3 className="heading mt-3 text-lg">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted">{courseById[p.courseId].title}</p>
                  <button type="button" onClick={() => open({ kind: 'project', id: p.id })} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt after:absolute after:inset-0 after:content-['']" aria-label={`View project: ${p.title}`}>
                    View Project <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
