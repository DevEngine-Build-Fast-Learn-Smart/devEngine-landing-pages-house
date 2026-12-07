export type Category = 'Mobile' | 'Computing' | 'Audio' | 'Wearables' | 'Gaming' | 'Smart Home'

export type Product = {
  id: string
  slug: string
  name: string
  category: Category
  subcategory: string
  family: string
  short: string
  price: number
  previousPrice?: number
  rating: number
  reviews: number
  badge?: 'New' | 'Bestseller' | 'Editor’s pick'
  colors: string[]
  availability: 'Ready to explore' | 'Limited demo stock' | 'Pre-order concept'
  featured?: boolean
  newest?: boolean
  connectivity: string
  highlights: string[]
  specs: Record<string, string>
}

const make = (name: string, category: Category, subcategory: string, family: string, short: string, price: number, options: Partial<Omit<Product, 'id' | 'slug' | 'name' | 'category' | 'subcategory' | 'family' | 'short' | 'price'>> = {}): Product => ({
  id: name.toLowerCase().replaceAll(' ', '-'), slug: name.toLowerCase().replaceAll(' ', '-'), name: `VOLTÉ ${name}`, category, subcategory, family, short, price,
  rating: 4.6, reviews: 24, colors: ['Obsidian', 'Silver'], availability: 'Ready to explore', connectivity: 'Bluetooth · USB-C', highlights: ['Thoughtful performance', 'Premium materials', 'Illustrative specification'], specs: { Connection: 'Bluetooth · USB-C', Warranty: 'Demo information only' }, ...options,
})

export const products: Product[] = [
  make('ARC ONE', 'Mobile', 'Smartphone', 'ARC', 'A quiet powerhouse with a luminous display.', 124900, { previousPrice: 139900, rating: 4.8, reviews: 124, badge: 'Bestseller', colors: ['Obsidian', 'Silver', 'Blue'], featured: true, connectivity: '5G · Wi‑Fi 7', highlights: ['6.7″ adaptive OLED', '48 MP triple camera', 'All-day battery'], specs: { Display: '6.7″ adaptive OLED', Chip: 'VOLTÉ A9', Storage: '256 GB', Battery: '5,100 mAh', Connectivity: '5G · Wi‑Fi 7', Weight: '198 g' } }),
  make('ARC MINI', 'Mobile', 'Smartphone', 'ARC', 'A compact phone shaped for everyday clarity.', 84900, { rating: 4.7, reviews: 79, badge: 'New', colors: ['Silver', 'Lime', 'Obsidian'], newest: true, connectivity: '5G · Wi‑Fi 7', highlights: ['6.1″ OLED', '50 MP dual camera', 'Magnetic charging'], specs: { Display: '6.1″ OLED', Chip: 'VOLTÉ A8', Storage: '128 GB', Battery: '4,400 mAh', Connectivity: '5G · Wi‑Fi 7', Weight: '168 g' } }),
  make('WIRELESS DOCK', 'Mobile', 'Charging', 'ARC', 'A weighted, sculptural stand for the devices you reach for.', 7900, { rating: 4.6, reviews: 42, connectivity: 'Qi2', highlights: ['15 W magnetic charge', 'Tilt-adjustable', 'Braided cable'], specs: { Output: '15 W', Compatibility: 'Qi2 devices', Cable: '1.5 m USB-C', Material: 'Recycled aluminum' } }),
  make('NOMAD 20K', 'Mobile', 'Power bank', 'NOMAD', 'Pocketable reserve power with a precise percentage display.', 5900, { rating: 4.5, reviews: 31, connectivity: 'USB‑C PD', highlights: ['20,000 mAh', '65 W output', 'Two USB‑C ports'], specs: { Capacity: '20,000 mAh', Output: '65 W max', Ports: '2 × USB-C', Weight: '342 g' } }),
  make('FOLIO PRO', 'Computing', 'Laptop', 'FOLIO', 'A 14-inch creative workstation with an impossibly calm profile.', 189900, { previousPrice: 204900, rating: 4.9, reviews: 88, badge: 'Editor’s pick', featured: true, connectivity: 'Wi‑Fi 7 · Bluetooth 5.4', highlights: ['14.2″ 3K display', '32 GB unified memory', '18-hour battery'], specs: { Display: '14.2″ 3K mini-LED', Processor: 'VOLTÉ M3 Pro', Memory: '32 GB', Storage: '1 TB SSD', Battery: 'Up to 18 hours', Weight: '1.24 kg' } }),
  make('FOLIO SLIM', 'Computing', 'Laptop', 'FOLIO', 'The essential notebook, refined down to its quietest form.', 112900, { rating: 4.7, reviews: 65, badge: 'New', colors: ['Silver', 'Blue'], newest: true, connectivity: 'Wi‑Fi 7 · Bluetooth 5.4', highlights: ['13.6″ 2.5K display', '16 GB memory', 'Fanless design'], specs: { Display: '13.6″ 2.5K OLED', Processor: 'VOLTÉ M3', Memory: '16 GB', Storage: '512 GB SSD', Battery: 'Up to 16 hours', Weight: '1.08 kg' } }),
  make('FRAME 27', 'Computing', 'Monitor', 'FRAME', 'A color-true 4K canvas with an edge-to-edge glass surface.', 54900, { rating: 4.7, reviews: 37, availability: 'Limited demo stock', connectivity: 'USB‑C · HDMI 2.1', highlights: ['27″ 4K IPS', '99% DCI-P3', '90 W USB-C'], specs: { Display: '27″ 4K IPS', Refresh: '120 Hz', Color: '99% DCI-P3', Inputs: 'USB-C · HDMI 2.1' } }),
  make('KEYBOARD STUDIO', 'Computing', 'Keyboard', 'STUDIO', 'A low-profile mechanical board tuned for deep work.', 12900, { rating: 4.6, reviews: 28, highlights: ['Quiet tactile switches', 'Multi-device pairing', 'PBT keycaps'], specs: { Layout: '75%', Switches: 'Tactile', Battery: 'Up to 80 hours', Connection: 'Bluetooth · USB-C' } }),
  make('SONIC MAX', 'Audio', 'Headphones', 'SONIC', 'Over-ear listening with room-filling depth and a composed fit.', 29900, { previousPrice: 33900, rating: 4.8, reviews: 102, badge: 'Bestseller', colors: ['Midnight', 'Cloud', 'Cobalt'], featured: true, connectivity: 'Bluetooth 5.4', highlights: ['Adaptive noise control', '40-hour battery', 'Spatial audio'], specs: { Driver: '40 mm planar', Battery: 'Up to 40 hours', Modes: 'ANC · transparency', Connection: 'Bluetooth 5.4', Weight: '278 g' } }),
  make('SONIC AIR', 'Audio', 'Earbuds', 'SONIC', 'Small, clear and tuned for the rhythm of the city.', 15900, { rating: 4.6, reviews: 94, badge: 'New', colors: ['Cloud', 'Obsidian', 'Blue'], newest: true, connectivity: 'Bluetooth 5.4', highlights: ['Adaptive ANC', '30-hour case', 'IPX4'], specs: { Driver: '11 mm dynamic', Battery: '8 h + 22 h case', Modes: 'ANC · transparency', Protection: 'IPX4' } }),
  make('HALO SPEAKER', 'Audio', 'Speaker', 'HALO', 'A room-filling speaker designed as a single, quiet object.', 22900, { rating: 4.7, reviews: 46, badge: 'Editor’s pick', colors: ['Graphite', 'Lime'], featured: true, connectivity: 'Wi‑Fi · Bluetooth', highlights: ['360° sound', '24-hour battery', 'Room calibration'], specs: { Drivers: '4-driver array', Battery: 'Up to 24 hours', Connection: 'Wi-Fi · Bluetooth', Protection: 'IP67' } }),
  make('DESK WAVE', 'Audio', 'Desktop audio', 'HALO', 'Near-field sound in a compact desk-ready pair.', 18900, { rating: 4.5, reviews: 18, availability: 'Pre-order concept', highlights: ['Stereo pair', 'USB-C audio', 'Aluminum body'], specs: { Output: '2 × 20 W', Connection: 'USB-C · Bluetooth', Inputs: '3.5 mm', Weight: '1.6 kg pair' } }),
  make('ORBIT PRO', 'Wearables', 'Smartwatch', 'ORBIT', 'A focused health and movement companion with a sapphire face.', 34900, { previousPrice: 37900, rating: 4.8, reviews: 73, badge: 'Bestseller', colors: ['Obsidian', 'Silver', 'Lime'], featured: true, connectivity: 'Bluetooth · GPS', highlights: ['Sapphire crystal', 'Precision GPS', '5-day battery'], specs: { Display: '1.5″ LTPO OLED', Battery: 'Up to 5 days', Sensors: 'Heart · sleep · motion', Connection: 'Bluetooth · GPS', Protection: '5 ATM' } }),
  make('ORBIT LITE', 'Wearables', 'Fitness tracker', 'ORBIT', 'The essential daily tracker with an easy, weightless fit.', 12900, { rating: 4.5, reviews: 57, badge: 'New', colors: ['Blue', 'Lime', 'Cloud'], newest: true, connectivity: 'Bluetooth 5.3', highlights: ['7-day battery', 'Sleep insights', 'Swim ready'], specs: { Display: '1.2″ OLED', Battery: 'Up to 7 days', Sensors: 'Heart · sleep · motion', Protection: '5 ATM' } }),
  make('TAG LOOP', 'Wearables', 'Smart accessory', 'ORBIT', 'A discreet tracker for the pieces you never want to lose.', 3900, { rating: 4.4, reviews: 24, colors: ['Cloud', 'Blue'], connectivity: 'Bluetooth LE', highlights: ['Precision finding', 'Replaceable battery', 'Keyring included'], specs: { Network: 'Bluetooth LE', Battery: 'CR2032 · 1 year', Range: 'Up to 120 m', Weight: '11 g' } }),
  make('CHARGE RING', 'Wearables', 'Smart accessory', 'ORBIT', 'A magnetic charging ring that travels light.', 3200, { rating: 4.3, reviews: 11, highlights: ['Fast magnetic charge', 'Travel pouch', '1 m cable'], specs: { Output: '10 W', Connection: 'USB-C', Cable: '1 m', Weight: '48 g' } }),
  make('VECTOR MOUSE', 'Gaming', 'Gaming mouse', 'VECTOR', 'A precise, featherweight pointer with exacting response.', 8900, { rating: 4.7, reviews: 51, badge: 'Editor’s pick', featured: true, connectivity: '2.4 GHz · Bluetooth', highlights: ['26K optical sensor', '57 g body', '90-hour battery'], specs: { Sensor: '26K optical', Weight: '57 g', Battery: 'Up to 90 hours', Connection: '2.4 GHz · Bluetooth' } }),
  make('PULSE KEYBOARD', 'Gaming', 'Gaming keyboard', 'PULSE', 'A compact magnetic-switch board built for fast, deliberate play.', 16900, { rating: 4.8, reviews: 62, badge: 'Bestseller', highlights: ['Magnetic switches', 'Rapid trigger', 'Damped chassis'], specs: { Layout: '65%', Switches: 'Magnetic', Polling: '8,000 Hz', Connection: 'USB-C' } }),
  make('FORGE CONTROL', 'Gaming', 'Controller', 'FORGE', 'A balanced wireless controller with hall-effect precision.', 9900, { rating: 4.6, reviews: 38, availability: 'Limited demo stock', colors: ['Graphite', 'Blue'], highlights: ['Hall-effect sticks', '12-hour battery', 'Remappable paddles'], specs: { Sticks: 'Hall-effect', Battery: 'Up to 12 hours', Connection: 'Bluetooth · USB-C', Weight: '228 g' } }),
  make('FOCUS MIC', 'Gaming', 'Gaming accessory', 'FOCUS', 'Studio-ready clarity for conversations and captures.', 10900, { rating: 4.5, reviews: 22, badge: 'New', newest: true, highlights: ['Cardioid capsule', 'Tap mute', 'Desk arm included'], specs: { Capsule: 'Cardioid', Sample: '24-bit / 96 kHz', Connection: 'USB-C', Weight: '420 g' } }),
  make('LUMEN PANEL', 'Smart Home', 'Smart lights', 'LUMEN', 'Layered light, softened for the rhythm of your room.', 11900, { rating: 4.6, reviews: 36, badge: 'New', featured: true, newest: true, connectivity: 'Matter · Wi‑Fi', highlights: ['Full-spectrum color', 'Matter ready', 'Scenes in seconds'], specs: { Brightness: '1,100 lumens', Color: '16 million colors', Connection: 'Matter · Wi-Fi', Power: '12 W' } }),
  make('DOME MINI', 'Smart Home', 'Smart speaker', 'DOME', 'A compact voice-free speaker for simple whole-room sound.', 7900, { rating: 4.4, reviews: 19, colors: ['Graphite', 'Cloud'], connectivity: 'Wi‑Fi · Bluetooth', highlights: ['Room pairing', 'Touch controls', 'Privacy switch'], specs: { Drivers: 'Full-range', Connection: 'Wi-Fi · Bluetooth', Controls: 'Touch', Privacy: 'Hardware switch' } }),
  make('SENTRY CAM', 'Smart Home', 'Smart camera', 'SENTRY', 'A calm, private view of the spaces you care about.', 14900, { rating: 4.5, reviews: 27, badge: 'Editor’s pick', connectivity: 'Wi‑Fi', highlights: ['2K video', 'Local storage', 'Privacy shutter'], specs: { Video: '2K HDR', Storage: 'Local microSD', Connection: 'Wi-Fi', Privacy: 'Mechanical shutter' } }),
  make('GRID HUB', 'Smart Home', 'Smart-home accessory', 'GRID', 'A quiet control point for a more connected home.', 6900, { rating: 4.3, reviews: 14, availability: 'Pre-order concept', colors: ['Cloud'], connectivity: 'Matter · Thread', highlights: ['Matter controller', 'Thread border router', 'No cloud required'], specs: { Standards: 'Matter · Thread', Connection: 'Wi-Fi 6', Power: 'USB-C', Dimensions: '86 × 86 mm' } }),
]

export type CategoryInfo = { name: Category; slug: string; phrase: string; lead: string }

export const categories: CategoryInfo[] = [
  { name: 'Mobile', slug: 'mobile', phrase: 'Everyday clarity, in hand.', lead: 'Phones, power and charging' },
  { name: 'Computing', slug: 'computing', phrase: 'Tools for considered work.', lead: 'Laptops, displays and keyboards' },
  { name: 'Audio', slug: 'audio', phrase: 'Hear more of what matters.', lead: 'Headphones, earbuds and speakers' },
  { name: 'Wearables', slug: 'wearables', phrase: 'A closer read on your day.', lead: 'Watches, trackers and rings' },
  { name: 'Gaming', slug: 'gaming', phrase: 'Precision at play.', lead: 'Controllers, keyboards and mics' },
  { name: 'Smart Home', slug: 'smart-home', phrase: 'Home, thoughtfully connected.', lead: 'Light, sound and security' },
]

export const categoryBySlug = (slug?: string) => categories.find((c) => c.slug === slug)
export const categorySlug = (name: Category) => categories.find((c) => c.name === name)?.slug ?? 'mobile'
export const productById = (id: string) => products.find((p) => p.id === id)
export const productBySlug = (slug?: string) => products.find((p) => p.slug === slug)

/** Swatch colours for the illustrative finishes used across the catalogue. */
export const finishes: Record<string, string> = {
  Obsidian: '#1b1f28',
  Graphite: '#4a505c',
  Midnight: '#1d2a4d',
  Silver: '#c9ced6',
  Cloud: '#eef0f3',
  Blue: '#3a66e8',
  Cobalt: '#2457f5',
  Lime: '#c8ff39',
}

export const money = (value: number) => new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 }).format(value)
