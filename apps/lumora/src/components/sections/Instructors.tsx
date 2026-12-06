import { useState } from 'react'
import { categoryById } from '../../data/categories.ts'
import { images } from '../../data/images.ts'
import { instructors, type InstructorId } from '../../data/instructors.ts'
import { coursesByInstructor } from '../../lib/catalog.ts'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { Icon } from '../art/Icon.tsx'
import { Picture } from '../ui/Picture.tsx'
import { SectionHead } from '../ui/SectionHead.tsx'

/** One instructor in focus (editorial spread), the others as a portrait rail to switch to. */
export function Instructors() {
  const [focus, setFocus] = useState<InstructorId>('maya')
  const { open, exploreInstructor } = useUi()
  const inst = instructors.find((i) => i.id === focus)!
  const cat = categoryById[inst.category]
  const list = coursesByInstructor(inst.id)

  return (
    <section id="instructors" aria-labelledby="instructors-title" className="section">
      <div className="wrap">
        <SectionHead
          num="10"
          label="Instructors"
          id="instructors-title"
          title="Learn from perspectives worth exploring."
          align="split"
          intro="Four fictional instructors, each with a distinct way of teaching. Portraits are licensed stock photography standing in for these characters."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <article key={inst.id} className="swap-in card grid overflow-hidden md:grid-cols-5 lg:col-span-9" aria-labelledby="inst-name">
            <div className="relative md:col-span-2">
              <Picture image={images[inst.image]} sizes="(min-width: 1024px) 28vw, (min-width: 768px) 38vw, 100vw" className="aspect-[4/5] h-full w-full object-cover md:aspect-auto" />
              <span className="concept-tag absolute top-4 left-4">Fictional instructor</span>
            </div>
            <div className="flex flex-col p-6 sm:p-8 md:col-span-3">
              <p className="tag self-start" style={{ background: cat.tone, color: cat.ink }}>
                {inst.focus}
              </p>
              <h3 id="inst-name" className="display mt-4 text-[clamp(2rem,1.5rem+1.6vw,2.75rem)]">
                {inst.name}
              </h3>
              <p className="mt-4 text-muted">{inst.bio}</p>
              <blockquote className="mt-6 rounded-2xl bg-paper p-5">
                <p className="font-display text-lg leading-snug font-medium tracking-tight">“{inst.philosophy}”</p>
                <footer className="mt-2 text-xs text-muted">Teaching philosophy</footer>
              </blockquote>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Teaching approach">
                {inst.approach.map((a) => (
                  <li key={a} className="tag tag-outline py-1">
                    {a}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-line pt-5">
                <p className="text-xs font-semibold text-muted">
                  Courses by {inst.name.split(' ')[0]} · <span className="num">{list.length}</span>
                </p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {list.map((c) => (
                    <li key={c.id}>
                      <button type="button" onClick={() => open({ kind: 'course', id: c.id })} className="text-sm font-medium hover:text-cobalt hover:underline">
                        {c.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <button type="button" onClick={() => exploreInstructor(inst.id)} className="btn btn-primary btn-sm mt-6 self-start">
                Explore Courses <Icon name="arrow" className="arrow size-4" />
              </button>
            </div>
          </article>

          <div className="lg:col-span-3">
            <p id="inst-switch" className="label text-muted">
              Meet the instructors
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-1" aria-labelledby="inst-switch">
              {instructors.map((i, n) => (
                <li key={i.id} data-reveal style={cssVars({ '--reveal-delay': n })}>
                  <button
                    type="button"
                    aria-pressed={i.id === focus}
                    onClick={() => setFocus(i.id)}
                    className={`group flex w-full items-center gap-3 rounded-2xl p-2 text-left transition-all duration-300 ${i.id === focus ? 'bg-ink text-white' : 'bg-white ring-1 ring-line hover:ring-ink'}`}
                  >
                    <span className="size-14 shrink-0 overflow-hidden rounded-xl">
                      <Picture image={images[i.image]} sizes="56px" alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">{i.name}</span>
                      <span className={`block truncate text-xs ${i.id === focus ? 'text-on-dark-muted' : 'text-muted'}`}>{categoryById[i.category].short}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
