export const navLinks: Array<{ label: string; target: string; all?: boolean }> = [
  { label: 'Shop', target: 'collection', all: true },
  { label: 'Styles', target: 'styles' },
  { label: 'Our Story', target: 'story' },
  { label: 'Frame Guide', target: 'finder' },
]

/** Fit guide. General reading notes only — measurements are examples, not a recommendation for any face. */
export const fitGuide = [
  { term: 'Lens width', body: 'The horizontal width of one lens at its widest point. It is usually the first number printed on the inside of a temple arm.' },
  { term: 'Bridge width', body: 'The gap between the two lenses, where the frame sits on the nose. It is usually the second number, often after a small square symbol.' },
  { term: 'Temple length', body: 'The length of the arm from the hinge to the tip that rests behind the ear. It is usually the last number.' },
  { term: 'Lens height', body: 'The vertical depth of a lens. It is not always printed; where we list it, it is an illustrative figure.' },
]

export const faqs = [
  { q: 'Is SOLAIRE a real shop?', a: 'No. SOLAIRE is a fictional eyewear storefront concept by DevEngine. Frames, colourways, measurements and prices are illustrative, and nothing on this page creates a real order, payment or delivery.' },
  { q: 'Do the photos show the exact frame?', a: 'No. Each photograph shows a comparable real frame in a similar silhouette. Colour previews and names describe the illustrative SOLAIRE option, which may not match the photo exactly.' },
  { q: 'What lens protection do the frames have?', a: 'This concept makes no claims about UV filtering, polarisation, impact resistance or prescription suitability. A real store would state lens certifications per product, with evidence.' },
  { q: 'Do my bag and wishlist stay saved?', a: 'Yes, in this browser only. They are stored locally on your device and never sent anywhere.' },
]
