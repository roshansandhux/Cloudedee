#!/usr/bin/env bash
# build.sh PROJECT [plates|picture|sound|all] : 3D pictures -> film -> sound -> out/final.mp4. Run it again after a stop: finished pictures are kept.
set -euo pipefail; DRAFT=${DRAFT:-}; P="$(cd "$1" && pwd)"; W="${2:-all}"; cd "$(dirname "$0")/.."; B="${BLENDER_PY:-/opt/tools/blender/bin/python}"; N="${JOBS:-2}"; export THREADS="${THREADS:-$(( $(nproc) / N ))}"
if [ "$W" = plates ] || [ "$W" = all ]; then node engine/film.js "$P" plates
  mapfile -t S < <(python3 -c "import json;[print(k) for k,v in json.load(open('$P/out/plates.json')).items() if not v.get('live') and not v.get('fly')]"); mapfile -t L < <(python3 -c "import json;[print(k) for k,v in json.load(open('$P/out/plates.json')).items() if v.get('live')]"); mapfile -t Y < <(python3 -c "import json;[print(k) for k,v in json.load(open('$P/out/plates.json')).items() if v.get('fly')]"); pids=()
  for j in $(seq 0 $((N-1))); do ( set +e; mine=(); for i in "${!S[@]}"; do [ $((i % N)) = "$j" ] && mine+=("${S[$i]}"); done; [ ${#mine[@]} -gt 0 ] && "$B" engine/plates.py "$P" "${mine[@]}" $DRAFT 2>&1 | grep --line-buffered -E "done|kept|Error|line [0-9]"; mine=(); for i in "${!Y[@]}"; do [ $((i % N)) = "$j" ] && mine+=("${Y[$i]}"); done; [ ${#mine[@]} -gt 0 ] && "$B" engine/fly.py "$P" "${mine[@]}" $DRAFT 2>&1 | grep --line-buffered -E "done|kept|Error|line [0-9]"; for l in "${L[@]}"; do PART="$j/$N" "$B" engine/plates.py "$P" "$l" 2>&1 | grep -E "done|kept|Error|line [0-9]"; done; exit 0 ) & pids+=($!); done; wait "${pids[@]}"
fi
if [ "$W" = picture ] || [ "$W" = all ]; then python3 engine/sharp.py "$P"; node engine/film.js "$P" video; fi
if [ "$W" = sound ] || [ "$W" = all ]; then python3 scripts/sound.py "$P"; fi
