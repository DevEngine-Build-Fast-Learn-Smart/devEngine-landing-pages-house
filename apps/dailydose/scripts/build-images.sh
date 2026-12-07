#!/usr/bin/env bash
# Encodes DAILYDOSE's editorial masters AND all 51 grocery product masters into responsive AVIF + WebP sets.
# Masters stay in scripts/masters/ and do not ship directly in public/.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE" "$OUT/editorial" "$OUT/products"

# key | master | output path | widths
ENTRIES=(
  "heroMarket|scripts/masters/hero-market.jpg|editorial/hero-market|640 1200 1376"
  "produceSpread|scripts/masters/produce-spread.jpg|editorial/produce-spread|480 800 1200"
  "bakeryBreakfast|scripts/masters/bakery-breakfast.jpg|editorial/bakery-breakfast|480 624"
  "pantryBottles|scripts/masters/pantry-bottles.jpg|editorial/pantry-bottles|480 660"
  "fruitHarvest|scripts/masters/fruit-harvest.jpg|editorial/fruit-harvest|480 650"
  "greensMarket|scripts/masters/greens-market.jpg|editorial/greens-market|480 680"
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

# Encode all 51 product photography masters (360px card & 720px zoom/PDP)
echo "slug,width,height" > "$CACHE/products.csv"
for master in scripts/masters/products/*.jpg; do
  slug=$(basename "$master" .jpg)
  outpath="products/$slug"
  for w in 360 720; do
    tmp="$CACHE/prod-$slug-$w.jpg"
    sips --resampleWidth "$w" -s format jpeg -s formatOptions 88 "$master" --out "$tmp" >/dev/null
    cwebp -quiet -q 76 -m 5 -metadata none "$tmp" -o "$OUT/$outpath-$w.webp"
    avifenc -q 58 -s 5 --ignore-exif --ignore-xmp "$tmp" "$OUT/$outpath-$w.avif" >/dev/null
  done
  h=$(sips -g pixelHeight "$CACHE/prod-$slug-720.jpg" | awk '/pixelHeight/{print $2}')
  echo "$slug,720,$h" >> "$CACHE/products.csv"
  echo "ok prod $slug 720x$h"
done

cp "$CACHE/heroMarket-1200.jpg" "public/og-image.jpg"
echo "ok og-image.jpg"
