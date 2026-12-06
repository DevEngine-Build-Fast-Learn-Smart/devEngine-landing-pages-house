#!/usr/bin/env bash
# Re-downloads the licensed PULSEFORM photographs and regenerates responsive AVIF + WebP
# renditions in public/images/. Run from anywhere:   bash apps/pulseform/scripts/build-images.sh
# Requires macOS `sips`, plus `cwebp` and `avifenc` (brew install webp libavif).
# Masters go to .image-cache/ (git-ignored). Credits: ../../ASSET_CREDITS.md
# All photos: Unsplash License (free photos only, no Unsplash+). They illustrate a FICTIONAL fitness studio.
set -euo pipefail

cd "$(dirname "$0")/.."
CACHE=.image-cache
OUT=public/images
mkdir -p "$CACHE"

U=https://images.unsplash.com
UQ='w=2400&q=88&fm=jpg'

HERO="960 1600 2400"
ED="640 1024 1600"
SMALL="480 800 1200"

# key | output path | Unsplash image id | widths
SOURCES=(
  "hero|hero/hero-desktop|photo-1534258936925-c58bed479fcb|$HERO"
  "heroMobile|hero/hero-mobile|photo-1709315957145-a4bad1feef28|$ED"
  "manifesto|editorial/manifesto|photo-1772450014622-1c209d012c2e|$ED"
  "programForm|programs/form|photo-1571019613914-85f342c6a11e|$ED"
  "programDrive|programs/drive|photo-1758875569118-ca98d110a1fa|$ED"
  "programBase|programs/base|photo-1706029831387-fd8bc3d27d01|$ED"
  "programRide|programs/ride|photo-1520877880798-5ee004e3f11e|$ED"
  "programFlow|programs/flow|photo-1787647089849-d082bb425a4a|$ED"
  "programRestore|programs/restore|photo-1738524108491-9a0db4067897|$ED"
  "coachAlex|coaches/alex|photo-1727848562663-81fec613880c|$SMALL"
  "coachMaya|coaches/maya|photo-1765872978468-b4c7b28e5622|$SMALL"
  "coachJordan|coaches/jordan|photo-1758875569334-27579a49ed0b|$SMALL"
  "coachSam|coaches/sam|photo-1729281008840-a0a5a701e971|$SMALL"
  "studioStrength|studio/strength|photo-1558611848-73f7eb4001a1|$HERO"
  "studioFunctional|studio/functional|photo-1685633225160-9b965f1715ff|$ED"
  "studioCycling|studio/cycling|photo-1598289431512-b97b0917affc|$ED"
  "studioMovement|studio/movement|photo-1761971975973-cbb3e59263de|$ED"
  "studioRecovery|studio/recovery|photo-1687783615494-b4a1f1af8b58|$ED"
  "personalTraining|editorial/personal-training|photo-1738523687459-963f3fb56522|$ED"
  "community1|community/group-bands|photo-1517130038641-a774d04afb3c|$ED"
  "community2|community/seated-bands|photo-1658314755811-73c806249f31|$ED"
  "recovery|editorial/recovery|photo-1683056255281-e52a141924f0|$ED"
  "gallery1|gallery/chalk-hands|photo-1740389790146-be99a9a2d7e1|$ED"
  "gallery2|gallery/rope|photo-1588180576319-d31d0af3e7ad|$ED"
  "gallery3|gallery/dumbbells|photo-1586066626871-9e697071bda6|$ED"
  "gallery4|gallery/kettlebells|photo-1632077804406-188472f1a810|$ED"
  "gallery5|gallery/balance|photo-1791298043138-3b9f4dd6a181|$ED"
  "gallery6|gallery/mobility|photo-1787647090390-890c94512cee|$ED"
  "journalStrength|journal/strength|photo-1554284126-aa88f22d8b74|$ED"
  "journalRhythm|journal/rhythm|photo-1758922769578-68c5ba000d87|$ED"
  "journalFunctional|journal/functional|photo-1731325632687-51e90609e700|$ED"
  "finalCta|editorial/final|photo-1685633224767-361354e84e2b|$HERO"
)

echo "key,path,width,height" > "$CACHE/manifest.csv"

for entry in "${SOURCES[@]}"; do
  IFS='|' read -r key path id widths <<< "$entry"
  master="$CACHE/$key.jpg"
  [[ -s "$master" ]] || curl -sfL "$U/$id?$UQ" -o "$master"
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
