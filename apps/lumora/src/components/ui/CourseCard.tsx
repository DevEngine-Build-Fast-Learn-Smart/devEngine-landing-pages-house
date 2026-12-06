import { useId } from 'react'
import { categoryById } from '../../data/categories.ts'
import type { Course } from '../../data/courses.ts'
import { instructorById } from '../../data/instructors.ts'
import { courseMinutes, formatMinutes, lessonCount, levelsLabel, priceLabel } from '../../lib/catalog.ts'
import { courseProgress, percent } from '../../lib/progress.ts'
import { useProgress } from '../../lib/store.tsx'
import { useUi } from '../../lib/ui.tsx'
import { CourseCover } from '../art/CourseCover.tsx'
import { Icon } from '../art/Icon.tsx'
import { Bar } from '../art/Ring.tsx'

/** Catalog card. The whole card opens the course detail drawer through its title button. */
export function CourseCard({ course, headingLevel = 3 }: { course: Course; headingLevel?: 3 | 4 }) {
  const { open } = useUi()
  const { completed, state, toggleWishlist } = useProgress()
  const cat = categoryById[course.category]
  const progress = courseProgress(course, completed)
  const enrolled = state.enrolled.includes(course.id)
  const saved = state.wishlist.includes(course.id)
  const H = `h${headingLevel}` as const
  const hid = useId()

  return (
    <article className="course-card card lift group relative flex h-full flex-col overflow-hidden">
      <div className="relative overflow-hidden">
        <CourseCover course={course} className="cover-art aspect-[16/10]" />
        <span className="tag absolute top-3 left-3 bg-white/95" style={{ color: cat.ink }}>
          {cat.short}
        </span>
        <button
          type="button"
          onClick={() => toggleWishlist(course.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${course.title} from wishlist` : `Save ${course.title} to wishlist`}
          className="icon-btn absolute top-2 right-2 z-10 bg-white/95 text-ink hover:bg-white"
        >
          <Icon name="heart" className={`size-[1.15rem] ${saved ? 'fill-cobalt text-cobalt' : ''}`} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-muted">
          <span>{levelsLabel(course.levels)}</span>
          <span aria-hidden="true">·</span>
          <span className="num">{formatMinutes(courseMinutes(course))}</span>
          <span aria-hidden="true">·</span>
          <span className="num">{lessonCount(course)} lessons</span>
        </p>
        <H id={hid} className="heading mt-2 text-lg">
          {course.title}
        </H>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{course.short}</p>
        <div className="mt-auto pt-5">
          {enrolled && (
            <div className="mb-4">
              <div className="mb-1.5 flex justify-between text-xs font-medium">
                <span>{progress.share === 1 ? 'Completed' : 'In progress'}</span>
                <span className="num">{percent(progress.share)}%</span>
              </div>
              <Bar share={progress.share} />
            </div>
          )}
          <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
            <span className="truncate text-sm text-muted">{instructorById[course.instructor].name}</span>
            <span className={`num shrink-0 text-sm font-semibold ${course.price === 0 ? 'text-success-ink' : ''}`}>{priceLabel(course.price)}</span>
          </div>
          <button
            type="button"
            onClick={() => open({ kind: 'course', id: course.id })}
            aria-describedby={hid}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt after:absolute after:inset-0 after:rounded-[inherit] after:content-['']"
          >
            Explore Course <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  )
}
