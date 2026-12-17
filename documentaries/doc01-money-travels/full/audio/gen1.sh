#!/bin/bash
id="$1"; text="$2"
[ -s "lines/$id.mp3" ] && exit 0
for k in 1 2 3; do python3 edge_tts_ca.py "$text" "lines/$id.mp3" en-US-ChristopherNeural "-2%" "-2Hz" 2>/dev/null && [ -s "lines/$id.mp3" ] && exit 0; sleep 2; done
echo "FAIL $id"
