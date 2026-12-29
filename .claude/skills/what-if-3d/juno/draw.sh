#!/usr/bin/env bash
# draw.sh PROJECT [draft] [ID,ID,...] : draws all camera positions with 4 programs at the same time. Finished pictures are kept, so run it again after a stop.
P="$(cd "$1" && pwd)"; M="$2"; cd "$(dirname "$0")"; B=/opt/tools/blender/bin/python; N=${JOBS:-4}
IDS=${3:-$(grep -hoE "^ '[a-z0-9_]+': dict" "$P"/setups*.py | cut -d"'" -f2 | tr '\n' ' ')}; IDS=${IDS//,/ }; mkdir -p "$P/layers"
$B stage3d.py "$P" list >/dev/null 2>&1; python3 need.py "$P" || exit 1
printf '%s\n' $IDS | THREADS=1 xargs -P "$N" -I{} sh -c "$B stage3d.py '$P' {} $M 2>&1 | grep --line-buffered -E 'done|kept|ERROR|Error|line [0-9]'"
