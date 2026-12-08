const PRINCIPLES = [
  {
    title: 'Research before pixels',
    body: 'Write docs/research/<slug>.md first: audience, conversion goal, reference matrix and an original art direction.',
  },
  {
    title: 'Own every asset path',
    body: 'Import assets from src/ or resolve public files with asset(). Root-absolute paths break under /<repo>/<slug>/.',
  },
  {
    title: 'Motion with a reason',
    body: 'Start with CSS. Add an animation or 3D library only when the concept needs it, and always honour reduced motion.',
  },
  {
    title: 'Nothing fake',
    body: 'No invented testimonials, logos, ratings or counts. Every button, menu and form must actually work.',
  },
]

export function Principles() {
  return (
    <section id="principles" aria-labelledby="principles-title" className="border-t border-line py-20 sm:py-28">
      <div className="shell">
        <h2 id="principles-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Four rules this starter keeps
        </h2>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {PRINCIPLES.map((item, index) => (
            <li key={item.title} className="bg-surface p-6 sm:p-8">
              <span className="font-display text-sm text-accent">0{index + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
