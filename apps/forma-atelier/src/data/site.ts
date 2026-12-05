/**
 * Site-wide configuration. Edit this file to adapt the template:
 * contact email, studio location, navigation and social links.
 */

export interface SocialLink {
  label: string
  /** Leave empty to hide the link. Empty links are never rendered as dead controls. */
  href: string
}

export const site = {
  name: 'FORMA Atelier',
  shortName: 'FORMA',
  tagline: 'Architecture Beyond Ordinary.',
  statement:
    'An architecture and interior studio shaping enduring places where light, material and landscape meet.',

  /**
   * Where the consultation form and email links send messages.
   * `.example` is a reserved, non-deliverable domain — replace it before publishing a real site.
   */
  contactEmail: 'studio@forma-atelier.example',

  /** Shown in the contact section and footer. */
  location: 'Lisbon studio · Projects worldwide',
  responseNote: 'We reply to every consultation request personally.',

  /** Social links render only when `href` is filled in. */
  socials: [
    { label: 'Instagram', href: '' },
    { label: 'Pinterest', href: '' },
    { label: 'LinkedIn', href: '' },
  ] satisfies SocialLink[],

  /** DevEngine licence notice shown in the footer of this demo preview. */
  legal: {
    owner: 'DevEngine',
    copyrightYear: 2026,
    /** Optional link to the official DevEngine purchase/licensing page. Leave empty to show plain text. */
    purchaseUrl: 'https://www.devenginehq.com/landing-page-designs',
    /** Official DevEngine contact page for licensing inquiries. Empty → plain text. */
    contactUrl: 'https://www.devenginehq.com/home#contact',
  },
} as const

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'studio', label: 'Studio' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'contact', label: 'Contact' },
] as const
