#!/usr/bin/env bash
# Encodes STRIDE's 20 verified real sneaker photographs into high-sharpness Retina AVIF + WebP sets.
# Editorial: 720w + 1440w (clamped to source width). Products: 480w + 960w.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
rm -rf "$CACHE" "$OUT"
mkdir -p "$CACHE" "$OUT/editorial" "$OUT/products"

echo "slug,width,height" > "$CACHE/heights.csv"

for master in scripts/masters/editorial/*.jpg; do
  slug=$(basename "$master" .jpg)
  srcW=$(sips -g pixelWidth "$master" | awk '/pixelWidth/{print $2}')
  for w in 720 1440; do
    targetW=$w
    if [ "$srcW" -lt "$targetW" ]; then targetW=$srcW; fi
    tmp="$CACHE/ed-$slug-$w.jpg"
    sips --resampleWidth "$targetW" -s format jpeg -s formatOptions 94 "$master" --out "$tmp" >/dev/null
    cwebp -quiet -q 90 -m 6 -metadata none "$tmp" -o "$OUT/editorial/$slug-$w.webp"
    avifenc -q 76 -s 4 --ignore-exif --ignore-xmp "$tmp" "$OUT/editorial/$slug-$w.avif" >/dev/null
  done
  h=$(sips -g pixelHeight "$CACHE/ed-$slug-1440.jpg" | awk '/pixelHeight/{print $2}')
  wActual=$(sips -g pixelWidth "$CACHE/ed-$slug-1440.jpg" | awk '/pixelWidth/{print $2}')
  echo "$slug,$wActual,$h" >> "$CACHE/heights.csv"
  echo "ok editorial $slug ${wActual}x${h}"
done

for master in scripts/masters/products/*.jpg; do
  slug=$(basename "$master" .jpg)
  srcW=$(sips -g pixelWidth "$master" | awk '/pixelWidth/{print $2}')
  for w in 480 960; do
    targetW=$w
    if [ "$srcW" -lt "$targetW" ]; then targetW=$srcW; fi
    tmp="$CACHE/prod-$slug-$w.jpg"
    sips --resampleWidth "$targetW" -s format jpeg -s formatOptions 94 "$master" --out "$tmp" >/dev/null
    cwebp -quiet -q 90 -m 6 -metadata none "$tmp" -o "$OUT/products/$slug-$w.webp"
    avifenc -q 76 -s 4 --ignore-exif --ignore-xmp "$tmp" "$OUT/products/$slug-$w.avif" >/dev/null
  done
  h=$(sips -g pixelHeight "$CACHE/prod-$slug-960.jpg" | awk '/pixelHeight/{print $2}')
  wActual=$(sips -g pixelWidth "$CACHE/prod-$slug-960.jpg" | awk '/pixelWidth/{print $2}')
  echo "$slug,$wActual,$h" >> "$CACHE/heights.csv"
  echo "ok product $slug ${wActual}x${h}"
done

sips --resampleWidth 1440 -s format jpeg -s formatOptions 94 "scripts/masters/editorial/ed-hero.jpg" --out "public/og-image.jpg" >/dev/null
echo "ok og-image.jpg"
