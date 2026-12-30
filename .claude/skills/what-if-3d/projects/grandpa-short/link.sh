#!/usr/bin/env bash
# puts links to the finished pictures of older films into out/plates, so they are not drawn again
cd "$(dirname "$0")"; mkdir -p out/plates; node -e "const p=require('./plates.js');for(const n in p)if(p[n].reuse)console.log(p[n].reuse,n)" | while read -r f n; do for x in "../$f/out/plates/$n" ../$f/out/plates/$n.*; do [ -e "$x" ] && ln -sfn "../../$x" "out/plates/$(basename "$x")" || true; done; done
