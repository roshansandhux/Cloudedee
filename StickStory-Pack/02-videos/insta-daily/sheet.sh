#!/usr/bin/env bash
# Preview check sheet: sheet.sh <CompositionId> <out.jpg> <t1> <t2> ... (seconds). Renders a 0.4-scale preview once, grabs frames, tiles 4 per row.
set -euo pipefail; C=$1; O=$2; shift 2; E=/home/user/fin-wt/StickStory-Pack/00-setup/engine; TMP=$(mktemp -d)
cd $E && npx remotion render $C $TMP/p.mp4 --scale=0.4 --concurrency=$(nproc) --log=error >/dev/null 2>&1
FF=$(ls /home/user/fin-wt/node_modules/@remotion/compositor-*/ffmpeg | head -1); i=0
for t in "$@"; do "$FF" -v error -y -ss $t -i $TMP/p.mp4 -frames:v 1 $TMP/f$(printf %02d $i).png; i=$((i+1)); done
python3 - "$O" $TMP <<'PY'
import sys,glob
from PIL import Image, ImageDraw
fs=sorted(glob.glob(sys.argv[2]+'/f*.png')); ims=[Image.open(f).convert('RGB') for f in fs]; w,h=ims[0].size; n=4; rows=(len(ims)+n-1)//n
S=Image.new('RGB',(w*n,h*rows),'white')
for i,im in enumerate(ims): S.paste(im,((i%n)*w,(i//n)*h))
S.save(sys.argv[1],quality=85); print('sheet',S.size)
PY
cp $TMP/p.mp4 "${O%.jpg}.preview.mp4"; rm -rf $TMP
