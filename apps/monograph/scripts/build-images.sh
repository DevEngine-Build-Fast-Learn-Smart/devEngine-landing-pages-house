#!/usr/bin/env bash
# Re-downloads the licensed MONOGRAPH mood photographs and regenerates responsive AVIF + WebP
# renditions in public/images/. Run from apps/monograph:   bash scripts/build-images.sh
# Requires macOS `sips`, plus `cwebp` and `avifenc` (brew install webp libavif).
# Masters go to .image-cache/ (git-ignored). Credits: ../../ASSET_CREDITS.md
# All project artwork is original SVG; these photographs are mood references only.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE"

U=https://images.unsplash.com
P=https://images.pexels.com/photos
UQ='w=2000&q=88&fm=jpg'
PQ='auto=compress&cs=tinysrgb&w=2000'

ED="640 1024 1600"

# key | output path | source URL | widths
SOURCES=(
  "kinfield|mood/dried-grass|$U/photo-1612406950897-acd4a1bfaa15?$UQ|$ED"
  "stillhouse|mood/fog-hillside|$U/photo-1611589442867-4d0b4360c3cf?$UQ|$ED"
  "signalearth|mood/river-delta|$U/photo-1543157446-a57c71334d95?$UQ|$ED"
  "afterimage|mood/spotlight|$U/photo-1774967550635-182fb37cf31f?$UQ|$ED"
  "studioSketch|studio/sketching|$P/4219134/pexels-photo-4219134.jpeg?$PQ|$ED"
  "studioSwatch|studio/swatches|$P/10202727/pexels-photo-10202727.jpeg?$PQ|$ED"
)

echo "key,path,width,height" > "$CACHE/manifest.csv"

for entry in "${SOURCES[@]}"; do
  IFS='|' read -r key path url widths <<< "$entry"
  master="$CACHE/$key.jpg"
  [[ -s "$master" ]] || curl -sfL "$url" -o "$master"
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
