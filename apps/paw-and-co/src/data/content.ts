export type CollectionItem = {
  slug: string
  name: string
  tagline: string
  description: string
  accentBg: string
  heroPhoto: string
  petScope: 'Dog' | 'Cat' | 'Dog and Cat'
  productIds: string[]
}

export const collections: CollectionItem[] = [
  {
    slug: 'good-dog-edit',
    name: 'THE GOOD DOG EDIT',
    tagline: 'Daily pantry picks, harnesses & cozy cushions built around energetic canine routines.',
    description:
      'From morning walk kits and measured collars to bouncy park balls and soft sleeping cushions, gathered cleanly for dog homes.',
    accentBg: 'bg-soft-peach',
    heroPhoto: 'ed-dogs-banner',
    petScope: 'Dog',
    productIds: [
      'good-day-dog-food',
      'tail-bowl-wet-dog',
      'bite-size-dog-treats',
      'city-walk-leash',
      'trail-buddy-harness',
      'cloud-nest-bed',
    ],
  },
  {
    slug: 'happy-cat-edit',
    name: 'THE HAPPY CAT EDIT',
    tagline: 'Window-side baskets, crisp treats & clean corner essentials curated for feline calm.',
    description:
      'Thoughtful feather wands, architectural cat trees, low-tracking litter boxes and whisker-friendly dishes tailored to curious cats.',
    accentBg: 'bg-lavender/45',
    heroPhoto: 'ed-cats-banner',
    petScope: 'Cat',
    productIds: [
      'purr-daily-cat-food',
      'whisker-bowl-wet-cat',
      'purr-bites-cat',
      'cat-chase-wand',
      'little-lounge-cat-bed',
      'cat-corner-tree',
    ],
  },
  {
    slug: 'playful-days',
    name: 'THE PLAYFUL DAYS COLLECTION',
    tagline: 'Park fetch balls, braided cotton ropes, wand teasers & rolling puzzles.',
    description:
      'Simple, joyful movement essentials—designed for 15-minute afternoon zoomies, cooperative indoor tug and slow treat rolling.',
    accentBg: 'bg-butter/40',
    heroPhoto: 'ed-playtime',
    petScope: 'Dog and Cat',
    productIds: [
      'fetch-club-ball',
      'tug-time-rope',
      'play-loop-dog',
      'cat-chase-wand',
      'paw-puzzle-toy',
      'little-hunter-mouse',
    ],
  },
  {
    slug: 'cozy-home',
    name: 'THE COZY HOME COLLECTION',
    tagline: 'Washable nests, window baskets, waffle throws & glazed stoneware.',
    description:
      'Pet spaces that blend gracefully with living-room timber, natural linen couches and sunlit corner floorboards.',
    accentBg: 'bg-warm-sand/50',
    heroPhoto: 'ed-home-space',
    petScope: 'Dog and Cat',
    productIds: [
      'cloud-nest-bed',
      'little-lounge-cat-bed',
      'soft-den-covered',
      'paw-rest-cushion',
      'cat-corner-tree',
      'cozy-place-blanket',
    ],
  },
  {
    slug: 'daily-walk',
    name: 'THE DAILY WALK COLLECTION',
    tagline: 'Leashes, measured collars, walk bags & hydration bottles.',
    description:
      'Lightweight everyday accessories built for city sidewalks, morning park trails and smooth front-door organization.',
    accentBg: 'bg-sage-surface',
    heroPhoto: 'ed-walking',
    petScope: 'Dog and Cat',
    productIds: [
      'city-walk-leash',
      'soft-step-collar',
      'trail-buddy-harness',
      'walk-kit-set',
      'water-break-bottle',
      'clean-routine-bags',
    ],
  },
  {
    slug: 'little-care',
    name: 'THE LITTLE CARE COLLECTION',
    tagline: 'Grooming brushes, dual steel combs, paw wipes & bath wraps.',
    description:
      'Calm post-walk hygiene basics and soft pin brushes that turn everyday coat maintenance into comfortable bonding time.',
    accentBg: 'bg-soft-peach/70',
    heroPhoto: 'ed-grooming-moment',
    petScope: 'Dog and Cat',
    productIds: [
      'gentle-brush-dog',
      'soft-coat-comb',
      'clean-paws-wipes',
      'fresh-bath-shampoo',
      'easy-trim-clipper',
      'paw-care-kit',
    ],
  },
  {
    slug: 'essentials-edit',
    name: 'THE EVERYDAY ESSENTIALS EDIT',
    tagline: 'One curated cross-category sweep of daily food, play, beds & walk staples.',
    description:
      'Our balanced mixed starter shelf uniting dog food, cat kibble, snacks, ceramic feeding dishes and soft cushions.',
    accentBg: 'bg-light-surface',
    heroPhoto: 'ed-hero-pets',
    petScope: 'Dog and Cat',
    productIds: [
      'good-day-dog-food',
      'purr-daily-cat-food',
      'good-reward-mix',
      'city-walk-leash',
      'cloud-nest-bed',
      'home-base-bowl',
    ],
  },
]

export const collectionBySlug = (slug?: string) => collections.find((c) => c.slug === slug)

export type JournalPost = {
  slug: string
  category: string
  title: string
  intro: string
  readTime: string
  published: string
  photo: string
  alt: string
  body: string[]
  relatedProductIds: string[]
}

export const journalPosts: JournalPost[] = [
  {
    slug: 'comfortable-corner-cat',
    category: 'Home & Living',
    title: 'Creating a Comfortable Corner for Your Cat',
    intro: 'Sunny perches, quiet hideaways and scratch-friendly surfaces tucked gracefully beside everyday furniture.',
    readTime: '4 min read',
    published: 'Nov 2026 (Editorial Sample)',
    photo: 'ed-cat-corner',
    alt: 'Domestic cat resting beside an indoor sunlit window perch and climbing post.',
    body: [
      'Cats rarely settle evenly across a room—most pick one or two favorite sunlit strips near a balcony door, bookshelf or calm corner sofa arm.',
      'Placing a low-rim woven basket beside natural daylight while tucking a sisal column nearby naturally encourages stretching without claiming living-room walkways.',
      'Separating water dishes and food bowls a few steps away from litter trays keeps kitchen routines pleasant and mirrors how many indoor cats prefer clean spatial zones (general lifestyle note, not veterinary guidance).',
    ],
    relatedProductIds: ['cat-corner-tree', 'little-lounge-cat-bed', 'soft-den-covered', 'home-base-bowl'],
  },
  {
    slug: 'everyday-play-ideas-dogs',
    category: 'Playtime',
    title: 'Everyday Play Ideas for Dogs',
    intro: 'Short structured 10-minute bursts of fetch, gentle tug and snuffle searches that fit busy weekdays.',
    readTime: '3 min read',
    published: 'Nov 2026 (Editorial Sample)',
    photo: 'ed-playtime',
    alt: 'Dog outdoors chasing and playing cheerfully with a ball on grass.',
    body: [
      'Meaningful daily play rarely requires marathon park visits. Even a focused 10-minute hallway rolling-puzzle round or outdoor ball toss brings joyful mental engagement.',
      'Alternating physical chase toys like textured fetch balls with quiet indoor floor puzzles helps switch smoothly from energetic play back to relaxed evening lounging.',
      'Always supervise active toy play, inspect rope strands and rubber textures routinely, and retire heavily worn pieces promptly.',
    ],
    relatedProductIds: ['fetch-club-ball', 'tug-time-rope', 'paw-puzzle-toy', 'bite-size-dog-treats'],
  },
  {
    slug: 'organizing-pet-essentials',
    category: 'Entryway & Home',
    title: 'Organizing Your Pet Essentials',
    intro: 'Setting up an effortless entryway station so leashes, towels, wipes and waste pods stay right at hand.',
    readTime: '3 min read',
    published: 'Oct 2026 (Editorial Sample)',
    photo: 'ed-home-space',
    alt: 'Dog relaxing peacefully on a textured indoor living room rug.',
    body: [
      'When walk hardware, folded wiping cloths and snack pouches live inside one compact hall basket, heading out for early morning strolls becomes effortless.',
      'Keep a covered tub of unscented paw wipes near the door alongside a fast-dry towel during rainy months so damp mud never reaches living-room textiles.',
      'Labeling pantry scoops and keeping dry sacks zipped tight helps preserve natural aroma across every weekday serving.',
    ],
    relatedProductIds: ['day-trip-bag', 'clean-paws-wipes', 'paw-care-kit', 'home-base-bowl'],
  },
  {
    slug: 'choosing-walking-accessories',
    category: 'Walk Guide',
    title: 'A Simple Guide to Choosing Walking Accessories',
    intro: 'Measuring neck and ribcage circumferences accurately before matching collars, harnesses and leash lengths.',
    readTime: '5 min read',
    published: 'Oct 2026 (Editorial Sample)',
    photo: 'ed-walking',
    alt: 'Owner walking calmly with their dog on a leash in an outdoor green park.',
    body: [
      'No single breed assumption replaces a 30-second soft fabric tape measurement. Measure snugly around the middle neck for collars—making sure two flat fingers slide comfortably underneath—and around the widest part of the ribcage for chest harnesses.',
      'For compact urban sidewalks, a 150 cm soft-coated leash balances relaxed sniffing slack with steady sidewalk closeness.',
      'Consult our interactive Size Guide anytime, remembering that exact adjustability depends on each dog or cat’s unique coat density and build.',
    ],
    relatedProductIds: ['soft-step-collar', 'trail-buddy-harness', 'city-walk-leash', 'daily-tag-id'],
  },
  {
    slug: 'making-travel-comfortable-pets',
    category: 'On the Go',
    title: 'Making Travel More Comfortable for Pets',
    intro: 'Practical pre-trip packing from collapsible bowls to ventilated soft carriers and familiar couch throws.',
    readTime: '4 min read',
    published: 'Sep 2026 (Editorial Sample)',
    photo: 'ed-pet-travel',
    alt: 'Happy dog looking peacefully out of a car window during a calm daytime drive.',
    body: [
      'Whether heading across town or driving for a weekend family stay, familiar scents turn unfamiliar crates or back seats into calm spaces. Bringing their everyday waffle blanket provides immediate reassurance.',
      'Leave open carriers out in the living room a few days before travel with a soft cushion and small snack inside so stepping in feels familiar rather than rushed.',
      'Pack extra fresh water in a spill-locked bottle along with a collapsible bowl for relaxed rest stops—and always confirm specific carrier dimensions with your carrier before transit.',
    ],
    relatedProductIds: ['go-together-carrier', 'water-break-bottle', 'walk-pack-kit', 'cozy-place-blanket'],
  },
  {
    slug: 'details-pet-friendly-home',
    category: 'Home Design',
    title: 'The Little Details of a Pet-Friendly Home',
    intro: 'Thoughtful wash-friendly fabrics, weighted ceramic bowls and quiet textures that welcome furry companions.',
    readTime: '4 min read',
    published: 'Sep 2026 (Editorial Sample)',
    photo: 'ed-moments',
    alt: 'Person sharing a calm sunlit hug outdoors with their relaxed dog.',
    body: [
      'A pet-friendly apartment rarely looks like a supply aisle—small material choices like matte ceramic water bowls, waffle cotton couch throws, and zip-off canvas bed covers keep upkeep easy and visual harmony intact.',
      'Choosing tightly woven textiles helps pet fur lift quickly with a simple handheld brush rather than tangling deeply into upholstery fibers.',
      'Above all, placing cozy beds near shared family spaces honors what dogs and cats want most: being close to the room where everyone gathers.',
    ],
    relatedProductIds: ['cloud-nest-bed', 'cozy-place-blanket', 'home-base-bowl', 'gentle-brush-dog'],
  },
]

export const journalBySlug = (slug?: string) => journalPosts.find((p) => p.slug === slug)

export const communityGallery: Array<{
  id: string
  photo: string
  petName: string
  caption: string
  note: string
}> = [
  {
    id: 'cg-1',
    photo: 'ed-hero-pets',
    petName: 'Milo & Home Corner (Demo Story)',
    caption: 'Calm Sunday morning stretched beside living-room sunlight.',
    note: 'Fictional preview story — no endorsement claimed',
  },
  {
    id: 'cg-2',
    photo: 'ed-cats-banner',
    petName: 'Nori on the Window Sill (Demo Story)',
    caption: 'Watching courtyard sparrows right after afternoon play.',
    note: 'Fictional preview story — no endorsement claimed',
  },
  {
    id: 'cg-3',
    photo: 'ed-walking',
    petName: 'Biscuit’s Morning Stroll (Demo Story)',
    caption: 'Park loop before coffee in Banani sample neighborhood.',
    note: 'Fictional preview story — no endorsement claimed',
  },
  {
    id: 'cg-4',
    photo: 'ed-playtime',
    petName: 'Koko at Fetch Hour (Demo Story)',
    caption: 'Fifteen sunlit minutes on the grass with a fresh rubber ball.',
    note: 'Fictional preview story — no endorsement claimed',
  },
]

export const faq: Array<{ q: string; a: string }> = [
  {
    q: 'How do I shop for dogs and cats on PAW & CO.?',
    a: 'You can enter directly through the Dedicated Dog Shop (#/dogs) or Cat Shop (#/cats), pick any of our 9 structured categories in the top Mega Menu, or set up a local Pet Profile (#/pet-profile) to surface tailored catalog filters in one click.',
  },
  {
    q: 'How do product sizes and harness/collar measurements work?',
    a: 'Every collar, harness, bed and carrier lists physical centimeter measurements in its variant selector and product sheet. Always measure your dog or cat’s neck, widest chest ribcage or sleeping space and compare against the Size Guide (#/size-guide) rather than guessing by breed alone.',
  },
  {
    q: 'Can I save favorite products and build a local pet profile?',
    a: 'Yes—both the Wishlist (#/wishlist) and local Pet Profile (#/pet-profile) store your choices safely in your browser’s localStorage under pawco:* keys. No account sign-up or personal medical history is requested.',
  },
  {
    q: 'How does the interactive Pet Finder work?',
    a: 'Our Pet Finder (#/pet-finder) uses transparent rule-based matching against catalog fields (species, age group, size suitability, product category and sample budget range). It is a merchandising tool rather than AI or veterinary advice.',
  },
  {
    q: 'Can I switch pack sizes, collar sizes or colors in my basket?',
    a: 'Yes—both Quick View, the Product Detail Page, the Cart Drawer and the Full Cart Page let you update variants (pack weights, S/M/L sizes, colors) live with recalculated totals and Save-for-Later controls.',
  },
  {
    q: 'Are the products, stock levels, reviews and BDT prices real?',
    a: 'No. PAW & CO. is a fictional DevEngine demonstration storefront. All product names, inventory availability labels, sample ratings, BDT (৳) prices, Dhaka delivery zones and checkout confirmations are illustrative frontend simulations.',
  },
  {
    q: 'Does PAW & CO. provide veterinary, nutritional or medical advice?',
    a: 'No. Product food categories, general life-stage filters (Puppy, Kitten, Adult, Senior) and grooming items are sample merchandising descriptions only—never veterinary diagnoses, therapeutic claims or certified medical guidance.',
  },
  {
    q: 'Does checkout process real payments or create a real delivery?',
    a: 'No. Selecting bKash, Nagad, Card or Cash on Delivery in /checkout produces a local PAW-DEMO-... confirmation screen only. No card details, PINs, OTPs or live courier dispatches are executed.',
  },
]
