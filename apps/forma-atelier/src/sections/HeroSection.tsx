import type { MouseEvent } from 'react'
import { ScrollIndicator } from '../components/layout/ScrollIndicator.tsx'
import { ArrowRight } from '../components/ui/Icons.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { images } from '../data/images.ts'
import { scrollToSection } from '../lib/scroll.ts'
import { cssVars } from '../lib/style.ts'

const lines = ['Spaces', 'shaped', 'by light.']

export function HeroSection() {
  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    scrollToSection(id)
  }

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="hero relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-ivory"
    >
      {/* Media — the headline never waits for this image. */}
      <div aria-hidden="true" className="hero-media absolute inset-0 -z-10">
        <div className="hero-parallax h-full w-full">
          <Picture image={images.hero} sizes="100vw" priority className="hero-image h-full w-full object-cover" alt="" />
        </div>
        {/* Scrims keep the type above WCAG AA contrast over the bright courtyard. */}
        <div className="absolute inset-0 bg-night/30" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,24,21,0.6)_0%,rgba(23,24,21,0.2)_22%,rgba(23,24,21,0.45)_48%,rgba(23,24,21,0.8)_75%,rgba(23,24,21,0.94)_100%)]" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(23,24,21,0.5)_0%,rgba(23,24,21,0)_55%,rgba(23,24,21,0.35)_100%)] lg:block" />
      </div>

      <div className="container-wide flex flex-1 flex-col justify-end pt-[calc(var(--nav-height)+3rem)] pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pb-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="label fade-in mb-6 flex items-center gap-4 text-sand sm:mb-8" style={cssVars({ '--line': -3 })}>
              <span>Architecture &amp; interiors</span>
              <span aria-hidden="true" className="hidden h-px w-10 bg-current sm:block" />
              <span className="hidden text-ivory/80 sm:inline">Lisbon · Worldwide</span>
            </p>
            <h1 id="hero-title" className="display-xl">
              {lines.map((line, index) => (
                <span key={line} className="line-mask">
                  <span style={cssVars({ '--line': index })} className={index === 2 ? 'italic' : undefined}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div className="fade-in grid gap-8 lg:col-span-4 lg:pb-3" style={cssVars({ '--line': 2 })}>
            <p className="lede max-w-[26rem] text-ivory">
              We create enduring environments where architecture, nature and human experience exist in harmony.
            </p>
            <div className="flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              <a href="#work" onClick={(event) => go(event, 'work')} className="btn btn-solid-light">
                Explore projects <ArrowRight className="btn-arrow" />
              </a>
              <a href="#contact" onClick={(event) => go(event, 'contact')} className="btn btn-outline-light">
                Private consultation
              </a>
            </div>
          </div>
        </div>

        <div
          className="fade-in mt-12 flex items-end justify-between gap-6 border-t border-ivory/20 pt-5 sm:mt-16"
          style={cssVars({ '--line': 4 })}
        >
          <dl className="hero-meta grid grid-cols-2 gap-x-10 gap-y-1 text-[0.8125rem] text-ivory/75 sm:flex sm:gap-12">
            <div>
              <dt className="label text-ivory/55">Featured concept</dt>
              <dd>Casa Aurelia</dd>
            </div>
            <div>
              <dt className="label text-ivory/55">Typology</dt>
              <dd>Courtyard house</dd>
            </div>
            <div className="hidden sm:block">
              <dt className="label text-ivory/55">Setting</dt>
              <dd>Mediterranean island · concept</dd>
            </div>
          </dl>
          <ScrollIndicator targetId="studio" />
        </div>
      </div>
    </section>
  )
}
