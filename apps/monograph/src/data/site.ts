/**
 * Site configuration. `name` is used in the mandatory DevEngine licence notice.
 * MONOGRAPH is a fictional studio — no real clients, staff, addresses or awards.
 */
export interface SocialLink {
  label: string
  /** Leave empty to hide. Empty links are never rendered as dead controls. */
  href: string
}

export const site = {
  name: 'MONOGRAPH',
  tagline: 'Ideas, Made Unmistakable.',
  statement: 'A creative practice for brands, experiences, and everything in between.',
  edition: '004',

  /**
   * Destination for project inquiries. `.example` is a reserved, non-deliverable domain —
   * replace before publishing a real studio site.
   */
  contactEmail: 'studio@monograph.example',

  socials: [
    { label: 'Instagram', href: '' },
    { label: 'Are.na', href: '' },
    { label: 'LinkedIn', href: '' },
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

export const navLinks = [
  { id: 'work', label: 'Work', index: '01' },
  { id: 'studio', label: 'Studio', index: '02' },
  { id: 'services', label: 'Services', index: '03' },
  { id: 'journal', label: 'Journal', index: '04' },
] as const
