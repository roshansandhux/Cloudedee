#!/usr/bin/env bash
# the whole Short: places -> pictures -> sound -> out/final.mp4 (restore vo.wav first: ffmpeg -i voice.mp3 -ac 1 -ar 48000 vo.wav)
cd "$(dirname "$0")/../.."; export TALL=1 JOBS=${JOBS:-1} THREADS=${THREADS:-4}; O=projects/heartbeat-short/out; mkdir -p $O
bash scripts/build.sh projects/heartbeat-short plates > $O/plates.log 2>&1 && bash scripts/build.sh projects/heartbeat-short picture > $O/picture.log 2>&1 && bash scripts/build.sh projects/heartbeat-short sound > $O/sound.log 2>&1; echo END >> $O/sound.log
