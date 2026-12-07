import { link } from '../lib/router.ts'
import { Icon } from './Icon.tsx'

export function SectionHead({
  eyebrow,
  title,
  copy,
  to,
  label = 'Explore all',
}: {
  eyebrow?: string
  title: string
  copy?: string
  to?: string
  label?: string
}) {
  return (
    <div className="section-head" data-reveal>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {copy && <p className="section-copy">{copy}</p>}
      {to && (
        <a className="text-link" href={link(to)}>
          {label} <Icon name="arrow" className="icon icon-sm" />
        </a>
      )}
    </div>
  )
}
