#!/bin/bash
# chk.sh : list the shots and how long they are
node ../../engine/film.js . list > out/list.txt 2>out/err.txt || { grep -m1 -E "Error" out/err.txt; exit 1; }
awk '{d=$2-$1; n++; if(d>3.2) l=l sprintf("%s %.1fs %s\n",$1,d,$3); if(d<.35) s=s sprintf("short %s %.2f %s\n",$1,d,$3)} END{print n,"shots"; printf "%s%s",l,s}' out/list.txt
