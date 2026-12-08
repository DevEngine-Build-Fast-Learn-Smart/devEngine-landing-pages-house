export type ImageAsset = {
  src: string
  width: number
  height: number
  widths: number[]
  alt: string
  focus: string
}

/** Auto-measured heights from encoded AVIF/WebP sets. */
export const PHOTO_HEIGHTS: Record<string, number> = {
  "ed-cat-corner": 1280,
  "ed-cats-banner": 640,
  "ed-dogs-banner": 560,
  "ed-grooming-moment": 713,
  "ed-hero-pets": 1440,
  "ed-home-space": 675,
  "ed-moments": 1440,
  "ed-pet-travel": 640,
  "ed-playtime": 720,
  "ed-walking": 640,
  "active-paws-adult": 591,
  "bite-size-dog-treats": 514,
  "cat-chase-wand": 675,
  "cat-club-everyday": 540,
  "cat-corner-tree": 960,
  "city-walk-leash": 720,
  "clean-paws-wipes": 616,
  "clean-routine-bags": 540,
  "clean-scoop-tool": 1091,
  "cloud-nest-bed": 421,
  "clump-clay-litter": 960,
  "cozy-place-blanket": 480,
  "crunch-club-snacks": 540,
  "daily-feast-chicken": 540,
  "daily-tag-id": 684,
  "day-trip-bag": 720,
  "easy-trim-clipper": 399,
  "fetch-club-ball": 480,
  "fresh-bath-shampoo": 478,
  "fresh-space-deodorizer": 478,
  "gentle-brush-dog": 592,
  "go-together-carrier": 720,
  "good-day-dog-food": 619,
  "good-reward-mix": 540,
  "happy-chews-dog": 480,
  "happy-whiskers-chicken": 900,
  "home-base-bowl": 720,
  "little-hunter-mouse": 960,
  "little-loop-cat-collar": 480,
  "little-lounge-cat-bed": 493,
  "little-pup-kibble": 419,
  "little-purr-kitten": 538,
  "paw-care-kit": 540,
  "paw-puzzle-toy": 540,
  "paw-rest-cushion": 403,
  "pine-scoop-litter": 960,
  "play-loop-dog": 647,
  "purr-bites-cat": 540,
  "purr-daily-cat-food": 1280,
  "slow-dinner-dog-pack": 566,
  "soft-coat-comb": 480,
  "soft-den-covered": 480,
  "soft-dinner-cat-pack": 720,
  "soft-mat-litter": 540,
  "soft-step-collar": 540,
  "tail-bowl-wet-dog": 539,
  "tidy-tray-litter": 540,
  "trail-buddy-harness": 540,
  "tug-time-rope": 800,
  "tuna-tiny-cat": 720,
  "walk-kit-set": 480,
  "walk-pack-kit": 480,
  "water-break-bottle": 1066,
  "whisker-bowl-wet-cat": 539,
}

const FOCUS_MAP: Record<string, string> = {
  "ed-hero-pets": "50% 42%",
  "ed-moments": "50% 30%",
  "ed-cat-corner": "50% 35%",
  "ed-cats-banner": "50% 45%",
  "little-hunter-mouse": "50% 35%",
  "water-break-bottle": "50% 35%",
  "purr-daily-cat-food": "50% 50%",
  "go-together-carrier": "50% 35%",
}

export function editorialImage(slug: string, alt: string): ImageAsset {
  return {
    src: `images/editorial/${slug}`,
    width: 960,
    height: PHOTO_HEIGHTS[slug] ?? 640,
    widths: [480, 960],
    alt,
    focus: FOCUS_MAP[slug] ?? "50% 45%",
  }
}

export function productPhoto(slug: string, name?: string): ImageAsset {
  return {
    src: `images/products/${slug}`,
    width: 720,
    height: PHOTO_HEIGHTS[slug] ?? 540,
    widths: [360, 720],
    alt: name ? `${name} — representative real product photograph` : "Representative pet product photograph",
    focus: FOCUS_MAP[slug] ?? "50% 48%",
  }
}
