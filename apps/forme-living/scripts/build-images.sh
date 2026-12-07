#!/usr/bin/env bash
# Encodes FORME LIVING's architectural interior masters into responsive AVIF + WebP sets.
# Masters live in scripts/masters/ and are excluded from public/.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE" "$OUT"

# key | master | output path | widths
ENTRIES=(
  "heroLiving|scripts/masters/hero-living.jpg|interiors/hero-living|640 1200 1600"
  "dining|scripts/masters/dining.jpg|interiors/dining|480 800 1200"
  "bedroom|scripts/masters/bedroom.jpg|interiors/bedroom|480 800 1200"
  "lighting|scripts/masters/lighting.jpg|interiors/lighting|480 800 1200"
  "materials|scripts/masters/materials-study.jpg|interiors/materials-study|480 800 1200"
  "office|scripts/masters/office.jpg|interiors/office|480 800 1200"
)

echo "key,path,width,height" > "$CACHE/manifest.csv"
for entry in "${ENTRIES[@]}"; do
  IFS='|' read -r key master outpath widths <<< "$entry"
  if [[ ! -f "$master" ]]; then
    echo "missing master: $master" >&2
    exit 1
  fi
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

# Generate lightweight OG preview image from heroLiving 1200w
cp "$CACHE/heroLiving-1200.jpg" "public/og-image.jpg"
echo "ok og-image.jpg"
