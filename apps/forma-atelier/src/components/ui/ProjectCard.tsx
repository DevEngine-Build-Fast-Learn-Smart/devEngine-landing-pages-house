import type { Project } from '../../data/projects.ts'
import { images } from '../../data/images.ts'
import { cssVars } from '../../lib/style.ts'
import { ArrowRight } from './Icons.tsx'
import { Picture } from './Picture.tsx'

interface ProjectCardProps {
  project: Project
  /** Aspect-ratio + layout class chosen by the gallery so cards are never identical. */
  frameClass: string
  sizes: string
  onOpen: (project: Project) => void
  delay?: number
}

/**
 * A portfolio entry. The whole card is a single button (or a link for the
 * on-page case study), so it works with touch, mouse and keyboard alike.
 */
export function ProjectCard({ project, frameClass, sizes, onOpen, delay = 0 }: ProjectCardProps) {
  const content = (
    <>
      <div className={`media project-media ${frameClass}`} data-reveal="aperture" style={cssVars({ '--reveal-delay': delay })}>
        <Picture image={images[project.image]} sizes={sizes} className="project-image" />
        <span className="project-hint label absolute bottom-4 left-4 flex items-center gap-3 bg-ivory px-4 py-3 text-ink">
          {project.caseStudy ? 'Read the case study' : 'View project'} <ArrowRight />
        </span>
      </div>
      <div className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 text-left">
        <span className="font-display row-span-2 text-[1.75rem] leading-none text-bronze-deep italic">{project.number}</span>
        <h3 className="display-sm">
          <span className="project-title">{project.title}</span>
        </h3>
        <p className="text-[0.8125rem] text-olive">
          {project.category} · {project.location} · <span className="whitespace-nowrap">{project.status}</span>
        </p>
      </div>
    </>
  )

  if (project.caseStudy) {
    return (
      <a href={`#${project.caseStudy}`} className="project-card group block">
        {content}
      </a>
    )
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="project-card group block w-full cursor-pointer"
      aria-haspopup="dialog"
    >
      {content}
    </button>
  )
}
