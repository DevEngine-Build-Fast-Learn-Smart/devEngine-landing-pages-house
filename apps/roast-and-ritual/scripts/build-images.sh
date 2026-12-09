#!/usr/bin/env bash
# Re-downloads the licensed ROAST & RITUAL photographs and regenerates responsive AVIF + WebP
# renditions in public/images/. Run:   bash apps/roast-and-ritual/scripts/build-images.sh
# Requires macOS `sips`, plus `cwebp` and `avifenc` (brew install webp libavif).
# Masters go to .image-cache/ (git-ignored). Credits: ../../ASSET_CREDITS.md
# All photos: Unsplash License (free photos only, no Unsplash+). They show real, unbranded coffee,
# packaging and equipment as CATEGORY imagery for a FICTIONAL brand — never an exact R&R product.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE"
U=https://images.unsplash.com

WIDE="960 1600 2400"
ED="640 1024 1600"
PROD="480 960"

LAND='w=2400&h=1500&fit=crop&crop=entropy&q=86&fm=jpg'
PORT45='w=1200&h=1500&fit=crop&crop=entropy&q=86&fm=jpg'
PORT34='w=1200&h=1600&fit=crop&crop=entropy&q=86&fm=jpg'

# key | output path | Unsplash image id | widths | query
SOURCES=(
  "hero|editorial/hero|photo-1664142638093-9a78da96c425|$WIDE|$LAND"
  "heroPour|editorial/hero-pour|photo-1587955245893-389f2215c6eb|$ED|$PORT34"
  "story|editorial/story|photo-1498709112912-9be3173d30be|$ED|$PORT34"
  "storyLatte|editorial/story-latte|photo-1544931733-7ee200c8ca3c|$ED|$PORT45"
  "colBeans|collections/beans|photo-1447933601403-0c6688de566e|$ED|$PORT34"
  "colGround|collections/ground|photo-1606791405792-1004f1718d0c|$ED|$PORT34"
  "colBrewing|collections/brewing|photo-1517466905459-0f549f00b47f|$ED|$PORT34"
  "brewEspresso|brew/espresso|photo-1524686788093-aa1f9c0f7c4f|$ED|$PORT34"
  "brewPour|brew/pour-over|photo-1620712692737-5336e9758dac|$ED|$PORT34"
  "brewPress|brew/french-press|photo-1695502986995-fa4167488af1|$ED|$PORT34"
  "brewCold|brew/cold-brew|photo-1642647391072-6a2416f048e5|$ED|$PORT34"
  "pHouse|products/house-no-01|photo-1522120378538-41fb9564bc75|$PROD|$PORT45"
  "pHouse2|products/house-no-01-b|photo-1558416165-5fb04b79b0e7|$PROD|$PORT45"
  "pSlow|products/slow-morning|photo-1562051036-e0eea191d42f|$PROD|$PORT45"
  "pSlow2|products/slow-morning-b|photo-1587734195503-904fca47e0e9|$PROD|$PORT45"
  "pBright|products/bright-side|photo-1513530176992-0cf39c4cbed4|$PROD|$PORT45"
  "pBright2|products/bright-side-b|photo-1530016143569-dc4a7c89173b|$PROD|$PORT45"
  "pEvening|products/long-evening|photo-1612487458970-564127ec86f5|$PROD|$PORT45"
  "pEvening2|products/long-evening-b|photo-1613158556069-e7d8eae76214|$PROD|$PORT45"
  "pOrigin|products/origin-no-04|photo-1595950411750-1323532fe72e|$PROD|$PORT45"
  "pOrigin2|products/origin-no-04-b|photo-1561986810-4f3ba2f46ceb|$PROD|$PORT45"
  "pDecaf|products/easy-decaf|photo-1550608751-d38ee4dd799a|$PROD|$PORT45"
  "pGround|products/house-ground|photo-1619615174792-a5edcfeafdfe|$PROD|$PORT45"
  "pGround2|products/house-ground-b|photo-1553292218-4892c2e7e1ae|$PROD|$PORT45"
  "pInstant|products/quick-ritual|photo-1648127688906-d230b7b31658|$PROD|$PORT45"
  "pInstant2|products/quick-ritual-b|photo-1581369453948-79332bf6a2cc|$PROD|$PORT45"
  "pCold|products/cold-brew-club|photo-1548109327-a412a3828374|$PROD|$PORT45"
  "pCold2|products/cold-brew-club-b|photo-1562447457-579fc34967fb|$PROD|$PORT45"
  "pPour|products/pour-set|photo-1663551385068-dd078fd85888|$PROD|$PORT45"
  "pPour2|products/pour-set-b|photo-1582768772255-7fb8066357ce|$PROD|$PORT45"
  "pPress|products/press-no-01|photo-1585206031605-0a1a0ff48640|$PROD|$PORT45"
  "pPress2|products/press-no-01-b|photo-1536232059214-d1da6aae256e|$PROD|$PORT45"
  "pDrip|products/drip-form|photo-1683028366491-73217ec91e15|$PROD|$PORT45"
  "pFilters|products/filter-papers|photo-1516510516159-156347b3cf2b|$PROD|$PORT45"
  "pMug|products/stone-mug|photo-1495100497150-fe209c585f50|$PROD|$PORT45"
  "pJar|products/keep-jar|photo-1700942773938-97fe5410bf45|$PROD|$PORT45"
)

echo "key,path,width,height" > "$CACHE/manifest.csv"
for entry in "${SOURCES[@]}"; do
  IFS='|' read -r key path id widths query <<< "$entry"
  master="$CACHE/$key.jpg"
  [[ -s "$master" ]] || curl -sfL "$U/$id?$query" -o "$master"
  sips -s format jpeg -m "/System/Library/ColorSync/Profiles/sRGB Profile.icc" "$master" --out "$master" > /dev/null
  mkdir -p "$OUT/$(dirname "$path")"
  for w in $widths; do
    tmp="$CACHE/$key-$w.jpg"
    sips --resampleWidth "$w" -s format jpeg -s formatOptions 90 "$master" --out "$tmp" > /dev/null
    cwebp -quiet -q 74 -m 6 -metadata none "$tmp" -o "$OUT/$path-$w.webp"
    avifenc -q 56 -s 5 --ignore-exif --ignore-xmp --ignore-icc "$tmp" "$OUT/$path-$w.avif" > /dev/null
  done
  largest=${widths##* }
  h=$(sips -g pixelHeight "$CACHE/$key-$largest.jpg" | awk '/pixelHeight/{print $2}')
  echo "$key,images/$path,${largest},${h}" >> "$CACHE/manifest.csv"
  echo "ok ${key} ${largest}x${h}"
done

# Social preview (1200×630) from the hero master.
sips -c 1260 2400 "$CACHE/hero.jpg" --out "$CACHE/og.jpg" > /dev/null
sips -z 630 1200 "$CACHE/og.jpg" --out public/og-image.jpg > /dev/null
