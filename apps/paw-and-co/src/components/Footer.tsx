import { useState } from 'react'
import { categories } from '../data/catalog.ts'
import { collections } from '../data/content.ts'
import { editorialImage, productPhoto } from '../data/images.ts'
import { site } from '../data/site.ts'
import { link } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'
import { LicenceNotice } from './LicenceNotice.tsx'
import { Picture } from './Picture.tsx'

const CAT_PLAY_FRAMES = [
  { kind: 'prod', slug: 'little-hunter-mouse', alt: 'Tabby kitten mid-pounce reaching toward hanging lure', delay: '-1.5s' },
  { kind: 'prod', slug: 'soft-den-covered', alt: 'Playful kittens peeking out of cozy blanket cave', delay: '-5.5s' },
  { kind: 'prod', slug: 'cat-chase-wand', alt: 'Playful indoor cat swatting wand after chase', delay: '-9.5s' },
  { kind: 'prod', slug: 'little-loop-cat-collar', alt: 'Curious tabby cat watching movement carefully', delay: '-13.5s' },
  { kind: 'ed', slug: 'ed-cat-corner', alt: 'Domestic cat perched beside sunlit climbing tree', delay: '-17.5s' },
  { kind: 'ed', slug: 'ed-cats-banner', alt: 'Relaxed house cat basking in warm window light', delay: '-21.5s' },
] as const

export function Footer() {
  const { notify } = useShop()
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.includes('@')) return
    setJoined(true)
    setEmail('')
    notify('Newsletter sample email recorded locally.')
  }

  return (
    <footer className="bg-deep-ink pt-16 text-warm-milk">
      <div className="shell">
        <div className="grid gap-10 border-b border-white/12 pb-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          {/* Dark Espresso Boutique Studio Column */}
          <div className="space-y-4">
            <a href={link('/')} className="inline-flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-t-full rounded-b-lg bg-coral"
                aria-hidden="true"
              >
                <span className="h-3 w-3 rounded-full bg-butter" />
              </span>
              <span className="font-display text-[1.42rem] font-extrabold tracking-[-0.04em] text-soft-ivory">
                {site.name}
              </span>
            </a>

            <p className="max-w-sm text-[0.9rem] leading-relaxed text-warm-sand/90">
              {site.tagline} Design-forward food, toys, beds and walking gear for modern homes with dogs and cats.
            </p>
            <p className="max-w-sm text-[0.74rem] leading-relaxed text-warm-sand/65">{site.disclosure}</p>

            <form onSubmit={handleSubmit} className="max-w-sm pt-2">
              <label htmlFor="paw-footer-news" className="block text-[0.78rem] font-bold text-butter">
                Weekend notes &amp; new drops (Demo)
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="paw-footer-news"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[0.84rem] text-soft-ivory placeholder:text-warm-sand/55 focus:border-butter focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-spring shrink-0 rounded-full bg-coral px-5 py-2 text-[0.78rem] font-extrabold text-deep-ink hover:bg-butter"
                >
                  {joined ? 'Recorded' : 'Join'}
                </button>
              </div>
            </form>

            <div className="flex items-center gap-2 pt-1 text-[0.72rem] text-warm-sand/70">
              <span>Preview social badges:</span>
              {['IG', 'YT', 'TT'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => notify('Social channels are omitted in this fictional preview.')}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 font-bold text-soft-ivory hover:border-butter hover:text-butter"
                  aria-label={`Fictional ${s} badge`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Column 1 */}
          <div>
            <p className="eyebrow !text-butter">Shop Aisles</p>
            <ul className="mt-4 space-y-2.5 text-[0.86rem] text-warm-sand/80">
              <li>
                <a href={link('/dogs')} className="font-bold text-soft-ivory hover:text-butter">
                  Shop for Dogs
                </a>
              </li>
              <li>
                <a href={link('/cats')} className="font-bold text-soft-ivory hover:text-butter">
                  Shop for Cats
                </a>
              </li>
              {categories.slice(0, 7).map((c) => (
                <li key={c.slug}>
                  <a href={link(`/category/${c.slug}`)} className="hover:text-butter">
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <p className="eyebrow !text-butter">Collections</p>
            <ul className="mt-4 space-y-2.5 text-[0.86rem] text-warm-sand/80">
              {collections.map((col) => (
                <li key={col.slug}>
                  <a href={link(`/collections/${col.slug}`)} className="hover:text-butter">
                    {col.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <p className="eyebrow !text-butter">Tools &amp; Studio</p>
            <ul className="mt-4 space-y-2.5 text-[0.86rem] text-warm-sand/80">
              <li>
                <a href={link('/pet-finder')} className="hover:text-butter">
                  Pet Finder
                </a>
              </li>
              <li>
                <a href={link('/pet-profile')} className="hover:text-butter">
                  Local Pet Profile
                </a>
              </li>
              <li>
                <a href={link('/size-guide')} className="hover:text-butter">
                  Measurement Size Guide
                </a>
              </li>
              <li>
                <a href={link('/journal')} className="hover:text-butter">
                  Pet Lifestyle Journal
                </a>
              </li>
              <li>
                <a href={link('/about')} className="hover:text-butter">
                  About PAW &amp; CO.
                </a>
              </li>
              <li>
                <a href="#faq-section" className="hover:text-butter">
                  Frequently Asked Details
                </a>
              </li>
              <li>
                <a
                  href={site.legal.contactUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-soft-ivory hover:text-butter"
                >
                  DevEngine Inquiries
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <LicenceNotice />

      <div className="shell mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 py-6 text-[0.75rem] text-warm-sand/70">
        <p>
          © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
        </p>
        <p>Fictional e-commerce demonstration preview (`pawco:*` local state only).</p>
      </div>

      {/* Pure Non-Interactive Big Looping Cat Play Finale (Zero buttons or tap prompts) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative select-none overflow-hidden border-t border-white/10 bg-[#0E1512] py-10 md:py-14"
      >
        <div className="aura-orb-1 absolute -left-24 -top-16 h-[420px] w-[420px] rounded-full bg-lilac/22 blur-3xl" />
        <div className="aura-orb-2 absolute -bottom-24 -right-24 h-[460px] w-[460px] rounded-full bg-coral/18 blur-3xl" />

        <div className="shell relative z-10">
          <div className="relative h-[360px] w-full overflow-hidden rounded-[38px] border border-white/15 bg-[#141D18] shadow-2xl sm:h-[460px] lg:h-[520px]">
            {CAT_PLAY_FRAMES.map((frame) => {
              const img =
                frame.kind === 'ed'
                  ? editorialImage(frame.slug, frame.alt)
                  : productPhoto(frame.slug, frame.alt)
              return (
                <div
                  key={frame.slug}
                  className="cat-cinema-frame absolute inset-0"
                  style={{ animationDelay: frame.delay }}
                >
                  <Picture
                    image={img}
                    priority
                    decorative
                    sizes="1280px"
                    className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                  />
                </div>
              )
            })}

            {/* Soft Edge Vignette + Orbiting Light Lure & Sunbeam Dust Motes */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1512]/80 via-transparent to-[#0E1512]/25" />
            <div className="cat-cinema-lure absolute right-[18%] top-[24%] h-14 w-14 rounded-full bg-butter/45 blur-md" />
            <div className="mote-float-1 absolute left-[14%] bottom-[24%] h-5 w-5 rounded-full bg-butter/60 blur-[1px]" />
            <div className="mote-float-2 absolute left-[48%] top-[20%] h-4 w-4 rounded-full bg-coral/55 blur-[1px]" />
            <div className="mote-float-3 absolute right-[28%] bottom-[30%] h-6 w-6 rounded-full bg-lavender/60 blur-[1px]" />
          </div>
        </div>
      </div>
    </footer>
  )
}
