import type { ReactNode } from 'react'

type Props = { id?: string; kicker: string; title: ReactNode; intro?: ReactNode; action?: ReactNode; as?: 'h1' | 'h2' }

export function SectionHead({ id, kicker, title, intro, action, as: Heading = 'h2' }: Props) {
  return (
    <div className="section-head">
      <div className="section-head-main">
        <p className="kicker">{kicker}</p>
        <Heading id={id} className="display-md">
          {title}
        </Heading>
      </div>
      {(intro || action) && (
        <div className="section-head-side">
          {intro && <p>{intro}</p>}
          {action}
        </div>
      )}
    </div>
  )
}
