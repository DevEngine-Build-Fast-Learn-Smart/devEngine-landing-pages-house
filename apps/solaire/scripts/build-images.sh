#!/usr/bin/env bash
# Re-downloads the licensed SOLAIRE photographs and regenerates responsive AVIF + WebP
# renditions in public/images/. Run:   bash apps/solaire/scripts/build-images.sh
# Requires macOS `sips`, plus `cwebp` and `avifenc` (brew install webp libavif).
# Masters go to .image-cache/ (git-ignored). Credits: ../../ASSET_CREDITS.md
# All photos: Unsplash License (free photos only, no Unsplash+), each licence page checked.
# They show real sunglasses as imagery for a FICTIONAL brand — never an exact SOLAIRE frame.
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
LANDC='w=2400&h=1500&fit=crop&crop=center&q=86&fm=jpg'
T='w=1200&h=1600&fit=crop&q=86&fm=jpg&crop='
S='w=1200&h=1200&fit=crop&q=86&fm=jpg&crop='

# key | output path | Unsplash image id | widths | query
SOURCES=(
  "hero|editorial/hero|photo-1469752427292-1d87868f0cdf|$WIDE|$LANDC"
  "editorial|editorial/point-of-view|photo-1754473618488-27a2cefd90b4|$WIDE|$LAND"
  "finder|editorial/finder|photo-1664719771050-c731aa883272|$ED|${T}center"
  "sAviator|styles/aviator|photo-1608237482158-fc5b6df5f685|$ED|${T}center"
  "sRectangle|styles/rectangle|photo-1741736000642-781f7a0a75c1|$ED|${T}center"
  "sRound|styles/round|photo-1563122833-352e87c29410|$ED|${T}right"
  "sCatEye|styles/cat-eye|photo-1669505834193-bffd59b994a0|$ED|${T}top"
  "sOversized|styles/oversized|photo-1559930284-49819cc0cc7e|$ED|${T}center"
  "sMinimal|styles/minimal|photo-1723189042379-3599cd2e9732|$ED|${T}center"
  "p01|products/sol-01|photo-1589642380614-4a8c2147b857|$PROD|${S}center"
  "p02|products/sol-02|photo-1654257650833-b7398115275a|$PROD|${S}center"
  "p03|products/sol-03|photo-1716995164712-a5a4e72a8d67|$PROD|${S}center"
  "p04|products/sol-04|photo-1559391938-4ae87a965bc8|$PROD|${S}center"
  "p05|products/sol-05|photo-1751799671223-3f561e0f5286|$PROD|${S}top"
  "p06|products/sol-06|photo-1619352519230-877b32f3a5f4|$PROD|${S}entropy"
  "p07|products/sol-07|photo-1546053011-769e99a0aa9a|$PROD|${S}center"
  "p08|products/sol-08|photo-1764333327297-0ebfd9fda541|$PROD|${S}bottom"
  "p09|products/sol-09|photo-1577803645773-f96470509666|$PROD|${S}center"
  "p10|products/sol-10|photo-1555777710-1b3551d16971|$PROD|${S}top"
  "p11|products/sol-11|photo-1523884156331-22cc4f5df98d|$PROD|${S}center"
  "p12|products/sol-12|photo-1508296695146-257a814070b4|$PROD|${S}bottom"
  "p13|products/sol-13|photo-1695157712101-7336d70c373e|$PROD|${S}bottom"
  "p14|products/sol-14|photo-1681147767903-9011e9bf9e83|$PROD|${S}center"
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
