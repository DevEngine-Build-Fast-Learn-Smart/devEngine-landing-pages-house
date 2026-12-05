import { ConnectIcon, FlowIcon, SparkIcon } from '../components/ui/Icons.tsx'
import { SectionHeader } from '../components/ui/SectionHeader.tsx'
import { steps } from '../data/content.ts'
import { cssVars } from '../lib/style.ts'

const stepIcons = [ConnectIcon, FlowIcon, SparkIcon]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="section relative overflow-hidden border-y border-line bg-deep/50">
      <div className="container-wide">
        <SectionHeader
          id="how-title"
          index="07"
          label="How it works"
          align="center"
          title={
            <>
              Intelligence, <span className="text-signal">without the complexity.</span>
            </>
          }
        />

        <ol className="relative mt-14 grid gap-5 sm:mt-20 md:grid-cols-3 md:gap-6">
          {/* Rail connecting the stages */}
          <span aria-hidden="true" className="how-rail absolute top-8 right-[16%] left-[16%] hidden h-px bg-line-strong md:block" data-reveal>
            <span className="how-rail-fill absolute inset-0 origin-left bg-[linear-gradient(90deg,var(--color-lime),var(--color-violet))]" />
          </span>
          {steps.map((step, i) => {
            const Icon = stepIcons[i]
            return (
              <li key={step.title} className="relative text-center" data-reveal style={cssVars({ '--reveal-delay': i * 2 })}>
                <span className="relative mx-auto flex size-16 items-center justify-center rounded-2xl border border-line-strong bg-midnight text-lime shadow-[0_0_0_8px_var(--color-deep)]">
                  <Icon size={24} />
                  <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-lime font-mono text-[0.6875rem] font-bold text-lime-ink">
                    {i + 1}
                  </span>
                </span>
                <h3 className="display-md mt-6">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-fg-2">{step.body}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
