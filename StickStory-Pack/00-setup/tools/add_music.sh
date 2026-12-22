#!/usr/bin/env bash
# usage: add_music.sh <voice+sfx mix.wav> <music loop.wav> <out.wav> [music_db=-24] [lufs=-16]
# Loops the music under the mix, ducks it whenever someone speaks (sidechain), fades in/out, then loudness-normalises (default -16 LUFS).
set -e; IN="$1"; MUS="$2"; OUT="$3"; DB="${4:--9}"; LUFS="${5:--16}"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
ffmpeg -v error -y -i "$IN" -stream_loop -1 -i "$MUS" -filter_complex \
 "[1:a]atrim=0:$D,volume=${DB}dB,afade=t=in:d=2,afade=t=out:st=$(python3 -c "print(max(0,$D-3))"):d=3[m];[0:a]asplit=2[v][sc];[m][sc]sidechaincompress=threshold=0.08:ratio=2.5:attack=30:release=500[md];[v][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I=${LUFS}:TP=-1.5:LRA=11" \
 -ar 48000 "$OUT" && echo "music mix -> $OUT"
