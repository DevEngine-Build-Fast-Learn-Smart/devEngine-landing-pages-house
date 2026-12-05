#!/usr/bin/env bash
# Re-downloads the licensed AEROLUX photographs and regenerates responsive AVIF + WebP
# renditions in public/images/. Run from apps/aerolux:   bash scripts/build-images.sh
# Requires macOS `sips`, plus `cwebp` and `avifenc` (brew install webp libavif).
# Masters go to .image-cache/ (git-ignored). Credits: ../../ASSET_CREDITS.md
# All photos: Unsplash License. They illustrate FICTIONAL conceptual properties.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE"

U=https://images.unsplash.com
UQ='w=2400&q=88&fm=jpg'

HERO="960 1600 2400"
ED="640 1024 1600"

# key | output path | Unsplash image id | widths
SOURCES=(
  "hero|hero/hero-desktop|photo-1637576308588-6647bf80944d|$HERO"
  "heroMobile|hero/hero-mobile|photo-1586495985096-787fb4a54ac0|$ED"
  "intro|editorial/intro|photo-1790276319032-c534f9a22c82|$ED"
  "finalCta|editorial/final|photo-1622816951464-df6fc7ab2ced|$HERO"
  "destMaldives|destinations/maldives|photo-1484821582734-6c6c9f99a672|$ED"
  "destAmalfi|destinations/amalfi|photo-1568282167464-cb0d811b05c2|$ED"
  "destBali|destinations/bali|photo-1555400038-63f5ba517a47|$ED"
  "destMarrakech|destinations/marrakech|photo-1758621710112-7f3461ad194b|$ED"
  "destKyoto|destinations/kyoto|photo-1762178907092-5d3a199f3850|$ED"
  "destDolomites|destinations/dolomites|photo-1534106474077-f9e9c6f5a47c|$ED"
  "azure1|properties/azure-1|photo-1743356174397-d6da6f014f8f|$HERO"
  "azure2|properties/azure-2|photo-1779942578833-5f00dc79d6d1|$ED"
  "azure3|properties/azure-3|photo-1670781111177-92f71d7fe53f|$ED"
  "casa1|properties/casa-1|photo-1530476219733-88085e45aa2c|$ED"
  "casa2|properties/casa-2|photo-1688287398986-3d6dcd55ef8d|$ED"
  "casa3|properties/casa-3|photo-1710443165761-bcfdce7bded6|$ED"
  "sereia1|properties/sereia-1|photo-1675657144361-98ae33e6b6f9|$ED"
  "sereia2|properties/sereia-2|photo-1635318414376-fd3fcdf9937a|$ED"
  "sereia3|properties/sereia-3|photo-1771613934220-1158b37be523|$ED"
  "alira1|properties/alira-1|photo-1761828122922-5a839ada5b76|$ED"
  "alira2|properties/alira-2|photo-1782939355626-8df602c595fb|$ED"
  "alira3|properties/alira-3|photo-1761416182644-2d9d4f432563|$ED"
  "kiso1|properties/kiso-1|photo-1757852801748-8cfdb4f8b619|$ED"
  "kiso2|properties/kiso-2|photo-1757852823730-8bf5b66af780|$ED"
  "kiso3|properties/kiso-3|photo-1757507423608-ae47cddef75f|$ED"
  "valea1|properties/valea-1|photo-1604223190546-a43e4c7f29d7|$ED"
  "valea2|properties/valea-2|photo-1780391592801-5e8867523492|$ED"
  "valea3|properties/valea-3|photo-1773423389979-b28b469967f8|$ED"
  "expPrivate|experiences/private|photo-1778166272465-a2635a7aa766|$ED"
  "expWellness|experiences/wellness|photo-1745327883348-8d78cb4661b0|$ED"
  "expCulinary|experiences/culinary|photo-1464093515883-ec948246accb|$ED"
  "expCulture|experiences/culture|photo-1493106641515-6b5631de4bb9|$ED"
  "expAdventure|experiences/adventure|photo-1465310477141-6fb93167a273|$ED"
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
