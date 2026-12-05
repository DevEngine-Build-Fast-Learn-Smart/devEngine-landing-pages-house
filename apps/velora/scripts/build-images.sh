#!/usr/bin/env bash
# Re-downloads the licensed VELORA photographs and regenerates responsive AVIF + WebP
# renditions in public/images/. Run from apps/velora:   bash scripts/build-images.sh
# Requires macOS `sips`, plus `cwebp` and `avifenc` (brew install webp libavif).
# Masters go to .image-cache/ (git-ignored). Credits: ../../ASSET_CREDITS.md
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE"

U=https://images.unsplash.com
P=https://images.pexels.com/photos
UQ='w=2400&q=88&fm=jpg'
PQ='auto=compress&cs=tinysrgb&w=2400'

HERO="960 1600 2400"
ED="640 1024 1600"
PROD="480 800 1200"

# key | output path | source URL | widths
SOURCES=(
  "heroL|hero/colonnade|$P/6532106/pexels-photo-6532106.jpeg?$PQ|$HERO"
  "heroP|hero/black-coat|$U/photo-1683642765591-2370edc15193?$UQ|$ED"
  "intro|editorial/brown-coat|$P/11985460/pexels-photo-11985460.jpeg?$PQ|$ED"
  "campaign1|editorial/walkway|$U/photo-1663343682859-9ff71ee439e3?$UQ|$ED"
  "campaign2|editorial/stairs|$U/photo-1771512682379-57b3a7df2fbb?$UQ|$ED"
  "tileRtw|editorial/camel-over-black|$U/photo-1608635680046-aebf91c1a9c8?$UQ|$ED"
  "look1a|lookbook/grey-coat|$U/photo-1613915617430-8ab0fd7c6baf?$UQ|$ED"
  "look1b|lookbook/black-trench|$U/photo-1779153249388-5b80de105ec7?$UQ|$ED"
  "look2a|lookbook/beige-trench|$U/photo-1633821879282-0c4e91f96232?$UQ|$ED"
  "look2b|lookbook/white-tailoring|$U/photo-1659522761084-79196b64abe4?$UQ|$ED"
  "look3a|lookbook/silhouette|$U/photo-1603189343302-e603f7add05a?$UQ|$ED"
  "look3b|lookbook/escalator|$U/photo-1771512650131-2baf7a8ccb25?$UQ|$ED"
  "craftWool|details/wool|$P/1487692/pexels-photo-1487692.jpeg?$PQ|$ED"
  "craftLeather|details/leather|$U/photo-1637759292654-a12cb2be085e?$UQ|$ED"
  "craftStitch|details/pinning|$P/7778041/pexels-photo-7778041.jpeg?$PQ|$ED"
  "journal1|journal/silhouette|$U/photo-1588713611500-8bf627fd3fb9?$UQ|$ED"
  "journal2|journal/leather-macro|$P/7598667/pexels-photo-7598667.jpeg?$PQ|$ED"
  "journal3|journal/rail|$U/photo-1558769132-cb1aea458c5e?$UQ|$ED"
  "journal4|journal/wardrobe|$U/photo-1501127122-f385ca6ddd9d?$UQ|$ED"
  "coatA|products/coat-a|$P/36180266/pexels-photo-36180266.jpeg?$PQ|$PROD"
  "coatB|products/coat-b|$U/photo-1668952135120-7d997b1b3778?$UQ|$PROD"
  "blazerA|products/blazer-a|$P/32427323/pexels-photo-32427323.jpeg?$PQ|$PROD"
  "blazerB|products/blazer-b|$P/9218536/pexels-photo-9218536.jpeg?$PQ|$PROD"
  "knitA|products/knit-a|$P/6630834/pexels-photo-6630834.jpeg?$PQ|$PROD"
  "knitB|products/knit-b|$P/14641595/pexels-photo-14641595.jpeg?$PQ|$PROD"
  "trousersA|products/trousers-a|$P/21852716/pexels-photo-21852716.jpeg?$PQ|$PROD"
  "trousersB|products/trousers-b|$U/photo-1789110853687-71692f0e86be?$UQ|$PROD"
  "shirtA|products/shirt-a|$U/photo-1612889002991-fbfaf775d231?$UQ|$PROD"
  "shirtB|products/shirt-b|$P/6065316/pexels-photo-6065316.jpeg?$PQ|$PROD"
  "toteA|products/tote-a|$P/36364966/pexels-photo-36364966.jpeg?$PQ|$PROD"
  "toteB|products/tote-b|$P/36365228/pexels-photo-36365228.jpeg?$PQ|$PROD"
  "dressA|products/dress-a|$P/20364786/pexels-photo-20364786.jpeg?$PQ|$PROD"
  "dressB|products/dress-b|$P/12466603/pexels-photo-12466603.jpeg?$PQ|$PROD"
  "bootsA|products/boots-a|$P/27256457/pexels-photo-27256457.jpeg?$PQ|$PROD"
  "bootsB|products/boots-b|$P/26856054/pexels-photo-26856054.jpeg?$PQ|$PROD"
  "beltA|products/belt-a|$P/31432650/pexels-photo-31432650.png?$PQ|$PROD"
  "beltB|products/belt-b|$P/31959215/pexels-photo-31959215.jpeg?$PQ|$PROD"
  "cashmereA|products/cashmere-a|$P/7794332/pexels-photo-7794332.jpeg?$PQ|$PROD"
  "cashmereB|products/cashmere-b|$P/11596086/pexels-photo-11596086.jpeg?$PQ|$PROD"
  "gownA|products/gown-a|$U/photo-1743079701830-c4a45ddc11a1?$UQ|$PROD"
  "gownB|products/gown-b|$U/photo-1771620955230-6a730e187158?$UQ|$PROD"
  "travelA|products/travel-a|$U/photo-1722263433558-39e32afec072?$UQ|$PROD"
  "travelB|products/travel-b|$U/photo-1636098152681-ea367dcb7ca7?$UQ|$PROD"
)

echo "key,path,width,height" > "$CACHE/manifest.csv"

for entry in "${SOURCES[@]}"; do
  IFS='|' read -r key path url widths <<< "$entry"
  master="$CACHE/$key.jpg"
  [[ -s "$master" ]] || curl -sfL "$url" -o "$master"
  # Normalise PNG/other sources to JPEG for the encoders.
  sips -s format jpeg "$master" --out "$master" > /dev/null
  mkdir -p "$OUT/$(dirname "$path")"
  for w in $widths; do
    tmp="$CACHE/$key-$w.jpg"
    sips --resampleWidth "$w" -s format jpeg -s formatOptions 90 "$master" --out "$tmp" > /dev/null
    cwebp -quiet -q 72 -m 6 -metadata none "$tmp" -o "$OUT/$path-$w.webp"
    avifenc -q 55 -s 4 --ignore-exif --ignore-xmp "$tmp" "$OUT/$path-$w.avif" > /dev/null
  done
  largest=${widths##* }
  h=$(sips -g pixelHeight "$CACHE/$key-$largest.jpg" | awk '/pixelHeight/{print $2}')
  echo "$key,images/$path,${largest},${h}" >> "$CACHE/manifest.csv"
  echo "ok ${key} ${largest}x${h}"
done
