#!/usr/bin/env bash
# Re-downloads the licensed source photographs and regenerates the responsive
# AVIF + WebP renditions in public/images/. Run from apps/forma-atelier:
#
#   bash scripts/build-images.sh
#
# Requires macOS `sips`, plus `cwebp` and `avifenc` (brew install webp libavif).
# Source masters go to .image-cache/ (git-ignored); only derived files are committed.
# Licences and photographers are recorded in ../../ASSET_CREDITS.md.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE"

# key | output path (without width/ext) | source URL | widths
SOURCES=(
  "hero|hero/aurelia-court|https://images.unsplash.com/photo-1705009448632-b4c66edb0310?w=2600&q=88&fm=jpg|960 1600 2400"
  "aurelia|projects/casa-aurelia|https://images.pexels.com/photos/6895073/pexels-photo-6895073.jpeg?w=2000|640 1024 1600"
  "solstice|projects/solstice-residence|https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=2000&q=88&fm=jpg|640 1024 1600"
  "horizon|projects/quiet-horizon|https://images.unsplash.com/photo-1769886250520-ce0f9abbcc9d?w=2600&q=88&fm=jpg|960 1600 2400"
  "monolith|projects/monolith-house|https://images.pexels.com/photos/36410686/pexels-photo-36410686.jpeg?w=2000|640 1024 1600"
  "intro|interiors/plaster-stair|https://images.unsplash.com/photo-1601993957728-1e56ab70c5a8?w=2000&q=88&fm=jpg|640 1024 1600"
  "horizonInterior|interiors/lake-gallery|https://images.unsplash.com/photo-1772411650649-f88111bcb8a5?w=2000&q=88&fm=jpg|640 1024 1600"
  "interiorExtra|interiors/courtyard-living|https://images.unsplash.com/photo-1774199616762-31d947dc7d35?w=2000&q=88&fm=jpg|640 1024 1600"
  "bathroom|interiors/stone-bath|https://images.unsplash.com/photo-1763485956023-49c4a03283fd?w=2000&q=88&fm=jpg|640 1024 1600"
  "contact|interiors/dusk-lamp|https://images.unsplash.com/photo-1660836215734-e8b55eab2559?w=2600&q=88&fm=jpg|960 1600 2400"
  "detailMaterial|materials/concrete-steps|https://images.unsplash.com/photo-1579724175242-0204ecac28cb?w=2000&q=88&fm=jpg|640 1024 1600"
  "philosophyLight|materials/stone-light|https://images.unsplash.com/photo-1784652587224-062bd5f231bf?w=2000&q=88&fm=jpg|640 1024 1600"
  "courtyard|materials/olive-patio|https://images.unsplash.com/photo-1791398423521-1ee4d13abc03?w=2000&q=88&fm=jpg|640 1024 1600"
  "shadowWall|materials/leaf-shadow|https://images.unsplash.com/photo-1771086604156-5832dafe4854?w=2000&q=88&fm=jpg|640 1024 1600"
)

echo "key,path,width,height" > "$CACHE/manifest.csv"

for entry in "${SOURCES[@]}"; do
  IFS='|' read -r key path url widths <<< "$entry"
  master="$CACHE/$key.jpg"
  [[ -s "$master" ]] || curl -sfL "$url" -o "$master"
  mkdir -p "$OUT/$(dirname "$path")"

  for w in $widths; do
    tmp="$CACHE/$key-$w.jpg"
    sips --resampleWidth "$w" -s format jpeg -s formatOptions 92 "$master" --out "$tmp" > /dev/null
    cwebp -quiet -q 74 -m 6 -metadata none "$tmp" -o "$OUT/$path-$w.webp"
    avifenc -q 58 -s 4 --ignore-exif --ignore-xmp "$tmp" "$OUT/$path-$w.avif" > /dev/null
  done

  largest=${widths##* }
  h=$(sips -g pixelHeight "$CACHE/$key-$largest.jpg" | awk '/pixelHeight/{print $2}')
  echo "$key,images/$path,$largest,$h" >> "$CACHE/manifest.csv"
  echo "✓ ${key} (${largest}x${h})"
done

echo "Manifest: $CACHE/manifest.csv"
