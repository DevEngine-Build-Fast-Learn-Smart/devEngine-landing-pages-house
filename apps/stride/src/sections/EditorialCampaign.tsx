import { editorialImage } from '../data/images.ts'
import { useStore } from '../hooks/useStore.tsx'
import { Icon } from '../components/ui/Icon.tsx'
import { Picture } from '../components/ui/Picture.tsx'

export function EditorialCampaign() {
  const { jumpToSection, openOverlay } = useStore()

  return (
    <section id="editorial" data-reveal className="bg-deep-charcoal py-14 text-pure-white md:py-20">
      <div className="shell grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        {/* Primary Real Worn Lifestyle Photography */}
        <div className="grid gap-4 sm:grid-cols-[1fr_14rem]">
          <div className="overflow-hidden rounded-3xl border border-white/12 bg-graphite">
            <Picture
              image={editorialImage(
                'ed-everyday',
                'Runner lacing orange-accented black sneakers on dawn urban city street',
              )}
              priority
              sizes="(max-width: 768px) 92vw, 520px"
              className="block aspect-[16/10] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
            />
          </div>

          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-stride-black p-3">
            <div className="overflow-hidden rounded-xl bg-graphite">
              <Picture
                image={editorialImage(
                  'ed-detail-macro',
                  'Close-up monochrome leather stitch panels and midsole seam craftsmanship',
                )}
                priority
                sizes="240px"
                className="block aspect-square w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              />
            </div>
            <div className="pt-3">
              <p className="spec-label text-electric-orange">Material Study</p>
              <p className="mt-1 text-[0.78rem] leading-snug text-muted-sand">
                Layered panels &amp; clean stitching illustrated in sample imagery.
              </p>
            </div>
          </div>
        </div>

        {/* Bold Minimal Typography Story */}
        <div className="space-y-5">
          <p className="spec-label text-electric-orange">Editorial Feature</p>
          <h2 className="font-display text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-pure-white">
            BUILT FOR THE EVERYDAY.
          </h2>
          <p className="max-w-lg text-[0.98rem] leading-relaxed text-muted-sand">
            From early mornings to late-night city walks, find a pair that moves with your rhythm. Thoughtful uppers,
            clear UK sizing, and honest material descriptions—never inflated athletic claims.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => jumpToSection('featured-grid', 'all', false)}
              className="stride-btn group inline-flex items-center gap-2 rounded-full bg-pure-white px-6 py-3 text-[0.84rem] font-bold text-stride-black hover:bg-electric-orange"
            >
              <span>Find your stride</span>
              <Icon.ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => openOverlay({ kind: 'size-guide' })}
              className="stride-btn inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-[0.82rem] font-semibold text-pure-white hover:border-electric-orange"
            >
              <Icon.Ruler size={15} />
              <span>Check UK / CM Fit Guide</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
