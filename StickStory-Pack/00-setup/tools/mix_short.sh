#!/bin/bash
# mix_short.sh <audio dir> <dur> [music dB=-19] [lufs: -14 for Shorts < 3 min, else -16] – Shorts are louder than long videos (owner 2026-12-22); high-cut beds, mix vox+sfx, add music → full_mix.wav
set -e; T="$(cd "$(dirname "$0")" && pwd)"; A=$1; D=$2; DB=${3:--19}; LUFS=${4:-$(python3 -c "print(-14 if float('$D')<180 else -16)")}; cd "$A"
ffmpeg -loglevel error -y -i sfx.wav -af "lowpass=f=3200:p=2,lowpass=f=3200" sfx_hc.wav
ffmpeg -loglevel error -y -i music.wav -af "lowpass=f=3500:p=2,lowpass=f=3500" music_hc.wav
python3 "$T/check_chirp.py" sfx_hc.wav music_hc.wav  # owner rule: nothing that sounds like birds
ffmpeg -loglevel error -y -i vox.wav -i sfx_hc.wav -filter_complex "[0:a]aformat=channel_layouts=stereo,apad=whole_dur=$D[v];[v][1:a]amix=inputs=2:duration=longest:normalize=0" -ar 48000 vox_sfx.wav
bash "$T/add_music.sh" vox_sfx.wav music_hc.wav full_mix.wav $DB $LUFS > /dev/null
ffmpeg -nostats -i full_mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:|Peak:" | tr -s ' '
