#!/usr/bin/env bash
# full build: sounds -> picture (4 workers) -> mix -> quality check. About 25-30 min.
cd "$(dirname "$0")" && { [ -f vo.wav ] || ffmpeg -v error -i vo.mp3 -ar 48000 -ac 1 vo.wav; } && python3 cues.py && bash ../../.claude/skills/toi-style/scripts/build.sh "$PWD" every-lie-makes-you-taller-full
