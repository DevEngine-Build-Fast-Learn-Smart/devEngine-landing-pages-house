#!/usr/bin/env bash
# Re-downloads the licensed ROOTED photographs and regenerates responsive AVIF + WebP
# renditions in public/images/. Run:   bash apps/rooted/scripts/build-images.sh
# Requires macOS `sips`, plus `cwebp` and `avifenc` (brew install webp libavif).
# Masters go to .image-cache/ (git-ignored). Credits: ../../ASSET_CREDITS.md
# All photos: Unsplash License (free photos only, no Unsplash+). They show real plants, planters
# and tools as imagery for a FICTIONAL brand — never an exact ROOTED stock item.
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
PCENTER='w=1200&h=1500&fit=crop&crop=center&q=86&fm=jpg'
PBOTTOM='w=1200&h=1500&fit=crop&crop=bottom&q=86&fm=jpg'
PORT34='w=1200&h=1600&fit=crop&crop=entropy&q=86&fm=jpg'

# key | output path | Unsplash image id | widths | query
SOURCES=(
  "hero|editorial/hero|photo-1753187991725-76940ce624c0|$WIDE|$LAND"
  "heroNook|editorial/hero-nook|photo-1753187991848-8a7e17d232a8|$ED|$PORT34"
  "spaceLiving|spaces/living|photo-1585412727339-54e4bae3bbf9|$ED|$PORT34"
  "spaceWork|spaces/work|photo-1653053151869-ecdc43ae6ac8|$ED|$PORT34"
  "spaceQuiet|spaces/quiet|photo-1741682739943-d0209422f004|$ED|$PORT34"
  "colIndoor|collections/indoor|photo-1649445006396-ba5435168009|$ED|$PORT34"
  "colSmall|collections/small|photo-1517204452548-5f07ce910c9b|$ED|$PORT34"
  "colPlanters|collections/planters|photo-1611651625032-153048f0da00|$ED|$PORT34"
  "colCare|collections/care|photo-1574741690638-84dc0244851a|$ED|$PORT34"
  "pMonstera|products/monstera|photo-1614594975525-e45190c55d0b|$PROD|$PORT45"
  "pMonstera2|products/monstera-b|photo-1623325943858-ff062140e81e|$PROD|$PORT45"
  "pSnake|products/snake-plant|photo-1599719840163-1cd5b7c1fabe|$PROD|$PORT45"
  "pSnake2|products/snake-plant-b|photo-1620741363625-e6c8416706be|$PROD|$PORT45"
  "pZz|products/zz-plant|photo-1632207691143-643e2a9a9361|$PROD|$PORT45"
  "pZz2|products/zz-plant-b|photo-1614594895304-fe7116ac3b58|$PROD|$PORT45"
  "pPothos|products/golden-pothos|photo-1600411833114-bd695886396e|$PROD|$PORT45"
  "pPothos2|products/golden-pothos-b|photo-1595524147656-eb5d0a63e9a9|$PROD|$PORT45"
  "pLily|products/peace-lily|photo-1620310252507-c65943dbd411|$PROD|$PORT45"
  "pLily2|products/peace-lily-b|photo-1687858001773-d58b6cec5bdf|$PROD|$PORT45"
  "pSpider|products/spider-plant|photo-1608161779298-f42256d2c58d|$PROD|$PORT45"
  "pSpider2|products/spider-plant-b|photo-1647631703221-e1e7ede1767b|$PROD|$PORT45"
  "pAloe|products/aloe-vera|photo-1596547609652-9cf5d8d76921|$PROD|$PORT45"
  "pJade|products/jade-plant|photo-1741438059734-78b8475aefc7|$PROD|$PORT45"
  "pJade2|products/jade-plant-b|photo-1616189597001-9046fce2594d|$PROD|$PORT45"
  "pEche|products/echeveria|photo-1597406821686-5cda3f9c5e57|$PROD|$PORT45"
  "pEche2|products/echeveria-b|photo-1613563928976-adba4cfec13d|$PROD|$PCENTER"
  "pHaw|products/haworthia|photo-1463154545680-d59320fd685d|$PROD|$PBOTTOM"
  "pTerra|products/terra|photo-1623667596999-48a96b93c3e1|$PROD|$PORT45"
  "pTerra2|products/terra-b|photo-1613498717076-c0d2d82ecf2d|$PROD|$PORT45"
  "pStone|products/stoneform|photo-1742459797518-5c8cec12e373|$PROD|$PBOTTOM"
  "pRoot|products/root-pot|photo-1603517428838-fea2e7dc0096|$PROD|$PCENTER"
  "pPour|products/pour|photo-1691290123815-cba16d4ed917|$PROD|$PORT45"
  "pKit|products/green-kit|photo-1531873252757-8c22fa9e7a98|$PROD|$PCENTER"
  "pSoil|products/soilform|photo-1614597408749-ed5e0f4f3dc7|$PROD|$PBOTTOM"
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
