#!/usr/bin/env bash
# Make a rendered Reel Instagram-safe: H.264 High yuv420p (NOT yuvj420p – Instagram rejects it), BT.709, 30 fps,
# AAC 48 kHz, audio loudness -14 LUFS / -1.5 dBTP, faststart.  Usage: finalize_video.sh in.mp4 out.mp4
set -euo pipefail
FF=$(ls /home/user/fin-wt/node_modules/@remotion/compositor-*/ffmpeg 2>/dev/null | head -1); [ -n "$FF" ] || FF=ffmpeg
"$FF" -v error -y -i "$1" -c:v libx264 -profile:v high -level 4.0 -pix_fmt yuv420p -color_range tv -colorspace bt709 \
  -color_primaries bt709 -color_trc bt709 -crf 19 -preset medium -r 30 -g 60 \
  -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 160k -ar 48000 -movflags +faststart "$2"
echo "finalized -> $2"
