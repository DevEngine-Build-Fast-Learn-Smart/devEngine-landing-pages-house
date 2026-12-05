import { useEffect, useRef, useState } from 'react'
import { credits, images, type ImageKey } from '../data/images.ts'
import { disciplineLabels, projectById, projects, type ArtKey } from '../data/projects.ts'
import { ProjectArt } from './art/ProjectArt.tsx'
import { Modal } from './ui/Modal.tsx'
import { Picture } from './ui/Picture.tsx'

interface CaseStudyDialogProps {
  id: ArtKey | null
  onClose: () => void
  onNavigate: (id: ArtKey) => void
}

/** Full-screen case study — every project lives here, so no route can ever break. */
export function CaseStudyDialog({ id, onClose, onNavigate }: CaseStudyDialogProps) {
  // Keep rendering the last project while the dialog animates closed.
  const [shown, setShown] = useState<ArtKey>(id ?? 'kinfield')
  if (id && id !== shown) setShown(id)
  const project = projectById(id ?? shown) ?? projects[0]
  const sheetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (id) sheetRef.current?.closest('dialog')?.scrollTo({ top: 0 })
  }, [id])

  const index = projects.indexOf(project)
  const prev = projects[(index + projects.length - 1) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const photo = project.id in images ? (project.id as ImageKey) : null

  return (
    <Modal open={id !== null} onClose={onClose} labelledBy="case-title" className="is-scroll">
      <article ref={sheetRef} className="sheet min-h-full bg-paper">
        <div className="sticky top-0 z-10 border-b border-ink bg-paper/95 backdrop-blur">
          <div className="wrap flex h-(--nav-height) items-center justify-between gap-4">
            <p className="label truncate">
              <span className="text-muted">Case study {project.number} / {String(projects.length).padStart(2, '0')}</span>
              <span className="mx-2 text-muted">—</span>
              {project.title}
            </p>
            <button type="button" onClick={onClose} className="btn btn-ink min-h-10 shrink-0 py-2" aria-label="Close case study">
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
        </div>

        <div className="wrap py-10 md:py-16">
          <header className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="concept-tag text-cobalt">{project.status}</p>
              <h2 id="case-title" className="display-xl mt-4 uppercase [font-variation-settings:'wdth'_112]">
                {project.title}
              </h2>
              <p className="lede mt-6 max-w-2xl">{project.description}</p>
            </div>
            <dl className="grid content-start gap-4 border-t border-ink pt-4 md:col-span-4 md:mt-2">
              {[
                ['Category', project.category],
                ['Disciplines', project.disciplines.map((d) => disciplineLabels[d]).join(', ')],
                ['Deliverables', project.deliverables.join(', ')],
                ['Status', project.status],
                ['Year', project.year],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-3 border-b border-rule pb-3">
                  <dt className="label text-muted">{k}</dt>
                  <dd className="text-[0.9375rem]">{v}</dd>
                </div>
              ))}
            </dl>
          </header>

          <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-6">
            <figure>
              <div className="media aspect-[4/5]">
                <ProjectArt id={project.id} title={`${project.title} — cover composition`} />
              </div>
              <figcaption className="mono mt-2 text-muted">Fig. A — Identity composition (original artwork)</figcaption>
            </figure>
            <figure>
              <div className="media aspect-[4/5]">
                <ProjectArt id={project.id} variant="detail" title={`${project.title} — application detail`} />
              </div>
              <figcaption className="mono mt-2 text-muted">Fig. B — Application study</figcaption>
            </figure>
          </div>

          <div className="mt-16 border-t border-ink">
            {project.caseStudy.map((section, i) => (
              <section key={section.heading} className="grid gap-3 border-b border-rule py-6 md:grid-cols-12 md:gap-8 md:py-8">
                <h3 className="label flex gap-3 md:col-span-4">
                  <span className="text-muted">{String(i + 1).padStart(2, '0')}</span>
                  {section.heading}
                </h3>
                <p className="lede md:col-span-8 lg:col-span-7">{section.body}</p>
              </section>
            ))}
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="label text-muted">Palette</h3>
              <ul className="mt-4 grid grid-cols-2 gap-px bg-rule sm:grid-cols-4">
                {project.palette.map((c) => (
                  <li key={c.hex} className="flex aspect-[4/3] flex-col justify-end p-3" style={{ background: c.hex, color: c.ink ? '#f4f1ea' : '#171717' }}>
                    <span className="text-sm font-semibold">{c.name}</span>
                    <span className="mono">{c.hex}</span>
                  </li>
                ))}
              </ul>
              <h3 className="label mt-10 text-muted">Typography</h3>
              <p className="lede mt-3">{project.typefaces}</p>
            </div>
            {photo && (
              <figure className="md:col-span-5">
                <div className="media aspect-[4/3]">
                  <Picture image={images[photo]} sizes="(min-width: 768px) 40vw, 100vw" />
                </div>
                <figcaption className="mono mt-2 text-muted">
                  Mood reference · Photo: {credits[photo].name} / {credits[photo].source}
                </figcaption>
              </figure>
            )}
          </div>

          <p className="mono mt-16 max-w-2xl border-l-2 border-cobalt pl-4 text-muted">
            {project.title} is a fictional brand created by MONOGRAPH as a {project.status.toLowerCase()}. It does not represent a
            real client, and no commercial results are implied.
          </p>

          <nav aria-label="More case studies" className="mt-16 grid gap-px border-y border-ink bg-ink sm:grid-cols-2">
            {[
              { p: prev, dir: 'Previous' },
              { p: next, dir: 'Next' },
            ].map(({ p, dir }) => (
              <button
                key={dir}
                type="button"
                onClick={() => onNavigate(p.id)}
                className={`group bg-paper py-6 transition-colors hover:bg-pale ${dir === 'Next' ? 'sm:text-right' : ''}`}
              >
                <span className="label text-muted">
                  {dir === 'Previous' ? '← ' : ''}
                  {dir} project{dir === 'Next' ? ' →' : ''}
                </span>
                <span className="display-md mt-2 block px-0 sm:px-4">{p.title}</span>
              </button>
            ))}
          </nav>
        </div>
      </article>
    </Modal>
  )
}
