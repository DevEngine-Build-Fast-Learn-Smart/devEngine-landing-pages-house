#!/usr/bin/env bash
# Encodes PAW & CO.'s 64 verified real pet & product photographs into responsive AVIF + WebP sets.
# Source masters stay outside public/ and do not deploy unoptimized.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE" "$OUT/editorial" "$OUT/products"

echo "slug,height" > "$CACHE/heights.csv"

for master in scripts/masters/editorial/*.jpg; do
  slug=$(basename "$master" .jpg)
  for w in 480 960; do
    tmp="$CACHE/ed-$slug-$w.jpg"
    sips --resampleWidth "$w" -s format jpeg -s formatOptions 88 "$master" --out "$tmp" >/dev/null
    cwebp -quiet -q 76 -m 5 -metadata none "$tmp" -o "$OUT/editorial/$slug-$w.webp"
    avifenc -q 58 -s 5 --ignore-exif --ignore-xmp "$tmp" "$OUT/editorial/$slug-$w.avif" >/dev/null
  done
  h=$(sips -g pixelHeight "$CACHE/ed-$slug-960.jpg" | awk '/pixelHeight/{print $2}')
  echo "$slug,$h" >> "$CACHE/heights.csv"
  echo "ok editorial $slug 960x$h"
done

for master in scripts/masters/products/*.jpg; do
  slug=$(basename "$master" .jpg)
  for w in 360 720; do
    tmp="$CACHE/prod-$slug-$w.jpg"
    sips --resampleWidth "$w" -s format jpeg -s formatOptions 88 "$master" --out "$tmp" >/dev/null
    cwebp -quiet -q 76 -m 5 -metadata none "$tmp" -o "$OUT/products/$slug-$w.webp"
    avifenc -q 58 -s 5 --ignore-exif --ignore-xmp "$tmp" "$OUT/products/$slug-$w.avif" >/dev/null
  done
  h=$(sips -g pixelHeight "$CACHE/prod-$slug-720.jpg" | awk '/pixelHeight/{print $2}')
  echo "$slug,$h" >> "$CACHE/heights.csv"
  echo "ok product $slug 720x$h"
done

sips --resampleWidth 1200 -s format jpeg -s formatOptions 88 "scripts/masters/editorial/ed-hero-pets.jpg" --out "public/og-image.jpg" >/dev/null
echo "ok og-image.jpg"
