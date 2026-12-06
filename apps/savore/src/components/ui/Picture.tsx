import { asset } from '../../lib/asset.ts'

export interface ImageAsset {
  /** Path inside public/ without width suffix or extension, e.g. "images/hero/solstice". */
  src: string
  /** Generated widths; files exist as `${src}-${w}.avif` and `${src}-${w}.webp`. */
  widths: readonly number[]
  /** Intrinsic size of the largest rendition — used for aspect ratio and to prevent layout shift. */
  width: number
  height: number
  alt: string
  /** CSS object-position focal point, e.g. "50% 60%". */
  focus?: string
  /** Optional stronger colour grade for photos that sit outside the house palette. */
  grade?: string
}

interface PictureProps {
  image: ImageAsset
  /** The `sizes` attribute — describe the rendered width at each breakpoint. */
  sizes: string
  priority?: boolean
  className?: string
  /** Override alt text (use "" for purely decorative usage). */
  alt?: string
  /** Art-directed crop for narrow screens (used below `mobileQuery`). */
  mobile?: ImageAsset
  mobileQuery?: string
  mobileSizes?: string
}

const srcSet = (image: ImageAsset, ext: 'avif' | 'webp') =>
  image.widths.map((w) => `${asset(`${image.src}-${w}.${ext}`)} ${w}w`).join(', ')

/**
 * Responsive <picture> with AVIF + WebP sources. Paths go through asset()
 * so they resolve under the GitHub Pages base path (/<repo>/<slug>/).
 */
export function Picture({ image, sizes, priority = false, className = '', alt, mobile, mobileQuery = '(max-width: 767px)', mobileSizes = '100vw' }: PictureProps) {
  const fallbackWidth = image.widths[Math.min(1, image.widths.length - 1)]
  return (
    <picture>
      {mobile && <source type="image/avif" media={mobileQuery} srcSet={srcSet(mobile, 'avif')} sizes={mobileSizes} width={mobile.width} height={mobile.height} />}
      {mobile && <source type="image/webp" media={mobileQuery} srcSet={srcSet(mobile, 'webp')} sizes={mobileSizes} width={mobile.width} height={mobile.height} />}
      <source type="image/avif" srcSet={srcSet(image, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(image, 'webp')} sizes={sizes} />
      <img
        src={asset(`${image.src}-${fallbackWidth}.webp`)}
        width={image.width}
        height={image.height}
        alt={alt ?? image.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
        style={{ objectPosition: image.focus, filter: image.grade }}
      />
    </picture>
  )
}
