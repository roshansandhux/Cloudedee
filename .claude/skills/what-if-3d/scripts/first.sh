#!/usr/bin/env bash
# first.sh PROJECT FROM TO NAME : draws the first and last moment of every shot between two times. Run it before a long render: an error in one frame stops the whole film.
cd "$(dirname "$0")/.."; mapfile -t T < <(node engine/film.js "$1" list 2>/dev/null | awk -v a="$2" -v b="$3" '$1>=a && $1<b {printf "%.4f\n%.4f\n", $1+.0005, $2-.004}')
SHEET="$4" node engine/film.js "$1" sheet "${T[@]}" 2>&1 | grep -v dropped; echo "$4: ${#T[@]} pictures"
