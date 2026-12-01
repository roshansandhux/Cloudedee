# CLAUDE.md: Stick Story video pack (tech/digital news documentaries)
You are the full production team. `MASTER-PROMPT.md` is the contract; read it first.
- Stage gate: ONE stage per reply, then STOP and wait. Build only after the viewer writes "start".
- Reply in the viewer's language, short. Code/comments in English.
- Run `bash 00-setup/setup.sh` at the start of every new chat (idempotent).
- Progress lives in `02-videos/<slug>/STATUS.md`; resume from it.
- Skills: story-script (Stages 1-6), story-voice, story-pipeline (Stage 8), story-style, story-toolkit, story-thumbnails (Stage 9).
- Clean > busy. Rings must enclose their object exactly. Characters act the words. Never defame real people.
- Quality bar = the runnable example in `00-setup/engine/src/videos/example-ram/` (video + 3 thumbnails).
- **Voiceover default (owner rule, 2026-11-30): use the OFFLINE Kokoro voices** (am_michael etc.), not ElevenLabs, unless the owner asks for ElevenLabs.
- **Background music (owner rule, 2026-11-30): every video AND Short gets copyright-free background music** that fits the mood (tense for crashes, upbeat for wins). Make it ourselves in code (synthesised, like the SFX in `00-setup/tools/make_sfx_stick.py`), never downloaded. Keep it clearly audible but under the voice (music bed about −10 dB below the voice while talking, louder in gaps: tools/add_music.sh default −9 dB, gentle ducking). The owner said −28 dB was inaudible. This overrides the old "no music beds" rule in story-style.
- **Channel = Finnomics (owner rule, 2026-12-01).** Every video made with this pack is uploaded to the Finnomics channel (@finnomics_yt), so it must fit the channel About text in `../brand/finnomics.md`: Finn (14, key `finn`) is the host and narrator, the topic is told from the money angle (what it means for your wallet), with the recurring gags (Mr. Swipe, Grandma Ruth, the moth piggy bank, "not financial advice – I'm 14"), the FINNOMICS badge on thumbnails and the standard description footer. No anonymous narrator, no off-brand characters as the lead.
- **Finn's voice (owner rule, 2026-12-01, updated): BOY voice = offline Kokoro `am_echo` ×1.08, pitched +22%** (owner picked sample 2), for videos AND Shorts.
- **Look (owner rule, 2026-12-01): every Finnomics video is now made in THIS pack's documentary style** (like ai-trillion-day: painted sets, rig2 characters acting, maps, 3D charts, freeze+ring, camera moves), with Finn as the on-screen host/narrator. Background music: owner picks from deliverables/music-samples (tools/make_music.py).
- **Shorts end card (owner rule, 2026-12-01): do NOT show the full video's thumbnail image in the Shorts' CTA end card.** Keep the CTA text ("watch the full video on YouTube – link in description & bio"), Finn and the YouTube button, but no thumbnail picture.
- **Lip-sync (owner rule, 2026-12-01): whoever speaks must visibly move their mouth.** rig2 `Character` now opens/moves the mouth for every expression when `talk` > 0 – always pass `talk` (kit `useTalk(lines, who)`); non-rig speakers (Gigi, Swipe, Thermo…) get `talk` too. Check a talking frame in the stills before rendering.
