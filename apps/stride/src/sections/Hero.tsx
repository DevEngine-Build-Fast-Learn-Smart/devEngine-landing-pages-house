import { sneakers } from '../data/catalog.ts'
import { editorialImage } from '../data/images.ts'
import { site } from '../data/site.ts'
import { useStore } from '../hooks/useStore.tsx'
import { Icon } from '../components/ui/Icon.tsx'
import { Picture } from '../components/ui/Picture.tsx'

export function Hero() {
  const { jumpToSection, openOverlay } = useStore()

  return (
    <section id="hero" className="border-b border-white/10 bg-stride-black text-pure-white">
      <div className="shell py-10 md:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
          {/* Editorial Copy Stack */}
          <div className="space-y-6">
            <div className="hero-rise-1 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-graphite px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-electric-orange" aria-hidden="true" />
              <span className="spec-label text-pure-white">{site.badge}</span>
            </div>

            <h1 className="hero-rise-2 font-display text-[clamp(2.45rem,5.6vw,4.7rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.04em] text-pure-white">
              EVERY STEP{' '}
              <br />
              MAKES A{' '}
              <span className="text-electric-orange">STATEMENT.</span>
            </h1>

            <p className="hero-rise-3 max-w-lg text-[1.02rem] leading-relaxed text-muted-sand">
              Discover everyday sneakers built around movement, comfort, and individual expression.
            </p>

            <div className="hero-rise-3 flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => jumpToSection('featured-grid', 'all', false)}
                className="stride-btn group inline-flex items-center gap-2 rounded-full bg-electric-orange px-6 py-3.5 text-[0.86rem] font-bold text-stride-black hover:bg-pure-white"
              >
                <span>Shop the collection</span>
                <Icon.ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => jumpToSection('featured-grid', 'all', true)}
                className="stride-btn inline-flex items-center gap-2 rounded-full border border-white/25 bg-transparent px-6 py-3.5 text-[0.86rem] font-semibold text-pure-white hover:border-electric-orange hover:text-electric-orange"
              >
                <span>Explore new drops</span>
              </button>
            </div>

            {/* Compact Spec Bar */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-5 font-mono text-[0.75rem]">
              <div>
                <p className="text-muted-sand/70">CURATION</p>
                <p className="mt-0.5 font-semibold text-pure-white">{sneakers.length} Pairs · 4 Lines</p>
              </div>
              <div>
                <p className="text-muted-sand/70">SIZING SYSTEM</p>
                <button
                  type="button"
                  onClick={() => openOverlay({ kind: 'size-guide' })}
                  className="mt-0.5 font-semibold text-pure-white underline decoration-electric-orange underline-offset-4 hover:text-electric-orange"
                >
                  UK 6 – 11 + Guide
                </button>
              </div>
              <div>
                <p className="text-muted-sand/70">SAMPLE CODES</p>
                <p className="mt-0.5 font-semibold text-electric-orange">STRIDE10 · STEP5</p>
              </div>
            </div>
          </div>

          {/* Asymmetric Campaign Composition */}
          <div className="hero-photo-in relative">
            <div className="overflow-hidden rounded-[26px] border border-white/20 bg-graphite p-2 shadow-2xl">
              <div className="overflow-hidden rounded-[18px]">
                <Picture
                  image={editorialImage(
                    'ed-hero',
                    'Close-up black and white sneaker with orange accent block worn on wooden floorboards',
                  )}
                  priority
                  sizes="(max-width: 768px) 96vw, 760px"
                  className="block aspect-[16/11] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-2 pt-3.5">
                <div>
                  <p className="spec-label text-electric-orange">Sample Feature · Lifestyle</p>
                  <p className="mt-0.5 font-display text-[0.98rem] font-bold text-pure-white">
                    Sculpted Block Heel Silhouettes
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openOverlay({ kind: 'quick', productId: 'stride-street-01' })}
                  className="stride-btn rounded-full bg-pure-white px-4 py-1.5 text-[0.75rem] font-bold text-stride-black hover:bg-electric-orange"
                >
                  Quick Inspect
                </button>
              </div>
            </div>

            {/* Secondary Worn Urban Jump Card */}
            <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-white/15 bg-deep-charcoal p-2.5">
              <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-graphite">
                <Picture
                  image={editorialImage(
                    'ed-street-worn',
                    'Sneakers captured mid-stride leaping across wet city asphalt',
                  )}
                  priority
                  sizes="120px"
                  className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="spec-label text-muted-sand">Street Motion</p>
                <p className="truncate font-display text-[0.88rem] font-bold text-pure-white">
                  Built for daily city pavement
                </p>
              </div>
              <button
                type="button"
                onClick={() => jumpToSection('editorial')}
                className="shrink-0 rounded-full border border-white/20 px-3 py-1 font-mono text-[0.7rem] font-semibold text-pure-white hover:border-electric-orange hover:text-electric-orange"
              >
                Story →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
