#!/usr/bin/env bash
# full build: sounds -> picture (4 workers) -> mix (own short music fades) -> join and check. About 1 hour (60 fps).
cd "$(dirname "$0")" && S=../../.claude/skills/toi-style && { [ -f vo.wav ] || ffmpeg -v error -i vo.mp3 -ar 48000 -ac 1 vo.wav; } && mkdir -p out && python3 cues.py \
 && node $S/engine/render.js "$PWD" video && python3 $S/scripts/mix.py "$PWD" && python3 $S/scripts/merge.py "$PWD/out/what-if-your-mood-controlled-the-weather-full.mp4" "$PWD" --crf 19 --no-mix
