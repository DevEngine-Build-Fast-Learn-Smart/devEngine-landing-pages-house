import { images } from '../data/images.ts'
import { asset } from '../lib/asset.ts'
import { scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'
import type { ImageAsset } from '../components/ui/Picture.tsx'

const set = (img: ImageAsset, ext: 'avif' | 'webp') => img.widths.map((w) => `${asset(`${img.src}-${w}.${ext}`)} ${w}w`).join(', ')

/**
 * Section 03 — campaign hero. Art-directed per breakpoint: a portrait photograph
 * (own focal point) on phones, a landscape photograph from 768px.
 */
export function HeroSection() {
  const { heroL, heroP } = images
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-charcoal text-paper">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <picture>
          <source media="(max-width: 767px)" type="image/avif" srcSet={set(heroP, 'avif')} sizes="100vw" />
          <source media="(max-width: 767px)" type="image/webp" srcSet={set(heroP, 'webp')} sizes="100vw" />
          <source type="image/avif" srcSet={set(heroL, 'avif')} sizes="100vw" />
          <source type="image/webp" srcSet={set(heroL, 'webp')} sizes="100vw" />
          <img
            src={asset(`${heroL.src}-${heroL.widths[1]}.webp`)}
            width={heroL.width}
            height={heroL.height}
            alt=""
            fetchPriority="high"
            decoding="sync"
            className="hero-image grade size-full object-cover object-[var(--focus-p)] md:object-[var(--focus-l)]"
            style={cssVars({ '--focus-l': heroL.focus ?? '50% 50%', '--focus-p': heroP.focus ?? '50% 50%' })}
          />
        </picture>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(25,24,22,0.25)_0%,rgba(25,24,22,0)_30%,rgba(25,24,22,0.25)_60%,rgba(25,24,22,0.78)_100%)]" />
        <div className="hero-curtain absolute inset-0 bg-charcoal" />
      </div>

      <div className="wrap flex min-h-[max(34rem,calc(100svh-var(--header-height)-2.25rem))] flex-col justify-end pt-24 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pb-14">
        <p className="caps fade-late" style={cssVars({ '--i': -2 })}>
          Autumn — Winter · Collection 01
        </p>
        <h1 id="hero-title" className="display-hero mt-5 max-w-[14ch]">
          <span className="rise">
            <span style={cssVars({ '--i': 0 })}>An expression</span>
          </span>
          <span className="rise">
            <span style={cssVars({ '--i': 1 })} className="italic">
              of you.
            </span>
          </span>
        </h1>
        <div className="fade-late mt-8 grid gap-8 md:grid-cols-[minmax(0,26rem)_auto] md:items-end md:justify-between" style={cssVars({ '--i': 1 })}>
          <p className="lede text-paper/90">Considered silhouettes, tactile materials, and timeless pieces designed for the way we live.</p>
          <div className="flex flex-col gap-3 xs:flex-row">
            <a
              href="#new-season"
              className="btn btn-paper"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('new-season')
              }}
            >
              Discover the collection
            </a>
            <a
              href="#campaign"
              className="btn btn-line-light"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('campaign')
              }}
            >
              The campaign
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
