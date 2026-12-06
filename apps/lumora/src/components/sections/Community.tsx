import { categoryById } from '../../data/categories.ts'
import { challenge, communityPillars, discussions, showcases } from '../../data/community.ts'
import { courseById } from '../../data/courses.ts'
import { images } from '../../data/images.ts'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { CategoryGlyph } from '../art/CategoryGlyph.tsx'
import { Icon } from '../art/Icon.tsx'
import { Picture } from '../ui/Picture.tsx'
import { SectionHead } from '../ui/SectionHead.tsx'

/** Community concept — every showcase and thread is labelled illustrative; no members or stats. */
export function Community() {
  const { open } = useUi()
  return (
    <section id="community" aria-labelledby="community-title" className="section bg-white">
      <div className="wrap">
        <SectionHead
          num="15"
          label="Community · concept"
          id="community-title"
          title="Learning grows when ideas are shared."
          align="split"
          intro="How a LUMORA community could work. Everything below is illustrative — there are no real members, posts or numbers."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[1.75rem] lg:col-span-5 lg:row-span-2" data-reveal="scale">
            <Picture image={images.community1} sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto" />
            <div className="scrim-bottom absolute inset-0" />
            <ul className="absolute inset-x-0 bottom-0 grid gap-2 p-5 sm:grid-cols-2">
              {communityPillars.map((p) => (
                <li key={p.title} className="rounded-xl bg-white/95 p-3 backdrop-blur">
                  <p className="text-sm font-semibold">{p.title}</p>
                  <p className="mt-0.5 text-xs leading-snug text-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[1.75rem] bg-paper p-6 ring-1 ring-line lg:col-span-4" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            <div className="flex items-center justify-between">
              <h3 className="heading text-lg">Project showcase</h3>
              <span className="concept-tag">Illustrative</span>
            </div>
            <ul className="mt-5 space-y-3">
              {showcases.map((s) => {
                const cat = categoryById[s.category]
                return (
                  <li key={s.title} className="flex items-center gap-3 rounded-xl bg-white p-3 ring-1 ring-line">
                    <span className="grid size-11 shrink-0 place-items-center rounded-lg" style={{ background: cat.tone }}>
                      <CategoryGlyph id={s.category} className="size-6" color={cat.ink} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{s.title}</p>
                      <p className="truncate text-xs text-muted">
                        {s.by} · {courseById[s.courseId].title}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="overflow-hidden rounded-[1.75rem] lg:col-span-3" data-reveal style={cssVars({ '--reveal-delay': 2 })}>
            <Picture image={images.community2} sizes="(min-width: 1024px) 22vw, 100vw" className="aspect-square h-full w-full object-cover" />
          </div>

          <div className="rounded-[1.75rem] bg-paper p-6 ring-1 ring-line lg:col-span-4" data-reveal>
            <div className="flex items-center justify-between">
              <h3 className="heading text-lg">Discussion previews</h3>
              <span className="concept-tag">Sample threads</span>
            </div>
            <ul className="mt-5 divide-y divide-line">
              {discussions.map((d) => (
                <li key={d.title} className="flex items-start gap-3 py-3">
                  <Icon name="chat" className="mt-0.5 size-5 text-cobalt" />
                  <div>
                    <p className="text-sm font-semibold">{d.title}</p>
                    <button type="button" onClick={() => open({ kind: 'course', id: d.courseId })} className="text-xs text-muted hover:text-cobalt hover:underline">
                      {courseById[d.courseId].title}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="on-dark relative overflow-hidden rounded-[1.75rem] bg-cobalt p-6 lg:col-span-3" data-reveal style={cssVars({ '--reveal-delay': 1 })}>
            <svg viewBox="0 0 120 120" className="absolute -right-6 -bottom-6 size-32 opacity-30" aria-hidden="true">
              <path d="M10 110A100 100 0 0 1 110 10" stroke="#fff" strokeWidth="3" fill="none" strokeDasharray="3 8" strokeLinecap="round" />
            </svg>
            <Icon name="sparkle" className="size-6" />
            <h3 className="heading mt-4 text-lg">{challenge.title}</h3>
            <p className="mt-2 text-sm text-white/85">{challenge.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
