#!/usr/bin/env bash
# Downloads the reviewed VOLTÉ editorial images and creates responsive local AVIF + WebP renditions.
# Run from anywhere: bash apps/volte/scripts/build-images.sh
# Requires macOS `sips`, cwebp and avifenc. Masters live in .image-cache/ (git-ignored).
# Credits and source pages: ../../ASSET_CREDITS.md. All sources are Pexels Free License images.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE" "$OUT"

HERO="960 1600 2400"
ED="640 1024 1600"
TILE="480 800 1200"

# key | output path | direct Pexels source | responsive widths
SOURCES=(
  "hero|hero/studio|https://images.pexels.com/photos/36781594/pexels-photo-36781594.jpeg?auto=compress&cs=tinysrgb&w=2400|$HERO"
  "desk|collections/desk|https://images.pexels.com/photos/10946066/pexels-photo-10946066.jpeg?auto=compress&cs=tinysrgb&w=2400|$ED"
  "watch|collections/watch|https://images.pexels.com/photos/18662969/pexels-photo-18662969.jpeg?auto=compress&cs=tinysrgb&w=2400|$TILE"
  "play|collections/play|https://images.pexels.com/photos/32755789/pexels-photo-32755789.jpeg?auto=compress&cs=tinysrgb&w=2400|$ED"
)

echo "key,path,width,height" > "$CACHE/manifest.csv"
for entry in "${SOURCES[@]}"; do
  IFS='|' read -r key path url widths <<< "$entry"
  master="$CACHE/$key.jpg"
  [[ -s "$master" ]] || curl -sfL "$url" -o "$master"
  sips -s format jpeg "$master" --out "$master" >/dev/null
  mkdir -p "$OUT/$(dirname "$path")"
  for w in $widths; do
    tmp="$CACHE/$key-$w.jpg"
    sips --resampleWidth "$w" -s format jpeg -s formatOptions 90 "$master" --out "$tmp" >/dev/null
    cwebp -quiet -q 72 -m 6 -metadata none "$tmp" -o "$OUT/$path-$w.webp"
    avifenc -q 55 -s 4 --ignore-exif --ignore-xmp "$tmp" "$OUT/$path-$w.avif" >/dev/null
  done
  largest=${widths##* }
  h=$(sips -g pixelHeight "$CACHE/$key-$largest.jpg" | awk '/pixelHeight/{print $2}')
  echo "$key,images/$path,$largest,$h" >> "$CACHE/manifest.csv"
  echo "ok $key ${largest}x$h"
done

# Original generated hero (fictional, unbranded devices). The PNG master lives in scripts/masters/
# and is not served; only these responsive renditions ship.
HERO_MASTER=scripts/masters/volte-hero.png
mkdir -p "$OUT/hero"
for w in 960 1672; do
  tmp="$CACHE/devices-$w.jpg"
  sips --resampleWidth "$w" -s format jpeg -s formatOptions 92 "$HERO_MASTER" --out "$tmp" >/dev/null
  cwebp -quiet -q 76 -m 6 -metadata none "$tmp" -o "$OUT/hero/devices-$w.webp"
  avifenc -q 58 -s 4 --ignore-exif --ignore-xmp "$tmp" "$OUT/hero/devices-$w.avif" >/dev/null
done
echo "ok devices 1672x941"
