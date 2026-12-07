import { link } from '../lib/router.ts'
import { Icon } from './Icon.tsx'

type Props = {
  eyebrow: string
  title: string
  note?: string
  ctaLabel?: string
  ctaTo?: string
  centered?: boolean
}

export function SectionHead({ eyebrow, title, note, ctaLabel, ctaTo, centered = false }: Props) {
  return (
    <div
      className={
        centered
          ? 'mx-auto flex max-w-2xl flex-col items-center text-center'
          : 'flex flex-col gap-5 md:flex-row md:items-end md:justify-between'
      }
    >
      <div className={centered ? 'max-w-xl' : 'max-w-xl'}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.06] tracking-[-0.015em] text-ink">
          {title}
        </h2>
        {note && <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{note}</p>}
      </div>
      {ctaLabel && ctaTo && (
        <a
          href={link(ctaTo)}
          className="inline-flex shrink-0 items-center gap-2 border-b border-ink/35 pb-1 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-forest hover:text-forest"
        >
          <span>{ctaLabel}</span>
          <Icon.ArrowRight size={14} />
        </a>
      )}
    </div>
  )
}
