import { useEffect, useRef, useState } from 'react'
import { journal } from '../data/content.ts'
import { ProjectArt } from './art/ProjectArt.tsx'
import { Modal } from './ui/Modal.tsx'

interface ArticleDialogProps {
  id: string | null
  onClose: () => void
  onNavigate: (id: string) => void
}

/** Journal preview reader. Content is an excerpt — the dialog says so rather than faking a full article. */
export function ArticleDialog({ id, onClose, onNavigate }: ArticleDialogProps) {
  const [shown, setShown] = useState(id ?? journal[0].id)
  if (id && id !== shown) setShown(id)
  const index = Math.max(
    0,
    journal.findIndex((a) => a.id === (id ?? shown)),
  )
  const article = journal[index]
  const next = journal[(index + 1) % journal.length]
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (id) ref.current?.closest('dialog')?.scrollTo({ top: 0 })
  }, [id])

  return (
    <Modal open={id !== null} onClose={onClose} labelledBy="article-title" className="is-scroll">
      <article ref={ref} className="sheet min-h-full bg-paper">
        <div className="sticky top-0 z-10 border-b border-ink bg-paper/95 backdrop-blur">
          <div className="wrap flex h-(--nav-height) items-center justify-between gap-4">
            <p className="label truncate">
              <span className="text-muted">Journal {article.number}</span>
              <span className="mx-2 text-muted">—</span>
              {article.category}
            </p>
            <button type="button" onClick={onClose} className="btn btn-ink min-h-10 shrink-0 py-2" aria-label="Close article">
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
        </div>
        <div className="wrap max-w-4xl py-12 md:py-20">
          <p className="label text-cobalt">Studio note · {article.category}</p>
          <h2 id="article-title" className="display-lg mt-4">
            {article.title}
          </h2>
          <p className="lede mt-5 text-ink-2">
            <span className="serif text-[1.15em]">{article.summary}</span>
          </p>
          <div className="media mt-10 aspect-[16/9]" aria-hidden="true">
            <ProjectArt id={article.art} variant="detail" />
          </div>
          <div className="mt-10 space-y-6 text-lg leading-relaxed">
            {article.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <p className="mono mt-12 border-l-2 border-cobalt pl-4 text-muted">
            Preview excerpt — the complete journal is not part of this design demonstration.
          </p>
          <button
            type="button"
            onClick={() => onNavigate(next.id)}
            className="group mt-12 block w-full border-y border-ink py-6 text-left transition-colors hover:bg-pale"
          >
            <span className="label text-muted">Next note →</span>
            <span className="display-md mt-2 block">{next.title}</span>
          </button>
        </div>
      </article>
    </Modal>
  )
}
