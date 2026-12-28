#!/usr/bin/env bash
# setup.sh           : says what is missing, installs nothing
# setup.sh --install : installs what is missing (ask the user first)
cd "$(dirname "$0")/.."; I="${1:-}"; B="${BLENDER_PY:-/opt/tools/blender/bin/python}"; M="$HOME/.cache/what-if-3d"; X=sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8; miss=0
need(){ if eval "$2" >/dev/null 2>&1; then echo "ok       $1"; elif [ "$I" = --install ]; then echo "install  $1"; eval "$3" || { echo "FAILED   $1"; miss=1; }; else echo "MISSING  $1"; miss=1; fi; }
need ffmpeg "command -v ffmpeg" "false"
need "drawing library" "node -e \"require('./engine/canvas.js')\"" "npm install --no-audit --no-fund"
need "Blender (about 400 MB)" "$B -c 'import bpy'" "python3 -m venv /opt/tools/blender && /opt/tools/blender/bin/pip install -q bpy==5.3.1"
need "python parts" "python3 -c 'import numpy,scipy,soundfile,sherpa_onnx'" "python3 -m pip install -q --break-system-packages numpy scipy soundfile sherpa-onnx"
need "speech model (490 MB)" "[ -d ~/.cache/inkorama/$X ] || [ -d $M/$X ]" "mkdir -p $M && curl -fL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/$X.tar.bz2 | tar xj -C $M"
exit $miss
