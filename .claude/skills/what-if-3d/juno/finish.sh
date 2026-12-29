#!/usr/bin/env bash
# finish.sh PROJECT OUT.mp4 [draft] : makes the missing cuts with 4 programs, joins them, adds voice, sounds and music (STOP=line in front = only up to there)
set -e; H="$(cd "$(dirname "$0")" && pwd)"; O="$(realpath -m "$2")"; cd "$1"; M="$3"; D=out/$([ "$M" = draft ] && echo draft || echo cuts); mkdir -p "$D"
seq 0 3 | xargs -P 4 -I{} python3 "$H/film3d.py" . video {}/4 $M
N=$(python3 "$H/film3d.py" . list | tail -1 | cut -d' ' -f1); for i in $(seq 0 $((N - 1))); do f=$(printf '%04d.mp4' $i); [ -f "$D/$f" ] || { echo "missing $f"; exit 1; }; echo "file '$f'"; done > "$D/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$D/list.txt" -c copy out/picture.mp4
python3 cues.py .; python3 "$H/../scripts/sound.py" .; ffmpeg -v error -y -i out/picture.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$O"
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate,duration -of csv=p=0 "$O"; ls -lh "$O" | awk '{print $5}'
