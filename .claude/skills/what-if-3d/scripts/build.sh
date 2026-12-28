#!/usr/bin/env bash
# build.sh PROJECT [plates|picture|sound|all] : 3D pictures -> film -> sound -> out/final.mp4. Run it again after a stop: finished pictures are kept.
set -euo pipefail; P="$(cd "$1" && pwd)"; W="${2:-all}"; cd "$(dirname "$0")/.."; B="${BLENDER_PY:-/opt/tools/blender/bin/python}"; N="${JOBS:-2}"; export THREADS="${THREADS:-$(( $(nproc) / N ))}"
if [ "$W" = plates ] || [ "$W" = all ]; then node engine/film.js "$P" plates
  mapfile -t S < <(python3 -c "import json;[print(k) for k,v in json.load(open('$P/out/plates.json')).items() if not v.get('live')]"); mapfile -t L < <(python3 -c "import json;[print(k) for k,v in json.load(open('$P/out/plates.json')).items() if v.get('live')]"); pids=()
  for j in $(seq 0 $((N-1))); do ( set +e; mine=(); for i in "${!S[@]}"; do [ $((i % N)) = "$j" ] && mine+=("${S[$i]}"); done; [ ${#mine[@]} -gt 0 ] && "$B" engine/plates.py "$P" "${mine[@]}" 2>&1 | grep -E "done|kept|Error|line [0-9]"; for l in "${L[@]}"; do PART="$j/$N" "$B" engine/plates.py "$P" "$l" 2>&1 | grep -E "done|kept|Error|line [0-9]"; done; exit 0 ) & pids+=($!); done; wait "${pids[@]}"
fi
if [ "$W" = picture ] || [ "$W" = all ]; then node engine/film.js "$P" video; fi
if [ "$W" = sound ] || [ "$W" = all ]; then python3 scripts/sound.py "$P"; fi
