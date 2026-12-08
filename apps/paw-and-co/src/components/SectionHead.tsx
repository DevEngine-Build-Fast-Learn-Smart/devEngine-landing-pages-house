import { link } from '../lib/router.ts'
import { Icon } from './Icon.tsx'

type Props = {
  eyebrow: string
  title: string
  note?: string
  ctaLabel?: string
  ctaTo?: string
  centered?: boolean
  inverted?: boolean
}

export function SectionHead({ eyebrow, title, note, ctaLabel, ctaTo, centered = false, inverted = false }: Props) {
  return (
    <div
      className={
        centered ? 'mx-auto max-w-2xl text-center' : 'flex flex-wrap items-end justify-between gap-4'
      }
    >
      <div className={centered ? '' : 'max-w-xl'}>
        <p className={`eyebrow ${inverted ? '!text-butter' : ''}`}>{eyebrow}</p>
        <h2
          className={`mt-1.5 font-display text-[clamp(1.8rem,3.4vw,2.75rem)] font-extrabold leading-[1.06] tracking-[-0.025em] ${
            inverted ? 'text-soft-ivory' : 'text-deep-ink'
          }`}
        >
          {title}
        </h2>
        {note && (
          <p className={`mt-2 text-[0.95rem] leading-relaxed ${inverted ? 'text-warm-sand/85' : 'text-muted'}`}>
            {note}
          </p>
        )}
      </div>
      {ctaLabel && ctaTo && !centered && (
        <a
          href={link(ctaTo)}
          className={`btn-spring group inline-flex items-center gap-2 rounded-full border-2 px-5 py-2 text-[0.8rem] font-bold ${
            inverted
              ? 'border-soft-ivory/30 bg-soft-ivory/10 text-soft-ivory hover:bg-butter hover:border-butter hover:text-deep-ink'
              : 'border-deep-ink/15 bg-soft-ivory text-deep-ink hover:border-deep-ink hover:bg-deep-ink hover:text-soft-ivory'
          }`}
        >
          <span>{ctaLabel}</span>
          <Icon.ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
        </a>
      )}
    </div>
  )
}
