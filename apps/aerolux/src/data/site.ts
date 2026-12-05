/**
 * Site configuration. `name` is used in the mandatory DevEngine licence notice.
 * AEROLUX is a fictional travel brand — no real properties, partners, staff or addresses.
 */
export interface SocialLink {
  label: string
  /** Leave empty to hide. Empty links are never rendered as dead controls. */
  href: string
}

export const site = {
  name: 'AEROLUX',
  tagline: 'Beyond the Ordinary. Into the Extraordinary.',
  statement: 'A world of extraordinary stays, remarkable destinations, and unforgettable experiences.',
  edition: '005',

  /**
   * Real inquiry address for reservation requests. Intentionally EMPTY: no real AEROLUX/DevEngine
   * address has been supplied. While empty, the inquiry form offers "copy summary" only — never a
   * mailto to an invented address. Set it to a real address to enable an email draft.
   */
  inquiryEmail: '',

  socials: [
    { label: 'Instagram', href: '' },
    { label: 'Pinterest', href: '' },
  ] satisfies SocialLink[],

  legal: {
    owner: 'DevEngine',
    copyrightYear: 2026,
    /** Official DevEngine purchase/licensing page (supplied by the owner). Empty → plain text, never a dead link. */
    purchaseUrl: 'https://www.devenginehq.com/landing-page-designs',
    /** Official DevEngine contact page for licensing inquiries. Empty → plain text. */
    contactUrl: 'https://www.devenginehq.com/home#contact',
  },
} as const

export const announcements = ['Discover a different kind of escape.', 'Extraordinary places. Thoughtfully curated.'] as const

export const navLinks = [
  { id: 'destinations', label: 'Destinations' },
  { id: 'stays', label: 'Stays' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'journal', label: 'Journal' },
] as const
