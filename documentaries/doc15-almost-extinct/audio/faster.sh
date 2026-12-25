#!/bin/bash
# owner pace rule: every line ×1.08 before timing (trim/*.wav → fast/*.wav)
mkdir -p fast; ls trim/*.wav | xargs -P 4 -I{} sh -c 'ffmpeg -loglevel error -y -i "$1" -af atempo=1.08 -ar 48000 -ac 1 "fast/$(basename "$1")"' _ {}
