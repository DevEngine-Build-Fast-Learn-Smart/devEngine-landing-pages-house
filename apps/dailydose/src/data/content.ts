import type { ImageKey } from './images.ts'

export type CollectionInfo = {
  slug: string
  name: string
  phrase: string
  description: string
  image: ImageKey
  productIds: string[]
}

export const collections: CollectionInfo[] = [
  {
    slug: 'fresh-picks',
    name: 'Fresh Picks',
    phrase: 'Bright fruit & leafy market picks.',
    description: 'Bananas, crisp apples, juicy oranges, vine tomatoes, cucumbers and leafy spinach selected for everyday freshness.',
    image: 'produceSpread',
    productIds: ['fresh-bananas', 'red-apples', 'fresh-oranges', 'fresh-tomatoes', 'leafy-spinach', 'fresh-cucumber'],
  },
  {
    slug: 'breakfast-essentials',
    name: 'Breakfast Essentials',
    phrase: 'Mornings made effortless.',
    description: 'Daily sliced breads, croissants, brown eggs, milk cartons, salted butter, ground coffee and citrus juice.',
    image: 'bakeryBreakfast',
    productIds: ['daily-loaf', 'butter-croissant', 'farm-eggs', 'pasteurized-milk', 'salted-butter', 'ground-coffee'],
  },
  {
    slug: 'pantry-favorites',
    name: 'Pantry Favorites',
    phrase: 'Never run short of kitchen basics.',
    description: 'Fragrant rice, split red lentils, chickpeas, all-purpose flour, everyday cooking oil and sugar.',
    image: 'pantryBottles',
    productIds: ['aromatic-rice', 'everyday-rice', 'red-lentils', 'chickpeas', 'all-purpose-flour', 'cooking-oil'],
  },
  {
    slug: 'family-basket',
    name: 'Family Basket',
    phrase: 'Complete household meal foundations.',
    description: 'Larger 2 kg – 5 kg pantry packs paired with weekly dairy, eggs, poultry, potatoes, onions and family fruit.',
    image: 'heroMarket',
    productIds: ['everyday-rice', 'everyday-potatoes', 'red-onions', 'whole-chicken', 'farm-eggs', 'red-apples'],
  },
  {
    slug: 'weekend-cooking',
    name: 'Weekend Cooking',
    phrase: 'Unhurried kitchen favourites.',
    description: 'Aromatic rice, beef cuts, rohu steaks, cleaned prawns, butter and warm dinner rolls for shared tables.',
    image: 'greensMarket',
    productIds: ['aromatic-rice', 'beef-cuts', 'rohu-fish', 'freshwater-prawns', 'breakfast-rolls', 'green-chili'],
  },
  {
    slug: 'snack-corner',
    name: 'Snack Corner',
    phrase: 'Between-meal bites & pours.',
    description: 'Roasted mixed nuts, crisp tea biscuits, oat bites, green tea envelopes and bottled orange juice.',
    image: 'fruitHarvest',
    productIds: ['oat-bites', 'mixed-nuts', 'classic-biscuits', 'orange-juice', 'green-tea', 'mineral-water'],
  },
  {
    slug: 'household-refill',
    name: 'Household Refill',
    phrase: 'Kitchen & home care refills.',
    description: 'Dish liquid pumps, low-suds laundry detergent, soft facial tissues, mild handwash and surface cleaners.',
    image: 'pantryBottles',
    productIds: ['dish-care', 'laundry-fresh', 'soft-tissue', 'hand-wash', 'shampoo-daily', 'clean-surfaces'],
  },
  {
    slug: 'seasonal-produce',
    name: 'Seasonal Spotlight',
    phrase: 'Little seasonal joys (concept).',
    description: 'Illustrated seasonal assortment combining ripe golden mangoes, tart green apples, leafy spinach and carrots.',
    image: 'fruitHarvest',
    productIds: ['seasonal-mango', 'green-apples', 'fresh-carrots', 'leafy-spinach', 'fresh-lemons', 'greek-style-yogurt'],
  },
]

export const collectionBySlug = (slug?: string) => collections.find((c) => c.slug === slug)

export type RecipeIngredient = {
  label: string
  qty: number
  unit: string
  productId?: string
  pantryNote?: string
}

export type Recipe = {
  slug: string
  title: string
  subtitle: string
  prepMinutes: number
  cookMinutes: number
  servings: number
  image: ImageKey
  ingredients: RecipeIngredient[]
  steps: string[]
}

export const recipes: Recipe[] = [
  {
    slug: 'simple-vegetable-stir-fry',
    title: 'Simple Vegetable Stir-Fry',
    subtitle: 'Crisp carrots, tomatoes, spinach leaves & aromatic onions tossed rapidly in a hot pan.',
    prepMinutes: 10,
    cookMinutes: 12,
    servings: 3,
    image: 'greensMarket',
    ingredients: [
      { label: 'Fresh Carrots (sliced thin)', qty: 250, unit: 'g', productId: 'fresh-carrots' },
      { label: 'Leafy Spinach (washed)', qty: 1, unit: 'bunch', productId: 'leafy-spinach' },
      { label: 'Red Onions (wedged)', qty: 150, unit: 'g', productId: 'red-onions' },
      { label: 'Cooking Oil', qty: 2, unit: 'tbsp', productId: 'cooking-oil' },
      { label: 'Green Chili (optional)', qty: 2, unit: 'pcs', productId: 'green-chili' },
      { label: 'Pinch of salt & black pepper', qty: 1, unit: 'pinch', pantryNote: 'Kitchen seasoning at home' },
    ],
    steps: [
      'Wash spinach thoroughly and slice carrots into uniform coins so they cook evenly.',
      'Warm cooking oil over medium-high heat, then stir-fry onion wedges and chili for 90 seconds.',
      'Toss in carrots for 4 minutes, add spinach last until just wilted, and finish with pantry salt.',
    ],
  },
  {
    slug: 'everyday-breakfast-bowl',
    title: 'Everyday Breakfast Bowl',
    subtitle: 'Thick strained yogurt spooned with sliced banana, crunchy oat bites and mixed nuts.',
    prepMinutes: 5,
    cookMinutes: 0,
    servings: 2,
    image: 'bakeryBreakfast',
    ingredients: [
      { label: 'Greek Style Yogurt', qty: 250, unit: 'g', productId: 'greek-style-yogurt' },
      { label: 'Fresh Bananas (sliced)', qty: 2, unit: 'pcs', productId: 'fresh-bananas' },
      { label: 'Oat Bites Granola Clusters', qty: 60, unit: 'g', productId: 'oat-bites' },
      { label: 'Mixed Nuts', qty: 30, unit: 'g', productId: 'mixed-nuts' },
    ],
    steps: [
      'Divide chilled Greek-style yogurt evenly between two wide breakfast bowls.',
      'Layer coins of ripe banana along one edge and spoon roasted oat clusters beside.',
      'Scatter roughly chopped almonds and cashews on top before serving immediately.',
    ],
  },
  {
    slug: 'fresh-fruit-bowl',
    title: 'Fresh Fruit Bowl',
    subtitle: 'Sunlit segments of orange, crisp apple cubes, mango and bright lemon squeeze.',
    prepMinutes: 8,
    cookMinutes: 0,
    servings: 3,
    image: 'fruitHarvest',
    ingredients: [
      { label: 'Seasonal Mango (cubed)', qty: 350, unit: 'g', productId: 'seasonal-mango' },
      { label: 'Red Apples (cored)', qty: 250, unit: 'g', productId: 'red-apples' },
      { label: 'Fresh Oranges (segmented)', qty: 300, unit: 'g', productId: 'fresh-oranges' },
      { label: 'Lemon juice splash', qty: 1, unit: 'pc', productId: 'fresh-lemons' },
    ],
    steps: [
      'Wash apples, peel oranges into tidy segments and cube chilled mango cheeks.',
      'Toss fruit gently inside a ceramic serving bowl with fresh lemon juice to keep apples bright.',
    ],
  },
  {
    slug: 'easy-lentil-soup',
    title: 'Easy Lentil Soup',
    subtitle: 'Quick-simmering split red lentils, vine tomatoes, onions and warm breakfast rolls.',
    prepMinutes: 10,
    cookMinutes: 20,
    servings: 4,
    image: 'pantryBottles',
    ingredients: [
      { label: 'Red Lentils (rinsed)', qty: 300, unit: 'g', productId: 'red-lentils' },
      { label: 'Fresh Tomatoes (diced)', qty: 250, unit: 'g', productId: 'fresh-tomatoes' },
      { label: 'Red Onions (finely chopped)', qty: 120, unit: 'g', productId: 'red-onions' },
      { label: 'Cooking Oil', qty: 1.5, unit: 'tbsp', productId: 'cooking-oil' },
      { label: 'Breakfast Rolls (warmed side)', qty: 4, unit: 'pcs', productId: 'breakfast-rolls' },
      { label: 'Water & mild pantry turmeric/salt', qty: 1, unit: 'pot', pantryNote: 'Kitchen water & salt at home' },
    ],
    steps: [
      'Rinse red lentils in clear cool water until no starch remains.',
      'Sweat chopped onion and tomatoes in cooking oil for 5 minutes until softened.',
      'Add lentils and 1.2 L water, simmer briskly 15–18 minutes until velvety, and serve with warm rolls.',
    ],
  },
  {
    slug: 'homemade-sandwich',
    title: 'Homemade Sandwich',
    subtitle: 'Soft buttered bread layered with mild cheese slices, crisp cucumber and tomato.',
    prepMinutes: 7,
    cookMinutes: 3,
    servings: 2,
    image: 'bakeryBreakfast',
    ingredients: [
      { label: 'Whole Grain Bread', qty: 4, unit: 'slices', productId: 'whole-grain-bread' },
      { label: 'Mild Cheese Block (sliced)', qty: 80, unit: 'g', productId: 'processed-cheese' },
      { label: 'Fresh Cucumber (ribboned)', qty: 120, unit: 'g', productId: 'fresh-cucumber' },
      { label: 'Fresh Tomatoes (sliced)', qty: 120, unit: 'g', productId: 'fresh-tomatoes' },
      { label: 'Salted Butter', qty: 20, unit: 'g', productId: 'salted-butter' },
    ],
    steps: [
      'Spread softened butter lightly over four slices of whole grain loaf.',
      'Layer shaved cheese slices, crisp cucumber rounds and ripe tomato.',
      'Serve fresh or press briefly in a warm dry skillet until golden.',
    ],
  },
  {
    slug: 'quick-chicken-rice',
    title: 'Quick Chicken & Rice',
    subtitle: 'Steamed long-grain aromatic rice topped with pan-seared chicken breast and carrots.',
    prepMinutes: 12,
    cookMinutes: 22,
    servings: 3,
    image: 'produceSpread',
    ingredients: [
      { label: 'Chicken Breast Fillets', qty: 450, unit: 'g', productId: 'chicken-breast' },
      { label: 'Aromatic Rice (steamed)', qty: 300, unit: 'g', productId: 'aromatic-rice' },
      { label: 'Fresh Carrots (diced)', qty: 150, unit: 'g', productId: 'fresh-carrots' },
      { label: 'Cooking Oil', qty: 2, unit: 'tbsp', productId: 'cooking-oil' },
    ],
    steps: [
      'Rinse and steam aromatic rice cleanly until light and separated.',
      'Slice trimmed chicken breast into even strips and sear quickly over medium heat until cooked through.',
      'Fold in softened carrot dice and serve warm over the steamed rice.',
    ],
  },
  {
    slug: 'simple-pantry-skillet',
    title: 'Spiced Chickpea & Spinach Pan',
    subtitle: 'Hearty boiled chickpeas tossed with diced tomatoes, onions and wilted spinach.',
    prepMinutes: 10,
    cookMinutes: 15,
    servings: 3,
    image: 'greensMarket',
    ingredients: [
      { label: 'Chickpeas (soaked/simmered)', qty: 250, unit: 'g', productId: 'chickpeas' },
      { label: 'Fresh Tomatoes', qty: 200, unit: 'g', productId: 'fresh-tomatoes' },
      { label: 'Leafy Spinach', qty: 1, unit: 'bunch', productId: 'leafy-spinach' },
      { label: 'Everyday Potatoes (cubed)', qty: 200, unit: 'g', productId: 'everyday-potatoes' },
    ],
    steps: [
      'Pan-fry potato cubes and sliced onions cleanly until tender edges form.',
      'Fold in pre-boiled chickpeas and tomatoes with a splash of water for 6 minutes.',
      'Wilt fresh spinach through the pan and brighten with a squeeze of lemon.',
    ],
  },
  {
    slug: 'weekend-pancakes',
    title: 'Weekend Pancakes',
    subtitle: 'Fluffy flour pancakes cooked with milk, fresh farm eggs, butter and banana topping.',
    prepMinutes: 10,
    cookMinutes: 12,
    servings: 4,
    image: 'heroMarket',
    ingredients: [
      { label: 'All-Purpose Flour', qty: 220, unit: 'g', productId: 'all-purpose-flour' },
      { label: 'Pasteurized Whole Milk', qty: 300, unit: 'ml', productId: 'pasteurized-milk' },
      { label: 'Farm Eggs', qty: 2, unit: 'pcs', productId: 'farm-eggs' },
      { label: 'White Sugar', qty: 30, unit: 'g', productId: 'white-sugar' },
      { label: 'Salted Butter (pan fry & top)', qty: 40, unit: 'g', productId: 'salted-butter' },
      { label: 'Fresh Bananas (served warm)', qty: 2, unit: 'pcs', productId: 'fresh-bananas' },
    ],
    steps: [
      'Whisk flour and sugar together cleanly, then fold in whisked eggs, milk and melted butter.',
      'Ladle onto a lightly buttered non-stick pan until small surface bubbles set cleanly.',
      'Flip gently until golden and serve topped with sliced bananas.',
    ],
  },
]

export const recipeBySlug = (slug?: string) => recipes.find((r) => r.slug === slug)

export const mealIdeas = [
  { title: 'Breakfast Made Easy', copy: 'Eggs, warm toast, whole milk & sliced fruit.', target: '/recipes/weekend-pancakes' },
  { title: 'Quick Lunch Ideas', copy: 'Sandwich loaves, crisp salads & citrus bowls.', target: '/recipes/homemade-sandwich' },
  { title: 'Family Dinner', copy: 'Aromatic rice, trimmed poultry & lentil soup.', target: '/recipes/quick-chicken-rice' },
  { title: 'Everyday Balanced Bowls', copy: 'Greek yogurt, oats & mixed roasted nuts.', target: '/recipes/everyday-breakfast-bowl' },
  { title: 'Weekend Cooking', copy: 'Rohu steaks, prawns & slow-simmer cuts.', target: '/category/meat-seafood' },
  { title: 'Snack Time', copy: 'Wheat biscuits, green tea & crunchy nuts.', target: '/collections/snack-corner' },
]

export type WeeklyBasket = {
  id: string
  name: string
  subtitle: string
  items: Array<{ productId: string; qty: number }>
}

export const weeklyBaskets: WeeklyBasket[] = [
  {
    id: 'weekly-family',
    name: 'Weekly Family Basket',
    subtitle: 'Staple rice, lentils, cooking oil, eggs, milk and fresh produce.',
    items: [
      { productId: 'everyday-rice', qty: 1 },
      { productId: 'red-lentils', qty: 1 },
      { productId: 'cooking-oil', qty: 1 },
      { productId: 'farm-eggs', qty: 1 },
      { productId: 'pasteurized-milk', qty: 2 },
      { productId: 'fresh-tomatoes', qty: 1 },
      { productId: 'everyday-potatoes', qty: 1 },
      { productId: 'red-onions', qty: 1 },
      { productId: 'fresh-bananas', qty: 1 },
    ],
  },
  {
    id: 'everyday-essentials',
    name: 'Everyday Essentials',
    subtitle: 'Bread, eggs, milk, bananas, tea and dishwash refill.',
    items: [
      { productId: 'daily-loaf', qty: 1 },
      { productId: 'farm-eggs', qty: 1 },
      { productId: 'pasteurized-milk', qty: 1 },
      { productId: 'fresh-bananas', qty: 1 },
      { productId: 'green-tea', qty: 1 },
      { productId: 'dish-care', qty: 1 },
    ],
  },
  {
    id: 'breakfast-refill',
    name: 'Breakfast Refill',
    subtitle: 'Croissants, butter, ground coffee, orange juice & eggs.',
    items: [
      { productId: 'butter-croissant', qty: 1 },
      { productId: 'salted-butter', qty: 1 },
      { productId: 'ground-coffee', qty: 1 },
      { productId: 'orange-juice', qty: 1 },
      { productId: 'farm-eggs', qty: 1 },
      { productId: 'greek-style-yogurt', qty: 1 },
    ],
  },
  {
    id: 'pantry-restock',
    name: 'Pantry Restock',
    subtitle: 'Aromatic rice, flour, sugar, oil, chickpeas and lentils.',
    items: [
      { productId: 'aromatic-rice', qty: 1 },
      { productId: 'red-lentils', qty: 1 },
      { productId: 'chickpeas', qty: 1 },
      { productId: 'all-purpose-flour', qty: 1 },
      { productId: 'cooking-oil', qty: 1 },
      { productId: 'white-sugar', qty: 1 },
    ],
  },
  {
    id: 'fresh-produce-basket',
    name: 'Fresh Produce Basket',
    subtitle: 'Apples, bananas, mangoes, spinach, carrots, tomatoes & cucumbers.',
    items: [
      { productId: 'red-apples', qty: 1 },
      { productId: 'fresh-bananas', qty: 1 },
      { productId: 'seasonal-mango', qty: 1 },
      { productId: 'fresh-tomatoes', qty: 1 },
      { productId: 'leafy-spinach', qty: 1 },
      { productId: 'fresh-carrots', qty: 1 },
      { productId: 'fresh-cucumber', qty: 1 },
    ],
  },
  {
    id: 'quick-dinner',
    name: 'Quick Dinner Essentials',
    subtitle: 'Chicken breast fillets, aromatic rice, carrots, oil & rolls.',
    items: [
      { productId: 'chicken-breast', qty: 1 },
      { productId: 'aromatic-rice', qty: 1 },
      { productId: 'fresh-carrots', qty: 1 },
      { productId: 'cooking-oil', qty: 1 },
      { productId: 'breakfast-rolls', qty: 1 },
    ],
  },
]

export const stories = [
  {
    title: 'A Better Way to Organize Your Pantry',
    category: 'Kitchen Order',
    excerpt: 'Matching clear canisters to standard 1 kg and 2 kg refills stops double-buying dry goods.',
  },
  {
    title: 'The Basics of a Weekly Grocery Basket',
    category: 'Planning',
    excerpt: 'Anchoring a weekly order around two proteins, three vegetables, bread and one dairy tub keeps prep calm.',
  },
  {
    title: 'Everyday Ingredients Worth Keeping',
    category: 'Cooking',
    excerpt: 'Red lentils, onions, eggs, tomatoes and oil can pivot effortlessly into a 20-minute dinner.',
  },
  {
    title: 'Simple Ideas for Seasonal Produce',
    category: 'Market',
    excerpt: 'Balancing sweeter fruits with bright citrus zest across both morning bowls and savoury salads.',
  },
]

export const faq: Array<{ q: string; a: string }> = [
  {
    q: 'How do I select my delivery area?',
    a: 'Click the “Shopping for:” selector in the navigation header to pick from six Dhaka sample areas (Dhanmondi, Banani, Gulshan, Mohammadpur, Mirpur, Uttara) or test the unsupported area state. These zones are conceptual demos—no real courier routes operate here.',
  },
  {
    q: 'Are the product prices real?',
    a: 'No. Every product name, BDT (৳) price, normalized unit rate, weight variant and rating is illustrative demonstration data only.',
  },
  {
    q: 'How do pack sizes work?',
    a: 'Select any pack weight, volume, or count option (such as 500 g, 1 kg, 2 kg, 1 L or 12 pcs) on a product card, quick view, or product page to see both the pack price and normalized unit rate update automatically.',
  },
  {
    q: 'Can I change product quantities directly on product cards?',
    a: 'Yes. Once you click “Add” on any product card, it converts cleanly into an inline − / + stepper synced live with your shopping bag.',
  },
  {
    q: 'How do substitutions work?',
    a: 'You can set a single global substitution preference (Best match, Ask me first, or Do not replace) inside the bag or checkout, and override specific items or preview alternate catalog products.',
  },
  {
    q: 'Can I save items or create shopping lists?',
    a: 'Yes. Use the heart button for Wishlist, “Save for later” inside your bag, or open the interactive Shopping List (/shopping-list) with starter templates preserved in browser storage.',
  },
  {
    q: 'Can I reorder previous products?',
    a: 'The Repeat Your Favorites section and Cart let you inspect recently added items, recently viewed products and a sample previous basket locally without an account backend.',
  },
  {
    q: 'Are delivery slots and payment options real?',
    a: 'No. Delivery windows and payment choices (bKash, Nagad, Card, Cash on Delivery) are non-transactional UI previews collecting zero card numbers, PINs, OTPs or live orders.',
  },
  {
    q: 'Is DAILYDOSE a live supermarket?',
    a: 'No. DAILYDOSE is a fictional storefront concept built by DevEngine.',
  },
]
