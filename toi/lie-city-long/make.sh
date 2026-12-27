#!/usr/bin/env bash
# full build: sounds -> picture (4 workers) -> mix -> quality check. About 25-30 min.
cd "$(dirname "$0")" && python3 cues.py && bash ../../.claude/skills/toi-style/scripts/build.sh "$PWD" every-lie-makes-you-taller-full
