/**
 * Site configuration. `name` is used in the mandatory DevEngine licence notice.
 * Every DevEngine design must keep the licence notice (see memory.md §12 / LicenceNotice.tsx).
 */
export const site = {
  name: 'VOLTÉ',
  tagline: 'Technology, beautifully connected.',
  disclosure:
    'VOLTÉ is a fictional consumer-electronics store concept created for demonstration purposes. All products, prices, ratings, reviews, availability, delivery options and promotions are illustrative. No purchase, payment, order or shipment can be made.',
  legal: {
    owner: 'DevEngine',
    copyrightYear: 2026,
    /** Official DevEngine purchase/licensing page (supplied by the owner). Empty → plain text, never a dead link. */
    purchaseUrl: 'https://www.devenginehq.com/landing-page-designs',
    /** Official DevEngine contact page for licensing inquiries. Empty → plain text. */
    contactUrl: 'https://www.devenginehq.com/home#contact',
  },
} as const
