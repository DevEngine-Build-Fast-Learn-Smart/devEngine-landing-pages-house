#!/usr/bin/env bash
# Re-downloads the licensed LUMORA photographs and regenerates responsive AVIF + WebP
# renditions in public/images/. Run from anywhere:   bash apps/lumora/scripts/build-images.sh
# Requires macOS `sips`, plus `cwebp` and `avifenc` (brew install webp libavif).
# Masters go to .image-cache/ (git-ignored). Credits: ../../ASSET_CREDITS.md
# All photos: Unsplash License (free photos only, no Unsplash+). They illustrate a FICTIONAL
# learning platform; instructors shown are fictional characters, not the people photographed.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE"

U=https://images.unsplash.com

WIDE="960 1600 2400"
ED="640 1024 1600"
SMALL="480 800 1200"

# Crops are requested from the Unsplash CDN (imgix) so masters arrive at the final aspect ratio.
LAND='w=2400&q=88&fm=jpg'
PORT45='w=1200&h=1500&fit=crop&crop=faces,entropy&q=88&fm=jpg'
SQUARE='w=1600&h=1600&fit=crop&crop=entropy&q=88&fm=jpg'
WIDE169='w=2400&h=1350&fit=crop&crop=entropy&q=88&fm=jpg'
PORT34='w=1600&h=2133&fit=crop&crop=entropy&q=88&fm=jpg'

# key | output path | Unsplash image id | widths | query
SOURCES=(
  "philosophy|editorial/philosophy|photo-1514369118554-e20d93546b30|$ED|$LAND"
  "philosophyDetail|editorial/philosophy-detail|photo-1764044371712-18762769c257|$SMALL|$PORT45"
  "instructorAlex|instructors/alex|photo-1770510067230-1059f0776b3a|$SMALL|$PORT45"
  "instructorMaya|instructors/maya|photo-1553605455-51e389af5d1e|$SMALL|$PORT45"
  "instructorJordan|instructors/jordan|photo-1573497019418-b400bb3ab074|$SMALL|$PORT45"
  "instructorSam|instructors/sam|photo-1758336011136-343678e4fc05|$SMALL|$PORT45"
  "lessonPoster|lesson/poster|photo-1576595580361-90a855b84b20|$ED|$WIDE169"
  "community1|community/class|photo-1791298043001-d6488112d8da|$ED|$LAND"
  "community2|community/wall|photo-1574556132185-5f4a6ffa80c6|$SMALL|$SQUARE"
  "journalNeverStop|journal/never-stop|photo-1758691031958-29541f3207a5|$ED|$LAND"
  "journalProjects|journal/projects|photo-1775519686043-c177c2f12049|$ED|$LAND"
  "journalMindset|journal/creative-mindset|photo-1786920293479-d79ed344f7d9|$ED|$LAND"
  "journalNewSkill|journal/new-skill|photo-1587403062064-b4cf160bde62|$ED|$PORT34"
  "journalTechnology|journal/technology|photo-1627398242454-45a1465c2479|$ED|$LAND"
  "journalPractice|journal/practice|photo-1628962691167-27b7db9997e0|$ED|$LAND"
  "finalCta|editorial/final-cta|photo-1516534775068-ba3e7458af70|$WIDE|$LAND"
  "stories|editorial/stories|photo-1550592704-6c76defa9985|$ED|$LAND"
)

echo "key,path,width,height" > "$CACHE/manifest.csv"

for entry in "${SOURCES[@]}"; do
  IFS='|' read -r key path id widths query <<< "$entry"
  master="$CACHE/$key.jpg"
  [[ -s "$master" ]] || curl -sfL "$U/$id?$query" -o "$master"
  # Normalise to sRGB and drop embedded profiles (journalProjects ships a large monitor LUT profile).
  sips -s format jpeg -m "/System/Library/ColorSync/Profiles/sRGB Profile.icc" "$master" --out "$master" > /dev/null
  mkdir -p "$OUT/$(dirname "$path")"
  for w in $widths; do
    tmp="$CACHE/$key-$w.jpg"
    sips --resampleWidth "$w" -s format jpeg -s formatOptions 90 "$master" --out "$tmp" > /dev/null
    cwebp -quiet -q 72 -m 6 -metadata none "$tmp" -o "$OUT/$path-$w.webp"
    avifenc -q 55 -s 4 --ignore-exif --ignore-xmp --ignore-icc "$tmp" "$OUT/$path-$w.avif" > /dev/null
  done
  largest=${widths##* }
  h=$(sips -g pixelHeight "$CACHE/$key-$largest.jpg" | awk '/pixelHeight/{print $2}')
  echo "$key,images/$path,${largest},${h}" >> "$CACHE/manifest.csv"
  echo "ok ${key} ${largest}x${h}"
done
