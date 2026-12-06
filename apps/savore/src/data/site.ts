/**
 * Site configuration. `name` is used in the mandatory DevEngine licence notice.
 * Every DevEngine design must keep the licence notice (see memory.md / LicenceNotice.tsx).
 *
 * SAVORÉ is a FICTIONAL restaurant concept. There is no real venue, address, phone line,
 * booking system or chef behind it — keep every claim on the page consistent with that.
 */
export const site = {
  name: 'SAVORÉ',
  edition: '007',
  tagline: 'An Experience Beyond the Plate.',
  statement: 'A thoughtful expression of season, artistry, and the pleasure of dining.',
  announcement: {
    text: 'A different kind of dining experience awaits.',
    cta: 'Discover the SAVORÉ tasting journey.',
    target: 'journey',
  },
  /**
   * Real reservation inbox. Leave empty for the demo: the reservation preview then never
   * offers a mailto link (nothing is transmitted anywhere).
   */
  reservationEmail: '',
  concept:
    'SAVORÉ is a fictional fine-dining restaurant concept developed for demonstration purposes. All menus, dishes, pricing, venue imagery, and reservation experiences are illustrative.',
  allergenNote:
    'Menu descriptions and allergen information are illustrative. Guests with allergies or dietary requirements should confirm all ingredients and preparation details directly with the restaurant.',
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
  { id: 'philosophy', label: 'Our Philosophy' },
  { id: 'menu', label: 'The Menu' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'space', label: 'Our Space' },
  { id: 'journal', label: 'Journal' },
] as const
