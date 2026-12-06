/**
 * Site configuration. `name` is used in the mandatory DevEngine licence notice.
 * Every DevEngine design must keep the licence notice (see memory.md / LicenceNotice.tsx).
 *
 * VESTORA is a FICTIONAL real-estate brand. No contact details are invented: `contact.email`
 * stays empty (so no mailto: link is rendered) until the owner supplies a real address.
 */
export const site = {
  name: 'VESTORA',
  tagline: 'Spaces That Shape Tomorrow.',
  statement: 'Exceptional properties. Thoughtfully considered living.',
  description:
    'A fictional property and development concept — curated residences, considered architecture and new developments, presented with care.',
  announcements: ['Discover a more considered way to find your next residence.', 'Exceptional spaces. Thoughtfully selected.'],
  contact: {
    /** Leave empty unless a real address is supplied. Empty → no mailto link anywhere. */
    email: '',
  },
  /** Social profiles — rendered only when a URL is supplied. */
  socials: [] as readonly { label: string; url: string }[],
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
  { id: 'residences', label: 'Residences' },
  { id: 'developments', label: 'Developments' },
  { id: 'locations', label: 'Locations' },
  { id: 'approach', label: 'Our Approach' },
  { id: 'journal', label: 'Journal' },
] as const

export const DEMO_MESSAGE =
  'Your inquiry preview is ready. This is a demonstration experience; no actual property inquiry or viewing appointment has been submitted.'
