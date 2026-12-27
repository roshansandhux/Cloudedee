#!/bin/bash
# Rebuilds the whole film: picture, sound mix, quality check -> out/final.mp4
P="$(cd "$(dirname "$0")" && pwd)"; bash "$P/../../.claude/skills/toi-style/scripts/build.sh" "$P" final
