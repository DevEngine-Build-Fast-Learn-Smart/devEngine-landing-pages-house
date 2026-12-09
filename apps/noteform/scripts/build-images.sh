#!/usr/bin/env bash
# Re-downloads the licensed NOTEFORM photographs and regenerates responsive AVIF + WebP
# renditions in public/images/. Run:   bash apps/noteform/scripts/build-images.sh
# Requires macOS `sips`, plus `cwebp` and `avifenc` (brew install webp libavif).
# Masters go to .image-cache/ (git-ignored). Credits: ../../ASSET_CREDITS.md
# All photos: Unsplash License (free photos only, no Unsplash+). They show real, unbranded stationery
# as CATEGORY imagery for a FICTIONAL brand — never an exact NOTEFORM product.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE"
U=https://images.unsplash.com

WIDE="960 1600 2400"
ED="640 1024 1600"
PROD="480 960"

LAND='w=2400&h=1500&fit=crop&crop=entropy&q=86&fm=jpg'
PORT45='w=1200&h=1500&fit=crop&crop=entropy&q=86&fm=jpg'
LAND43='w=1600&h=1200&fit=crop&crop=entropy&q=86&fm=jpg'
PCENTER='w=1200&h=1500&fit=crop&crop=center&q=86&fm=jpg'
PLEFT='w=1200&h=1500&fit=crop&crop=left&q=86&fm=jpg'
PBOTTOM='w=1200&h=1500&fit=crop&crop=bottom&q=86&fm=jpg'
PORT34='w=1200&h=1600&fit=crop&crop=entropy&q=86&fm=jpg'
LAND43C='w=1600&h=1200&fit=crop&crop=center&q=86&fm=jpg'

# key | output path | Unsplash image id | widths | query
SOURCES=(
  "hero|editorial/hero|photo-1522836924445-4478bdeb860c|$WIDE|$LAND"
  "heroLav|editorial/hero-lavender|photo-1626627069419-ca3468e98e05|$ED|$PORT45"
  "heroTools|editorial/hero-tools|photo-1507831314159-ed56fe29769f|$ED|$PORT34"
  "campWrite|editorial/campaign-writing|photo-1579017308347-e53e0d2fc5e9|$ED|$PORT34"
  "campDesk|editorial/campaign-desk|photo-1558478551-1a378f63328e|$WIDE|$LAND"
  "colNotebooks|collections/notebooks|photo-1624627274968-0fd0ab784a78|$ED|$PORT34"
  "colPlanners|collections/planners|photo-1506784983877-45594efa4cbe|$ED|$PORT34"
  "colPens|collections/writing|photo-1586958060273-f1ddaafbd396|$ED|$PORT34"
  "colDesk|collections/desk|photo-1544654251-72c96bce6af0|$ED|$PORT34"
  "setWriter|sets/writer|photo-1473186505569-9c61870c11f9|$ED|$LAND43"
  "setDesk|sets/creative-desk|photo-1551893476-7d5023fef9dc|$ED|$LAND43C"
  "setPlanning|sets/weekly-planning|photo-1562217180-021f74991332|$ED|$LAND43"
  "pDaily|products/the-daily|photo-1624627279963-1831ffa3d170|$PROD|$PORT45"
  "pDaily2|products/the-daily-b|photo-1601321268954-22646044f7d0|$PROD|$PLEFT"
  "pDot|products/dotform|photo-1616593772450-6220bc809944|$PROD|$PCENTER"
  "pDot2|products/dotform-b|photo-1606997875311-857add95bca0|$PROD|$PORT45"
  "pStill|products/still-pages|photo-1628697529678-24beeaed0b70|$PROD|$PORT45"
  "pStill2|products/still-pages-b|photo-1628697530082-8e1cd540ecd0|$PROD|$PORT45"
  "pPocket|products/pocket-set|photo-1636014724389-270c4e9c0100|$PROD|$PORT45"
  "pWeek|products/weekform|photo-1435527173128-983b87201f4d|$PROD|$PORT45"
  "pWeek2|products/weekform-b|photo-1541140911322-98afe66ea6da|$PROD|$PORT45"
    "pDay|products/dayline|photo-1644329771977-0a8c6e3928ae|$PROD|$PORT45"
  "pEdit|products/desk-edit|photo-1587145820137-a9dbc8c5ed99|$PROD|$PORT45"
  "pEdit2|products/desk-edit-b|photo-1580934174026-8142803ebb5b|$PROD|$PORT45"
  "pInk|products/inkline|photo-1598268641072-2f1a869b43d3|$PROD|$PORT45"
  "pInk2|products/inkline-b|photo-1553101568-34bd00376c40|$PROD|$PORT45"
  "pStudio|products/studio-pen|photo-1589520869831-1af9ae4fd7db|$PROD|$PORT45"
  "pStudio2|products/studio-pen-b|photo-1559311648-874c28a0b7c1|$PROD|$PORT45"
  "pColor|products/color-study|photo-1567727014928-5f4aa30c4c15|$PROD|$PORT45"
  "pColor2|products/color-study-b|photo-1588605840431-a6d0f9af60b1|$PROD|$PORT45"
  "pOrg|products/deskform|photo-1627794464337-0ab0d7b72c9f|$PROD|$PORT45"
  "pOrg2|products/deskform-b|photo-1623307726437-635d5745d6db|$PROD|$PORT45"
  "pMat|products/soft-mat|photo-1641247597421-52f47b939ff8|$PROD|$PBOTTOM"
  "pMat2|products/soft-mat-b|photo-1641247456466-95e68ac46d3b|$PROD|$PBOTTOM"
  "pClip|products/paper-clip|photo-1512278753435-c834ff8a597a|$PROD|$PORT45"
  "pClip2|products/paper-clip-b|photo-1668435075104-0e993cd60ba7|$PROD|$PORT45"
  "pSet|products/creative-set|photo-1555545624-16240401df02|$PROD|$PORT45"
  "pSet2|products/creative-set-b|photo-1627873828891-cb6b292af72b|$PROD|$PORT45"
)

echo "key,path,width,height" > "$CACHE/manifest.csv"
for entry in "${SOURCES[@]}"; do
  IFS='|' read -r key path id widths query <<< "$entry"
  master="$CACHE/$key.jpg"
  [[ -s "$master" ]] || curl -sfL "$U/$id?$query" -o "$master"
  sips -s format jpeg -m "/System/Library/ColorSync/Profiles/sRGB Profile.icc" "$master" --out "$master" > /dev/null
  mkdir -p "$OUT/$(dirname "$path")"
  for w in $widths; do
    tmp="$CACHE/$key-$w.jpg"
    sips --resampleWidth "$w" -s format jpeg -s formatOptions 90 "$master" --out "$tmp" > /dev/null
    cwebp -quiet -q 74 -m 6 -metadata none "$tmp" -o "$OUT/$path-$w.webp"
    avifenc -q 56 -s 5 --ignore-exif --ignore-xmp --ignore-icc "$tmp" "$OUT/$path-$w.avif" > /dev/null
  done
  largest=${widths##* }
  h=$(sips -g pixelHeight "$CACHE/$key-$largest.jpg" | awk '/pixelHeight/{print $2}')
  echo "$key,images/$path,${largest},${h}" >> "$CACHE/manifest.csv"
  echo "ok ${key} ${largest}x${h}"
done

# Social preview (1200×630) from the hero master.
sips -c 1260 2400 "$CACHE/hero.jpg" --out "$CACHE/og.jpg" > /dev/null
sips -z 630 1200 "$CACHE/og.jpg" --out public/og-image.jpg > /dev/null
