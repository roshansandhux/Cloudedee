#!/bin/bash
# mix_short.sh <audio dir> <dur> [music dB=-19] – high-cut beds, mix vox+sfx, add music → full_mix.wav
set -e; T="$(cd "$(dirname "$0")" && pwd)"; A=$1; D=$2; DB=${3:--19}; cd "$A"
ffmpeg -loglevel error -y -i sfx.wav -af "lowpass=f=3200:p=2,lowpass=f=3200" sfx_hc.wav
ffmpeg -loglevel error -y -i music.wav -af "lowpass=f=3500:p=2,lowpass=f=3500" music_hc.wav
ffmpeg -loglevel error -y -i vox.wav -i sfx_hc.wav -filter_complex "[0:a]aformat=channel_layouts=stereo,apad=whole_dur=$D[v];[v][1:a]amix=inputs=2:duration=longest:normalize=0" -ar 48000 vox_sfx.wav
bash "$T/add_music.sh" vox_sfx.wav music_hc.wav full_mix.wav $DB > /dev/null
ffmpeg -nostats -i full_mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:|Peak:" | tr -s ' '
