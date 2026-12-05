const QUESTIONS = [
  {
    q: 'Does the page build under the Pages base path?',
    a: 'Run `pnpm build:pages` from the repository root and open the result with `pnpm preview:pages`. Every asset should load from /<repo>/<slug>/.',
  },
  {
    q: 'Is it usable without a mouse?',
    a: 'Tab through the page. Every interactive element needs a visible focus state and must work with Enter or Space.',
  },
  {
    q: 'Does it hold up at 360px?',
    a: 'Check small mobile, large mobile, tablet, laptop and wide desktop. There should be no horizontal scrolling and no clipped text.',
  },
  {
    q: 'Are third-party assets credited and licensed?',
    a: 'Record every font, image, icon, model or snippet in the app README or ASSET_CREDITS.md, with its source URL and license.',
  },
]

export function Questions() {
  return (
    <section id="questions" aria-labelledby="questions-title" className="border-t border-line py-20 sm:py-28">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <h2 id="questions-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Pre-flight questions
        </h2>
        <div className="divide-y divide-line border-y border-line">
          {QUESTIONS.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
                {item.q}
                <span aria-hidden="true" className="text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
