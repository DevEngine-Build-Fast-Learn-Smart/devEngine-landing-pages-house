/** Generated from scripts/build-images.sh output. All photographs: Unsplash (see ASSET_CREDITS.md).
 *  Alt text describes the photograph itself — the photos are illustrative, not the fictional products. */
export type ImageAsset = { src: string; widths: number[]; width: number; height: number; alt: string; focus?: string }

export const images = {
  hero: { src: 'images/editorial/hero', widths: [960, 1600, 2400], width: 2400, height: 1500, alt: 'A glass of espresso with golden crema on a dark wooden table in low window light' },
  heroPour: { src: 'images/editorial/hero-pour', widths: [640, 1024, 1600], width: 1600, height: 2133, alt: 'Hot water poured from a kettle into a paper filter of coffee in a dark room' },
  story: { src: 'images/editorial/story', widths: [640, 1024, 1600], width: 1600, height: 2133, alt: 'A hand reaching for a cup of black coffee on a saucer on a wooden table' },
  storyLatte: { src: 'images/editorial/story-latte', widths: [640, 1024, 1600], width: 1600, height: 2000, alt: 'Two cupped hands holding a latte with a leaf pattern in the foam' },
  colBeans: { src: 'images/collections/beans', widths: [640, 1024, 1600], width: 1600, height: 2133, alt: 'A full frame of medium-dark roasted coffee beans' },
  colGround: { src: 'images/collections/ground', widths: [640, 1024, 1600], width: 1600, height: 2133, alt: 'Ground coffee and whole beans scattered with a scoop and a cup on a white surface' },
  colBrewing: { src: 'images/collections/brewing', widths: [640, 1024, 1600], width: 1600, height: 2133, alt: 'A copper-coloured pour-over dripper and gooseneck kettle on a linen-covered table' },
  brewEspresso: { src: 'images/brew/espresso', widths: [640, 1024, 1600], width: 1600, height: 2133, alt: 'Espresso streaming from a machine into a small glass' },
  brewPour: { src: 'images/brew/pour-over', widths: [640, 1024, 1600], width: 1600, height: 2133, alt: 'A gooseneck kettle pouring water onto blooming coffee in a white ceramic dripper' },
  brewPress: { src: 'images/brew/french-press', widths: [640, 1024, 1600], width: 1600, height: 2133, alt: 'Water poured into a glass French press on a scale in warm light' },
  brewCold: { src: 'images/brew/cold-brew', widths: [640, 1024, 1600], width: 1600, height: 2133, alt: 'Iced coffee with milk swirling through it in a tall double-walled glass' },
  pHouse: { src: 'images/products/house-no-01', widths: [480, 960], width: 960, height: 1200, alt: 'An open pouch filled with medium-roasted coffee beans' },
  pHouse2: { src: 'images/products/house-no-01-b', widths: [480, 960], width: 960, height: 1200, alt: 'Two espresso shots pouring from a machine into glasses' },
  pSlow: { src: 'images/products/slow-morning', widths: [480, 960], width: 960, height: 1200, alt: 'An open plain white pouch of roasted coffee beans, seen from above' },
  pSlow2: { src: 'images/products/slow-morning-b', widths: [480, 960], width: 960, height: 1200, alt: 'Glossy roasted coffee beans in a white ceramic bowl' },
  pBright: { src: 'images/products/bright-side', widths: [480, 960], width: 960, height: 1200, alt: 'Scattered light-brown roasted coffee beans on a white surface' },
  pBright2: { src: 'images/products/bright-side-b', widths: [480, 960], width: 960, height: 1200, alt: 'A glass pour-over brewer with a paper filter and brewed coffee on a white table' },
  pEvening: { src: 'images/products/long-evening', widths: [480, 960], width: 960, height: 1200, alt: 'A close view of dark, oily roasted coffee beans' },
  pEvening2: { src: 'images/products/long-evening-b', widths: [480, 960], width: 960, height: 1200, alt: 'A black cup of coffee with a thick crema seen from above on a black surface' },
  pOrigin: { src: 'images/products/origin-no-04', widths: [480, 960], width: 960, height: 1200, alt: 'Gloved hands holding open a bag of roasted coffee beans' },
  pOrigin2: { src: 'images/products/origin-no-04-b', widths: [480, 960], width: 960, height: 1200, alt: 'Roasted coffee beans turning in a cooling tray' },
  pDecaf: { src: 'images/products/easy-decaf', widths: [480, 960], width: 960, height: 1200, alt: 'Glass storage jars of roasted coffee beans on a shelf' },
  pGround: { src: 'images/products/house-ground', widths: [480, 960], width: 960, height: 1200, alt: 'A mound of finely ground coffee with whole beans behind' },
  pGround2: { src: 'images/products/house-ground-b', widths: [480, 960], width: 960, height: 1200, alt: 'Two espresso portafilters, one holding ground coffee and one holding whole beans' },
  pInstant: { src: 'images/products/quick-ritual', widths: [480, 960], width: 960, height: 1200, alt: 'Instant coffee granules in a glass jar, close up' },
  pInstant2: { src: 'images/products/quick-ritual-b', widths: [480, 960], width: 960, height: 1200, alt: 'A cup of black coffee on a saucer with a plain sachet beside it' },
  pCold: { src: 'images/products/cold-brew-club', widths: [480, 960], width: 960, height: 1200, alt: 'Milk poured into a jar of iced cold coffee on a wooden table' },
  pCold2: { src: 'images/products/cold-brew-club-b', widths: [480, 960], width: 960, height: 1200, alt: 'Milk poured over an iced coffee in a glass on a wooden coaster' },
  pPour: { src: 'images/products/pour-set', widths: [480, 960], width: 960, height: 1200, alt: 'A glass pour-over brewer with a wooden collar beside a black kettle' },
  pPour2: { src: 'images/products/pour-set-b', widths: [480, 960], width: 960, height: 1200, alt: 'Coffee poured from a glass carafe into a speckled ceramic cup' },
  pPress: { src: 'images/products/press-no-01', widths: [480, 960], width: 960, height: 1200, alt: 'A French press filled with brewed coffee on a table' },
  pPress2: { src: 'images/products/press-no-01-b', widths: [480, 960], width: 960, height: 1200, alt: 'Coffee poured from a French press into a cup' },
  pDrip: { src: 'images/products/drip-form', widths: [480, 960], width: 960, height: 1200, alt: 'A fluted ceramic dripper with a paper filter and wet coffee grounds' },
  pFilters: { src: 'images/products/filter-papers', widths: [480, 960], width: 960, height: 1200, alt: 'A fluted paper filter filled with ground coffee in a dripper' },
  pMug: { src: 'images/products/stone-mug', widths: [480, 960], width: 960, height: 1200, alt: 'A handmade stoneware mug on a wooden table' },
  pJar: { src: 'images/products/keep-jar', widths: [480, 960], width: 960, height: 1200, alt: 'A jar filled with roasted coffee beans, seen from above' },
} satisfies Record<string, ImageAsset>

export type ImageKey = keyof typeof images
