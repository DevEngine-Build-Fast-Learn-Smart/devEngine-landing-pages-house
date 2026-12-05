import { useState } from 'react'
import { ProjectCard } from '../components/ui/ProjectCard.tsx'
import { ProjectDialog } from '../components/ui/ProjectDialog.tsx'
import { SectionLabel } from '../components/ui/SectionLabel.tsx'
import { projects, type Project } from '../data/projects.ts'
import { scrollToSection } from '../lib/scroll.ts'

/**
 * Asymmetric editorial grid. Each slot has its own column span, offset and
 * aspect ratio, so the four projects read as a composed spread rather than
 * a row of identical cards. Below `md` it becomes a calm single column.
 */
const layout = [
  {
    slot: 'md:col-span-7',
    frame: 'aspect-[4/5]',
    sizes: '(min-width: 768px) 55vw, 100vw',
  },
  {
    slot: 'md:col-span-4 md:col-start-9 md:mt-48',
    frame: 'aspect-[3/4]',
    sizes: '(min-width: 768px) 32vw, 100vw',
  },
  {
    slot: 'md:col-span-9 md:col-start-4',
    frame: 'aspect-[16/10]',
    sizes: '(min-width: 768px) 70vw, 100vw',
  },
  {
    slot: 'md:col-span-5 md:col-start-1',
    frame: 'aspect-square',
    sizes: '(min-width: 768px) 40vw, 100vw',
  },
] as const

export interface EnquiryPrefill {
  service?: string
  message?: string
}

export function SelectedProjects({ onEnquire }: { onEnquire: (prefill: EnquiryPrefill) => void }) {
  const [selected, setSelected] = useState<Project | null>(null)
  const [open, setOpen] = useState(false)

  const openProject = (project: Project) => {
    setSelected(project)
    setOpen(true)
  }

  return (
    <section id="work" aria-labelledby="work-title" className="section bg-cream">
      <div className="container-wide">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel index="02">Selected work</SectionLabel>
            <h2 id="work-title" className="display-lg mt-8 text-balance" data-reveal>
              Four studies in <em>light, mass</em> and landscape.
            </h2>
          </div>
          <p className="text-olive md:col-span-4 md:col-start-9" data-reveal>
            A conceptual portfolio: four fictional houses developed to explore how a single architectural idea can
            organise an entire place. Select a project to see more.
          </p>
        </div>

        <div className="mt-16 grid gap-16 sm:mt-24 md:grid-cols-12 md:gap-x-8 md:gap-y-20">
          {projects.map((project, index) => (
            <article key={project.id} className={layout[index].slot}>
              <ProjectCard
                project={project}
                frameClass={layout[index].frame}
                sizes={layout[index].sizes}
                onOpen={openProject}
              />
            </article>
          ))}
          <aside className="flex items-center md:col-span-5 md:col-start-8" data-reveal>
            <p className="font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-snug text-ink/80 italic">
              “We are less interested in making objects than in making the conditions for a good life — the light on a
              wall at four o’clock, the coolness of stone underfoot.”
              <span className="label mt-6 block text-bronze-deep not-italic">Studio note</span>
            </p>
          </aside>
        </div>
      </div>

      <ProjectDialog
        project={selected}
        open={open}
        onClose={() => setOpen(false)}
        onEnquire={() => {
          setOpen(false)
          if (selected) {
            onEnquire({
              service: 'Architecture & Planning',
              message: `I'm interested in a project with a similar approach to ${selected.title}.`,
            })
          }
          // Let the dialog's exit animation finish and release the scroll lock first.
          window.setTimeout(() => scrollToSection('contact'), 360)
        }}
      />
    </section>
  )
}
