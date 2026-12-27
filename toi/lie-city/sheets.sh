#!/bin/bash
cd "$(dirname "$0")"; for r in "0 9" "9 18" "18 27" "27 35"; do timeout 200 node sheet.js ${1:-3} $r & done; wait
