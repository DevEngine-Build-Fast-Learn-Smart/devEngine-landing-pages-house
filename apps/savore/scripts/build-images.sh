#!/usr/bin/env bash
# Re-downloads the licensed SAVORÉ photographs and regenerates responsive AVIF + WebP
# renditions in public/images/. Run from anywhere:   bash apps/savore/scripts/build-images.sh
# Requires macOS `sips`, plus `cwebp` and `avifenc` (brew install webp libavif).
# Masters go to .image-cache/ (git-ignored). Credits: ../../ASSET_CREDITS.md
# All photos: Unsplash License (free photos only, no Unsplash+). They illustrate a FICTIONAL restaurant.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE"

U=https://images.unsplash.com
UQ='w=2400&q=88&fm=jpg'

HERO="960 1600 2400"
ED="640 1024 1600"
DISH="320 640 1024 1600"

# key | output path | Unsplash image id | widths
SOURCES=(
  "hero|hero/hero-desktop|photo-1692197275441-40c874f40385|$HERO"
  "heroMobile|hero/hero-mobile|photo-1621494268492-d01b98eba7e4|$ED"
  "philosophy|editorial/philosophy|photo-1775497950071-965cf9e20b2f|$ED"
  "finalCta|editorial/final|photo-1581957830047-4eaf83525306|$HERO"
  "dishGarden|dishes/garden-in-bloom|photo-1590913724519-25c1d90599ef|$DISH"
  "dishConsomme|dishes/consomme|photo-1631172938025-9239f96490c7|$DISH"
  "dishTartlet|dishes/tartlet|photo-1786918466529-e9f3a123dd43|$DISH"
  "dishSeaBream|dishes/crudo|photo-1681270527819-6b97ec33a67f|$DISH"
  "dishShellfish|dishes/shellfish|photo-1663072302693-d92701c4ef42|$DISH"
  "dishLobster|dishes/lobster|photo-1758796626175-cfbb6ed524d5|$DISH"
  "dishOctopus|dishes/octopus|photo-1793195557823-af74105e5964|$DISH"
  "dishSeabass|dishes/seabass|photo-1794867883998-1ef4fd9b7400|$DISH"
  "dishPoultry|dishes/poultry|photo-1582391123232-6130296f1fcd|$DISH"
  "dishGrain|dishes/woodland-grain|photo-1680420574628-225def8eea0a|$DISH"
  "dishBeef|dishes/aged-beef|photo-1588168333986-5078d3ae3976|$DISH"
  "dishVegetable|dishes/vegetable|photo-1543340713-0f7f0abf9e49|$DISH"
  "dishChocolate|dishes/chocolate|photo-1642220618391-72214d19711c|$DISH"
  "dishPeach|dishes/peach|photo-1759277513353-57ef2121dfec|$DISH"
  "dishCitrus|dishes/citrus|photo-1614174486496-344ef3e9d870|$DISH"
  "dishLast|dishes/last-impression|photo-1566760376154-9166bc788f56|$DISH"
  "ingHerbs|ingredients/herbs|photo-1726241966580-709b25078be1|$ED"
  "ingSpice|ingredients/spice|photo-1726241966430-df9f0ce0023c|$ED"
  "ingCitrus|ingredients/citrus|photo-1786282405203-f7cbd2529d81|$ED"
  "kitchenFlame|kitchen/flame|photo-1694440859324-3147496edd56|$ED"
  "kitchenPass|kitchen/pass|photo-1773067752070-e1d3923caf71|$ED"
  "bevWine|beverage/wine|photo-1553361371-9b22f78e8b1d|$ED"
  "bevTea|beverage/tea|photo-1620676085773-ea551988af22|$ED"
  "interiorRoom|space/dining-room|photo-1748551204300-f227d5af350f|$HERO"
  "interiorTable|space/table|photo-1643101570532-88c8ecc07c1f|$ED"
  "interiorPrivate|space/private|photo-1484156818044-c040038b0719|$ED"
  "gallery1|gallery/table-detail|photo-1765646772493-7b5341714eea|$ED"
  "gallery2|gallery/flowers|photo-1581957829401-51a7f9d76c88|$ED"
  "gallery3|gallery/plated|photo-1695555242924-3af544f151ac|$ED"
  "journal1|journal/sauce|photo-1663530761401-15eefb544889|$ED"
  "journal2|journal/pour|photo-1783701481560-d5456a47189e|$ED"
)

echo "key,path,width,height" > "$CACHE/manifest.csv"

for entry in "${SOURCES[@]}"; do
  IFS='|' read -r key path id widths <<< "$entry"
  master="$CACHE/$key.jpg"
  [[ -s "$master" ]] || curl -sfL "$U/$id?$UQ" -o "$master"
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
