# AutoClip in this repo (zero API key mode)

- Use it only to cut vertical clips out of OUR OWN finished episodes.
- Timing comes from our script, not from AI: `npm run srt -- <ep>` writes `out/<ep>.srt`.
- Commands (cloud container):
  ```
  export AUTOCLIP_DATA_DIR=$PWD/out/autoclip-data
  .tools/autoclip-venv/bin/autoclip ingest out/<ep>.mp4 --srt out/<ep>.srt --name "<ep>"
  .tools/autoclip-venv/bin/autoclip render <project_id> --plan out/<ep>-shorts-plan.json --no-subtitles --portrait-layout blur --no-kits
  ```
- Always `--no-subtitles` for Finn Sticks (owner: no captions). No AI covers, no AI images, no stock music.
- Hand-made Remotion Shorts (`src/shorts.ts`) stay the first choice for polished Shorts; AutoClip is the fast cutter.
