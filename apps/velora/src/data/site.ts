/**
 * Site configuration. `name` is used in the mandatory DevEngine licence notice.
 * Every DevEngine design must keep the licence notice (see memory.md, standing rule).
 * VELORA is a fictional fashion house — nothing here connects to a real store.
 */
export interface SocialLink {
  label: string
  /** Leave empty to hide. Empty links are never rendered as dead controls. */
  href: string
}

export const site = {
  name: 'VELORA',
  tagline: 'The Art of Considered Dressing.',
  statement: 'A study in form, texture, and timeless expression.',

  /**
   * Client-care contact used for "Contact client care" links.
   * `.example` is a reserved, non-deliverable domain — replace before publishing a real store.
   */
  contactEmail: 'clientcare@velora.example',

  /** Display currency for the illustrative demo prices. */
  currency: 'USD',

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

export const announcements = [
  'Discover the New Season Collection',
  'The Art of Considered Dressing',
  'Explore the Latest Edit',
] as const
