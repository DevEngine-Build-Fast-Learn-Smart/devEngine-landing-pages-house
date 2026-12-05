import type { Project } from '../../data/projects.ts'
import { images } from '../../data/images.ts'
import { CloseIcon } from './Icons.tsx'
import { Modal } from './Modal.tsx'
import { Picture } from './Picture.tsx'

interface ProjectDialogProps {
  project: Project | null
  open: boolean
  onClose: () => void
  onEnquire: () => void
}

export function ProjectDialog({ project, open, onClose, onEnquire }: ProjectDialogProps) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="project-dialog-title" className="project-dialog">
      {project && (
        <article className="relative mx-auto my-0 flex min-h-dvh w-full max-w-6xl flex-col bg-ivory text-ink sm:my-[4vh] sm:min-h-0 sm:w-[calc(100%-3rem)]">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b hairline bg-ivory/95 px-5 py-3 backdrop-blur sm:px-8">
            <p className="label text-bronze-deep">
              Project {project.number} · {project.status}
            </p>
            <button type="button" onClick={onClose} autoFocus className="-mr-3 flex min-h-12 min-w-12 items-center gap-3 px-3">
              <span className="label">Close</span>
              <CloseIcon />
            </button>
          </div>

          <div className="grid gap-10 p-5 pb-10 sm:p-8 sm:pb-12 lg:grid-cols-12 lg:gap-12 lg:p-12">
            <div className="lg:col-span-7">
              <div className="media aspect-[4/3]">
                <Picture image={images[project.gallery[0] ?? project.image]} sizes="(min-width: 1024px) 55vw, 100vw" />
              </div>
              {project.gallery[1] && (
                <div className="media mt-4 aspect-[16/9] sm:ml-[20%]">
                  <Picture image={images[project.gallery[1]]} sizes="(min-width: 1024px) 45vw, 80vw" />
                </div>
              )}
            </div>

            <div className="lg:col-span-5 lg:pt-4">
              <p className="label text-olive">{project.category}</p>
              <h2 id="project-dialog-title" className="display-md mt-4">
                {project.title}
              </h2>
              <p className="mt-3 font-display text-xl text-bronze-deep italic">{project.summary}</p>
              <div className="mt-8 space-y-5 text-olive">
                {project.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <dl className="mt-10 divide-y divide-ink/15 border-y border-ink/15 text-sm">
                <div className="grid grid-cols-[8rem_1fr] gap-4 py-3">
                  <dt className="label pt-0.5 text-bronze-deep">Setting</dt>
                  <dd>{project.location} (fictional)</dd>
                </div>
                {project.facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-[8rem_1fr] gap-4 py-3">
                    <dt className="label pt-0.5 text-bronze-deep">{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" onClick={onEnquire} className="btn btn-solid-dark mt-10">
                Discuss a similar project
              </button>
            </div>
          </div>
        </article>
      )}
    </Modal>
  )
}
