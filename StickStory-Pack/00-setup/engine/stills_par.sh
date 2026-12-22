#!/bin/bash
# stills_par.sh <outdir> <scale> "<frames,comma>" : bundle once, 3 workers
SP=/tmp/claude-0/-home-user-Cloudedee/d91e512d-4e5a-51f5-a72a-f96c00abfa89/scratchpad
rm -rf /tmp/remotion-webpack-bundle-*; rm -rf $1; mkdir -p $1
PUBLIC_DIR=$SP/empty STILL_W=4 node stills_par.mjs Doc11Full $1 "$3" $2 2>&1 | grep -v "404\|mismatch" | tail -4
