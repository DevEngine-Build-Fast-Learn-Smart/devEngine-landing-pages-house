#!/usr/bin/env bash
# Encodes GLOSSÉ's original generated editorial imagery into responsive AVIF + WebP renditions.
# Masters live in scripts/masters/ and are not shipped in public/.
# Requires macOS `sips`, cwebp and avifenc.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE" "$OUT"

# Remove unoptimized legacy PNGs if present
rm -f "$OUT/hero-original.png" "$OUT/products/"*.png

# key | master | output path | widths
ENTRIES=(
  "hero|scripts/masters/hero.png|editorial/hero|640 1200 1600"
  "cloudVeil|scripts/masters/cloud-veil-story.jpg|editorial/cloud-veil|480 800 1200"
  "textureStudy|scripts/masters/texture-study.jpg|editorial/texture-study|480 800 1200"
  "journalVanity|scripts/masters/journal-vanity.jpg|editorial/journal-vanity|480 800 1200"
  "skincare|scripts/masters/skincare.png|products/skincare|480 800 1200"
  "makeup|scripts/masters/makeup.png|products/makeup|480 800 1200"
  "fragrance|scripts/masters/fragrance.png|products/fragrance|480 800 1200"
  "bodyHair|scripts/masters/body-hair.png|products/body-hair|480 800 1200"
  "tools|scripts/masters/tools-accessories.png|products/tools-accessories|480 800 1200"
)

echo "key,path,width,height" > "$CACHE/manifest.csv"
for entry in "${ENTRIES[@]}"; do
  IFS='|' read -r key master outpath widths <<< "$entry"
  mkdir -p "$OUT/$(dirname "$outpath")"
  for w in $widths; do
    tmp="$CACHE/$key-$w.jpg"
    sips --resampleWidth "$w" -s format jpeg -s formatOptions 90 "$master" --out "$tmp" >/dev/null
    cwebp -quiet -q 74 -m 6 -metadata none "$tmp" -o "$OUT/$outpath-$w.webp"
    avifenc -q 56 -s 4 --ignore-exif --ignore-xmp "$tmp" "$OUT/$outpath-$w.avif" >/dev/null
  done
  largest=${widths##* }
  h=$(sips -g pixelHeight "$CACHE/$key-$largest.jpg" | awk '/pixelHeight/{print $2}')
  echo "$key,images/$outpath,$largest,$h" >> "$CACHE/manifest.csv"
  echo "ok $key ${largest}x$h"
done
