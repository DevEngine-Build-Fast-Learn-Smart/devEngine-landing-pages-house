import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { images } from '../data/images.ts'
import { useShop } from '../lib/shop.tsx'

export function Workspace() {
  const { shop } = useShop()
  return (
    <section id="workspace" className="section section--violet" aria-labelledby="workspace-title">
      <div className="shell workspace">
        <div className="workspace__text" data-reveal>
          <p className="eyebrow"><span className="mono">03</span> The creative workspace</p>
          <h2 id="workspace-title" className="display-2">
            Make space for <em>what matters.</em>
          </h2>
          <p className="section-lede">
            From the first idea to the final detail, give your thoughts a place to take shape.
          </p>
          <ul className="margin-notes">
            <li><span className="mono">a.</span> One notebook within reach.</li>
            <li><span className="mono">b.</span> One pen you enjoy holding.</li>
            <li><span className="mono">c.</span> A surface clear enough to begin.</li>
          </ul>
          <button type="button" className="btn btn--ink" onClick={() => shop('desk')}>
            Explore desk essentials <Icon name="arrow" className="size-4" />
          </button>
        </div>
        <div className="workspace__media">
          <figure className="workspace__wide reveal-wipe" data-reveal>
            <Picture image={images.campDesk} sizes="(min-width: 1024px) 50vw, 92vw" />
          </figure>
          <figure className="workspace__tall reveal-wipe" data-reveal>
            <Picture image={images.campWrite} sizes="(min-width: 1024px) 22vw, 46vw" />
            <figcaption className="mono">Fig. 3 — First draft</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
