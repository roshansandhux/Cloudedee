#!/usr/bin/env bash
# usage: render_long.sh <CompId> <out.mp4> <mix.wav> [chunk_seconds=60] [scale=1]
# Video is rendered muted in chunks; the full mix.wav is muxed once at the end (no audio gaps at chunk joins).
# Optional env PUBLIC_DIR=<dir>: render with a slim public folder (never copies the 6 GB public/).
# Bundles the code once, then renders in chunks (resumable: finished chunks are kept) and joins them losslessly. Run from 00-setup/engine.
set -euo pipefail; C="$1"; OUT="$2"; MIX="$3"; CH="${4:-60}"; SC="${5:-1}"; FPS=30
D="$(dirname "$OUT")/.chunks_$C"; mkdir -p "$D"; B="$D/bundle"; PD=${PUBLIC_DIR:+--public-dir=$PUBLIC_DIR}
rm -rf "$B"; npx remotion bundle --out-dir="$B" $PD --log=error
TOTAL=$(npx remotion compositions "$B" 2>/dev/null | awk -v c="$C" '$1==c{print $4}')
[ -z "$TOTAL" ] && { echo "ERROR: composition $C not found"; exit 1; }
: > "$D/list.txt"; n=$((CH*FPS)); i=0; s=0
while [ $s -lt $TOTAL ]; do e=$((s+n-1)); [ $e -ge $TOTAL ] && e=$((TOTAL-1)); f="$D/part_$(printf %03d $i).mp4"
  if [ ! -s "$f" ]; then echo "$(date +%T) chunk $i: frames $s-$e of $TOTAL"; npx remotion render "$B" "$C" "$D/tmp.mp4" --frames=$s-$e --scale=$SC --concurrency=$(nproc) --crf=23 --muted --log=error; mv "$D/tmp.mp4" "$f"; fi
  echo "file '$(realpath "$f")'" >> "$D/list.txt"; s=$((e+1)); i=$((i+1)); done
ffmpeg -y -v error -f concat -safe 0 -i "$D/list.txt" -i "$MIX" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest "$OUT"
rm -rf "$B"; echo "DONE -> $OUT ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT") s)"
