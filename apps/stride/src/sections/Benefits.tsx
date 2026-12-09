import { WHY_STRIDE_PRINCIPLES } from '../data/catalog.ts'

export function Benefits() {
  return (
    <section id="why-stride" data-reveal className="border-b border-light-gray bg-off-white py-14 md:py-16">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-gray pb-5">
          <div>
            <p className="spec-label text-orange-ink">Shopping Approach</p>
            <h2 className="mt-1 font-display text-[clamp(1.65rem,3vw,2.3rem)] font-extrabold tracking-[-0.02em] text-stride-black">
              Why STRIDE
            </h2>
          </div>
          <p className="text-[0.85rem] text-warm-gray">
            Focused curation, direct UK size selection &amp; honest demonstration copy.
          </p>
        </div>

        <div data-stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_STRIDE_PRINCIPLES.map((item) => (
            <article
              key={item.code}
              className="flex flex-col justify-between rounded-2xl border border-light-gray bg-pure-white p-5"
            >
              <div>
                <span className="font-mono text-[0.78rem] font-semibold text-orange-ink">{item.code}</span>
                <h3 className="mt-2 font-display text-[1.06rem] font-bold text-stride-black">{item.title}</h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-warm-gray">{item.body}</p>
              </div>
              <div className="mt-4 h-0.5 w-8 bg-electric-orange" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
