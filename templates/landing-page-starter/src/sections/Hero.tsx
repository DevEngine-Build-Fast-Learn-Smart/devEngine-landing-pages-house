export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-glow" />
      <div className="shell relative grid gap-10 py-20 sm:py-28 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:py-36">
        <div className="reveal">
          <p className="eyebrow">DevEngine · Starter template</p>
          <h1 id="hero-title" className="mt-5 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            A clean shell, waiting for its own idea.
          </h1>
        </div>
        <div className="reveal reveal-delay space-y-6">
          <p className="text-lg text-muted text-pretty">
            This page is the starting point for a new landing page. Copy it into <code>apps/&lt;slug&gt;</code>,
            write the research brief, then replace every section here with an original design.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#principles" className="btn btn-primary">
              See the principles
            </a>
            <a href="#questions" className="btn btn-ghost">
              Pre-flight questions
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
