#!/usr/bin/env bash
# Re-downloads the licensed VESTORA photographs and regenerates responsive AVIF + WebP
# renditions in public/images/. Run from anywhere:   bash apps/vestora/scripts/build-images.sh
# Requires macOS `sips`, plus `cwebp` and `avifenc` (brew install webp libavif).
# Masters go to .image-cache/ (git-ignored). Credits: ../../ASSET_CREDITS.md
# All photos: Unsplash License (free photos only, no Unsplash+). They illustrate a FICTIONAL real-estate brand.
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
  "hero|hero/hero-desktop|photo-1613977257363-707ba9348227|$HERO"
  "heroMobile|hero/hero-mobile|photo-1479839672679-a46483c0e7c8|$ED"
  "solis1|properties/solis-1|photo-1580587771525-78b9dba3b914|$ED"
  "solis2|properties/solis-2|photo-1758565811176-ccd94357a844|$ED"
  "solis3|properties/solis-3|photo-1617228069096-4638a7ffc906|$ED"
  "meridian1|properties/meridian-1|photo-1775866914767-7e4646f2481a|$ED"
  "meridian2|properties/meridian-2|photo-1493246318656-5bfd4cfb29b8|$ED"
  "meridian3|properties/meridian-3|photo-1785535573585-8f962fa3cda5|$ED"
  "alder1|properties/alder-1|photo-1469964062538-06fad433a132|$ED"
  "alder2|properties/alder-2|photo-1723748972084-4124765e0a55|$ED"
  "alder3|properties/alder-3|photo-1611269154421-4e27233ac5c7|$ED"
  "verda1|properties/verda-1|photo-1622015663319-e97e697503ee|$ED"
  "verda2|properties/verda-2|photo-1787868377767-aa776025c986|$ED"
  "verda3|properties/verda-3|photo-1789593847389-80805c7ea5ab|$ED"
  "rowan1|properties/rowan-1|photo-1759743918954-f373b0d8a891|$ED"
  "rowan2|properties/rowan-2|photo-1599243272864-e9dd455966bd|$ED"
  "rowan3|properties/rowan-3|photo-1585128792020-803d29415281|$ED"
  "verdan1|properties/verdan-1|photo-1696650137303-3ed1c08d7412|$ED"
  "verdan2|properties/verdan-2|photo-1783548431865-fcb02d1e10e8|$ED"
  "verdan3|properties/verdan-3|photo-1762539744669-cb85948f1675|$ED"
  "kora1|properties/kora-1|photo-1711963224486-99a19022f305|$ED"
  "kora2|properties/kora-2|photo-1711963225994-e34c729579f9|$ED"
  "kora3|properties/kora-3|photo-1765421529451-7898ab610b92|$ED"
  "cove1|properties/cove-1|photo-1740484408594-3053c5b23762|$ED"
  "cove2|properties/cove-2|photo-1713832139688-79676097edde|$ED"
  "cove3|properties/cove-3|photo-1642651460396-b724a1a98485|$ED"
  "atelier1|properties/atelier-1|photo-1522708323590-d24dbb6b0267|$ED"
  "atelier2|properties/atelier-2|photo-1585128792103-0b591f96512e|$ED"
  "norre1|properties/norre-1|photo-1564703048291-bcf7f001d83d|$ED"
  "norre2|properties/norre-2|photo-1774311237295-a65a4c1ff38a|$ED"
  "tanjong1|properties/tanjong-1|photo-1665249934445-1de680641f50|$ED"
  "tanjong2|properties/tanjong-2|photo-1788927796374-d7232286a035|$ED"
  "locLisbon|locations/lisbon|photo-1623838912579-ec42e9156ede|$ED"
  "locDubai|locations/dubai|photo-1768463852068-cc277b8baf35|$ED"
  "locCopenhagen|locations/copenhagen|photo-1612729886707-cdb08254f69a|$ED"
  "locBarcelona|locations/barcelona|photo-1729286285600-3cf0158abfb0|$ED"
  "locLondon|locations/london|photo-1510265119258-db115b0e8172|$ED"
  "locSingapore|locations/singapore|photo-1589848014435-c8f693c6ec52|$ED"
  "locDhaka|locations/dhaka|photo-1794647722497-43940fedc44f|$ED"
  "locAbuDhabi|locations/abudhabi|photo-1762687508992-effc04be64b8|$ED"
  "archLight|architecture/light|photo-1784652587224-062bd5f231bf|$ED"
  "archMaterials|architecture/materials|photo-1759507058804-cc729b38d1ed|$ED"
  "archProportion|architecture/proportion|photo-1520529890308-f503006340b4|$ED"
  "archLandscape|architecture/landscape|photo-1766603636700-e9d80473f40f|$ED"
  "journalModernLiving|journal/modern-living|photo-1762544968153-b9b47435fefd|$ED"
  "journalSpacePlanning|journal/space-planning|photo-1603901622056-0a5bee231395|$ED"
  "journalResidentialDesign|journal/residential-design|photo-1766603636562-531bb3e1dda8|$ED"
  "journalLight|journal/light|photo-1637964034233-b9b1d3619535|$ED"
  "journalLandscape|journal/landscape|photo-1663540275466-f171aa6d9f3e|$ED"
  "journalWayWeLive|journal/way-we-live|photo-1770646305413-14b76d53a516|$ED"
  "finalCta|editorial/final-cta|photo-1757524492552-d47a66a2b63e|$HERO"
  "seller|editorial/seller|photo-1762529716272-b316f61502e7|$ED"
  "approach|editorial/approach|photo-1624066969616-69b0b0301d4d|$ED"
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
