import type { ImageAsset } from '../data/images.ts'

type Props = { image: ImageAsset; className?: string; sizes?: string; priority?: boolean; decorative?: boolean }

/** Responsive AVIF + WebP picture. Paths go through BASE_URL so they work under the Pages sub-path. */
export function Picture({ image, className, sizes = '100vw', priority = false, decorative = false }: Props) {
  const base = import.meta.env.BASE_URL
  const srcset = (format: 'avif' | 'webp') => image.widths.map((width) => `${base}${image.src}-${width}.${format} ${width}w`).join(', ')
  const fallback = image.widths[image.widths.length - 1]
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcset('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcset('webp')} sizes={sizes} />
      <img
        src={`${base}${image.src}-${fallback}.webp`}
        width={image.width}
        height={image.height}
        alt={decorative ? '' : image.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={{ objectPosition: image.focus }}
      />
    </picture>
  )
}
