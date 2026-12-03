# STATUS: paycheck-48h ("Your Paycheck Died in 48 Hours", Finn Sticks, 3:00 original short)
Stages 1-4: replaced by the viewer's own brief (fiction; math checked; length fixed at 3:00).
Current stage: **Stage 8 - Video delivered** -> next: Stage 9 (3 thumbnails) when the viewer says "next".
Decisions: voice am_michael · friend "Jules" · synthesized score (27.5 s -> cuts at the $79 reveal, 104.2 s) · laugh = murmur swell (viewer may supply laugh.wav)
Files:
- code: 00-setup/engine/src/videos/paycheck-48h/ (finn.tsx rig, kit.tsx UI, plates.tsx, props.tsx, Paycheck.tsx; composition "Paycheck")
- audio: 00-setup/tools/paycheck_audio.py -> public/paycheck-48h/mix.wav (regenerate: python3 paycheck_audio.py <vo dir> raw.wav, then 2-pass loudnorm -16)
- exports: 99-exports/paycheck-48h.mp4, voiceover-trimmed.mp3, paycheck-48h-credits.txt
VO placement: L1 12.0 s · L2 47.0 s · L3 105.2 s · L4 124.0 s
