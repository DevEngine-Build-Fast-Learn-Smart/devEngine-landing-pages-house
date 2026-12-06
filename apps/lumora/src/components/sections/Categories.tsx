import { categories } from '../../data/categories.ts'
import { categoryCount } from '../../lib/catalog.ts'
import { cssVars } from '../../lib/style.ts'
import { useUi } from '../../lib/ui.tsx'
import { CategoryGlyph } from '../art/CategoryGlyph.tsx'
import { Icon } from '../art/Icon.tsx'
import { SectionHead } from '../ui/SectionHead.tsx'

/**
 * Category discovery. Bento layout: the first two categories are wide tiles, the rest
 * compact. Counts are computed from the catalogue; "Explore" filters the catalog.
 */
export function Categories() {
  const { filters, exploreCategory } = useUi()
  const activeOnly = filters.categories.length === 1 ? filters.categories[0] : null

  return (
    <section id="categories" aria-labelledby="categories-title" className="section">
      <div className="wrap">
        <SectionHead
          num="02"
          label="Categories"
          id="categories-title"
          title="Find something worth learning."
          align="split"
          intro="Six areas of study, each with structured courses from first steps to deeper practice. Pick one to filter the catalog."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {categories.map((c, i) => {
            const wide = i < 2
            const active = activeOnly === c.id
            return (
              <li key={c.id} className={wide ? 'lg:col-span-6' : 'lg:col-span-6 xl:col-span-3'} data-reveal style={cssVars({ '--reveal-delay': i % 3 })}>
                <article className={`cat-card relative flex h-full flex-col rounded-[1.5rem] p-6 sm:p-7 ${active ? 'ring-2 ring-ink' : ''}`} style={{ background: c.tone }}>
                  <div className="flex items-start justify-between gap-4">
                    <span className="cat-glyph grid size-14 place-items-center rounded-2xl bg-white/80">
                      <CategoryGlyph id={c.id} className="size-8" color={c.ink} />
                    </span>
                    <span className="num font-display text-sm font-semibold" style={{ color: c.ink }}>
                      {c.number}
                    </span>
                  </div>
                  <h3 className={`heading mt-8 ${wide ? 'text-2xl sm:text-[1.75rem]' : 'text-xl'}`}>{c.name}</h3>
                  <p className="mt-3 text-[0.9375rem] text-ink/80">{c.blurb}</p>
                  {wide && (
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`Topics in ${c.name}`}>
                      {c.concepts.map((t) => (
                        <li key={t} className="tag bg-white/70 text-ink">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-auto flex items-center justify-between gap-3 pt-7">
                    <span className="num text-sm font-semibold" style={{ color: c.ink }}>
                      {categoryCount(c.id)} courses
                    </span>
                    <button
                      type="button"
                      onClick={() => exploreCategory(c.id)}
                      aria-label={`Explore ${c.name} courses`}
                      aria-pressed={active}
                      className="btn btn-sm bg-white text-ink after:absolute after:inset-0 after:rounded-[1.5rem] after:content-[''] hover:bg-ink hover:text-white"
                    >
                      {active ? 'Showing' : 'Explore'} <Icon name="arrow" className="arrow size-4" />
                    </button>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
        {filters.categories.length > 0 && (
          <p className="fade-in mt-6 text-sm text-muted">
            The catalog is filtered by category.{' '}
            <button type="button" className="link" onClick={() => exploreCategory(null)}>
              Show all courses
            </button>
          </p>
        )}
      </div>
    </section>
  )
}
