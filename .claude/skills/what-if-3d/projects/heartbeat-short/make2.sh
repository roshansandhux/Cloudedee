#!/usr/bin/env bash
# like make.sh, but draws only the places named here (the others are finished)
cd "$(dirname "$0")/../.."; export TALL=1 THREADS=4; P=$PWD/projects/heartbeat-short; O=$P/out; B=/opt/tools/blender/bin/python
{ $B engine/plates.py $P "$@" 2>&1 | grep --line-buffered -E "done|kept|Error|line [0-9]"; $B engine/fly.py $P mF 2>&1 | grep --line-buffered -E "done|kept|Error|line [0-9]"; } >> $O/plates.log
bash scripts/build.sh projects/heartbeat-short picture > $O/picture.log 2>&1 && bash scripts/build.sh projects/heartbeat-short sound > $O/sound.log 2>&1; echo END >> $O/sound.log
