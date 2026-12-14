#!/usr/bin/env bash
# Usage: render.sh name [name...]  -> out/<name>.png (2x) and out/<name>-cover.webp (1600x1200)
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
WIN_DIR="$(cygpath -m "$DIR")"
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
mkdir -p "$DIR/out"
for n in "$@"; do
  "$EDGE" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 \
    --window-size=1600,1200 --virtual-time-budget=8000 --run-all-compositor-stages-before-draw \
    --user-data-dir="$WIN_DIR/.edge-profile" \
    --screenshot="$WIN_DIR/out/$n.png" "file:///$WIN_DIR/$n.html" >/dev/null 2>&1
  ffmpeg -y -loglevel error -i "$DIR/out/$n.png" -vf "scale=1600:1200:flags=lanczos" \
    -c:v libwebp -q:v 88 -compression_level 6 -preset picture "$DIR/out/$n-cover.webp"
  ffmpeg -y -loglevel error -i "$DIR/out/$n.png" -vf "scale=1200:900:flags=lanczos" "$DIR/out/$n-preview.png"
  echo "rendered $n"
done
