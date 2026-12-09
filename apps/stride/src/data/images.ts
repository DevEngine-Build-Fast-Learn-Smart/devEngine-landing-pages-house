export type ImageAsset = {
  src: string
  width: number
  height: number
  widths: number[]
  alt: string
  focus: string
}

/** Auto-measured dimensions from Retina AVIF/WebP outputs (`scripts/build-images.sh`). */
const IMAGE_DIMS: Record<string, { w: number; h: number }> = {
  'ed-detail-macro': { w: 1024, h: 683 },
  'ed-everyday': { w: 1440, h: 900 },
  'ed-hero': { w: 1440, h: 961 },
  'ed-street-worn': { w: 1440, h: 960 },
  'alt-canvas-studio': { w: 960, h: 720 },
  'alt-court-game': { w: 960, h: 540 },
  'alt-court-worn': { w: 960, h: 636 },
  'alt-outfit-flatlay': { w: 960, h: 640 },
  'stride-aero': { w: 960, h: 640 },
  'stride-court-01': { w: 960, h: 638 },
  'stride-court-pro': { w: 960, h: 639 },
  'stride-daily': { w: 960, h: 640 },
  'stride-flex': { w: 960, h: 557 },
  'stride-form': { w: 960, h: 540 },
  'stride-motion': { w: 960, h: 669 },
  'stride-pace': { w: 960, h: 960 },
  'stride-retro': { w: 960, h: 640 },
  'stride-street-01': { w: 960, h: 640 },
  'stride-train': { w: 960, h: 540 },
  'stride-velocity': { w: 960, h: 498 },
}

const FOCUS_MAP: Record<string, string> = {
  'ed-hero': '50% 60%',
  'ed-everyday': '50% 45%',
  'ed-street-worn': '50% 55%',
  'ed-detail-macro': '50% 50%',
  'stride-pace': '50% 50%',
  'stride-court-pro': '50% 48%',
}

export function editorialImage(slug: string, alt: string): ImageAsset {
  const dims = IMAGE_DIMS[slug] ?? { w: 1440, h: 960 }
  return {
    src: `images/editorial/${slug}`,
    width: dims.w,
    height: dims.h,
    widths: [720, 1440],
    alt,
    focus: FOCUS_MAP[slug] ?? '50% 50%',
  }
}

export function productImage(slug: string, alt: string): ImageAsset {
  if (slug.startsWith('ed-')) return editorialImage(slug, alt)
  const dims = IMAGE_DIMS[slug] ?? { w: 960, h: 640 }
  return {
    src: `images/products/${slug}`,
    width: dims.w,
    height: dims.h,
    widths: [480, 960],
    alt,
    focus: FOCUS_MAP[slug] ?? '50% 50%',
  }
}
