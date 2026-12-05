import type { ComponentType, SVGProps } from 'react'
import type { ServiceIcon } from '../../data/content.ts'
import { cssVars } from '../../lib/style.ts'
import { ArrowRight, BespokeIcon, LandscapeIcon, PlanIcon, SectionIcon } from './Icons.tsx'

const icons: Record<ServiceIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  plan: PlanIcon,
  section: SectionIcon,
  landscape: LandscapeIcon,
  bespoke: BespokeIcon,
}

interface ServiceCardProps {
  index: number
  title: string
  body: string
  scope: readonly string[]
  cta: string
  icon: ServiceIcon
  onEnquire: () => void
}

export function ServiceCard({ index, title, body, scope, cta, icon, onEnquire }: ServiceCardProps) {
  const Icon = icons[icon]
  return (
    <article
      className="service-card group relative flex h-full flex-col bg-ivory p-7 transition-colors duration-700 hover:bg-cream sm:p-10"
      data-reveal
      style={cssVars({ '--reveal-delay': index % 2 })}
    >
      <div className="flex items-start justify-between gap-6">
        <span className="font-display text-[1.75rem] leading-none text-bronze-deep italic">
          {String(index + 1).padStart(2, '0')}
        </span>
        <Icon className="service-icon size-14 text-ink/70 transition-colors duration-700 group-hover:text-bronze-deep sm:size-16" />
      </div>
      <h3 className="display-sm mt-10 sm:mt-14">{title}</h3>
      <p className="mt-4 text-olive">{body}</p>
      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem] text-ink/80">
        {scope.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <span aria-hidden="true" className="size-1 rounded-full bg-bronze-deep" />
            {item}
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onEnquire}
        className="label link-draw mt-auto flex items-center gap-3 self-start pt-10 text-ink"
      >
        {cta} <ArrowRight className="transition-transform duration-500 group-hover:translate-x-1" />
      </button>
    </article>
  )
}
