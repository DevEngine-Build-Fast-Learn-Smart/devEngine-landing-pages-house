import { useId, useState } from 'react'
import { CloseIcon } from '../components/ui/Icons.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { journal } from '../data/content.ts'
import { images } from '../data/images.ts'
import { cssVars } from '../lib/style.ts'

/** Section 13 — journal stories open in an in-page reading dialog (no dead links). */
export function JournalSection() {
  const [openId, setOpenId] = useState<string | null>(null)
  const [lastId, setLastId] = useState<string | null>(null)
  const article = journal.find((a) => a.id === (openId ?? lastId))
  const titleId = useId()

  return (
    <section id="journal" aria-labelledby="journal-title" className="section border-t border-stone">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="journal-title" className="display-xl" data-reveal>
            Journal
          </h2>
          <p className="caps text-muted" data-reveal>
            Stories on form, texture and wardrobe
          </p>
        </div>

        <ul className="mt-12 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {journal.map((a, i) => (
            <li key={a.id} className={i % 2 === 1 ? 'lg:mt-16' : ''} data-reveal style={cssVars({ '--reveal-delay': i })}>
              <article className="group">
                <div className="media grade aspect-[4/5]">
                  <Picture image={images[a.image]} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw" className="transition-transform duration-[1.6s] group-hover:scale-105" />
                </div>
                <p className="caps mt-5 text-oxblood">{a.category}</p>
                <h3 className="font-display mt-2 text-[1.6rem] leading-tight">{a.title}</h3>
                <p className="mt-2 text-sm text-muted">{a.summary}</p>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  className="caps link-line mt-4 py-2"
                  onClick={() => {
                    setOpenId(a.id)
                    setLastId(a.id)
                  }}
                >
                  Read the story<span className="sr-only">: {a.title}</span>
                </button>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <Modal open={!!openId} onClose={() => setOpenId(null)} labelledBy={titleId} className="is-scroll">
        <div className="flex min-h-full items-end justify-center sm:items-center sm:p-6">
          {article && (
            <article className="panel-center relative w-full max-w-3xl bg-paper">
              <button type="button" onClick={() => setOpenId(null)} autoFocus aria-label="Close story" className="icon-btn absolute top-2 right-2 z-10 bg-paper/80">
                <CloseIcon />
              </button>
              <div className="media grade aspect-[16/9]">
                <Picture image={images[article.image]} sizes="(min-width: 768px) 48rem, 100vw" />
              </div>
              <div className="px-6 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-12 sm:py-12">
                <p className="caps text-oxblood">Journal · {article.category}</p>
                <h2 id={titleId} className="display-lg mt-4">
                  {article.title}
                </h2>
                <div className="mt-6 grid gap-4 text-muted">
                  {article.body.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
                <p className="demo-tag mt-8">An editorial preview written for the VELORA design demonstration.</p>
              </div>
            </article>
          )}
        </div>
      </Modal>
    </section>
  )
}
