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
          : 'flex flex-col gap-4 md:flex-row md:items-end md:justify-between'
      }
    >
      <div className="max-w-xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-1.5 font-display text-[clamp(1.65rem,3vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink">
          {title}
        </h2>
        {note && <p className="mt-2.5 text-[0.94rem] leading-relaxed text-muted">{note}</p>}
      </div>
      {ctaLabel && ctaTo && (
        <a
          href={link(ctaTo)}
          className="nav-link-slide inline-flex shrink-0 items-center gap-1.5 pb-1 text-[0.82rem] font-semibold text-botanical hover:text-forest-deep"
        >
          <span>{ctaLabel}</span>
          <Icon.ArrowRight size={14} />
        </a>
      )}
    </div>
  )
}
