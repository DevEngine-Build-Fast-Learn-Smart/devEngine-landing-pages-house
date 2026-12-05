import { Picture } from '../components/ui/Picture.tsx'
import { destinationById } from '../data/destinations.ts'
import { images } from '../data/images.ts'
import { chapters } from '../data/stories.ts'
import { useActiveSection } from '../hooks/useActiveSection.ts'
import { exploreDestination } from '../lib/actions.ts'
import { cssVars } from '../lib/style.ts'
import { useStore } from '../state/store.tsx'

const IDS = chapters.map((c) => `chapter-${c.id}`)

/** "The world, in unforgettable chapters" — a sticky photograph that changes as each chapter passes (desktop). */
export function Chapters() {
  const { dispatch } = useStore()
  const active = useActiveSection(IDS, 'last')
  const activeIndex = Math.max(0, active ? IDS.indexOf(active) : 0)

  return (
    <section id="chapters" aria-labelledby="chapters-title" className="section on-dark bg-ocean text-ivory">
      <div className="wrap">
        <p className="marker eyebrow text-gold-soft" data-reveal>
          <span>08</span>
          <span>Destination stories</span>
        </p>
        <h2 id="chapters-title" className="display d-xl mt-6 max-w-[18ch]" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
          The world, in <span className="italic-accent">unforgettable chapters.</span>
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Sticky image (desktop) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-[calc(var(--header-h)+2rem)]">
              <div className="media grade relative aspect-[4/5] max-h-[calc(100svh-var(--header-h)-4rem)] w-full">
                {chapters.map((c, i) => (
                  <div key={c.id} className={`absolute inset-0 transition-opacity duration-1000 ${i === activeIndex ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
                    <Picture image={images[c.image]} alt="" sizes="45vw" className="size-full object-cover" />
                  </div>
                ))}
                <p className="coord absolute bottom-4 left-4 bg-ocean/80 px-3 py-1.5 text-pearl">
                  Chapter {chapters[activeIndex].number} · {destinationById(chapters[activeIndex].destinationId)?.name}
                </p>
              </div>
            </div>
          </div>

          <ol className="lg:col-span-5 lg:col-start-8">
            {chapters.map((c, i) => {
              const d = destinationById(c.destinationId)
              return (
                <li
                  key={c.id}
                  id={IDS[i]}
                  className={`border-t border-ivory/20 py-10 lg:flex lg:min-h-[70svh] lg:flex-col lg:justify-center lg:py-16`}
                >
                  <div className="media grade mb-6 aspect-[3/2] lg:hidden">
                    <Picture image={images[c.image]} alt="" sizes="100vw" />
                  </div>
                  <p className="coord text-gold-soft">
                    Chapter {c.number} · {d?.coordinates}
                  </p>
                  <h3 className="display d-md mt-3">{c.title}</h3>
                  <p className="lede mt-4 text-pearl">{c.body}</p>
                  <button type="button" className="action mt-6 self-start text-ivory" onClick={() => exploreDestination(dispatch, c.destinationId, 'stays')}>
                    Stays in {d?.name} <span aria-hidden="true" className="arrow">→</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
