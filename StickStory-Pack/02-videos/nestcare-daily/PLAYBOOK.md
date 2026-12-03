# MyNestCare Instagram – daily playbook (owner order 2026-12-02)

**Every day: 2 Reels + 2 image posts for the MyNestCare (baby app) Instagram, AUTO-published at 8:00 AM Toronto, no permission needed.**
Separate brand from Finnomics: **no Finn, no Finnomics badge, no finance topics, no Finnomics music cues reused as-is.** Read BRIEF.md first.
Tasks: BUILD ~5:51 AM Toronto (after the Finnomics build), PUBLISH ~7:58 AM Toronto:
`python3 /home/user/fin-wt/StickStory-Pack/02-videos/insta-daily/publish.py <date> --brand nestcare`
(it refuses to post unless the connected account is the MyNestCare one).

## 0. Health check
- `composio execute INSTAGRAM_GET_USER_INFO --account mynestcare -d '{}'` must succeed. If not connected: still build, then tell the
  owner "MyNestCare Instagram isn't connected yet – open the Composio link" (never post to another account).
- Record the username in BRIEF.md + publish.py BRANDS['nestcare']['username'] the first time it works (locks the account).

## 1. Topics (ledger-nestcare.json – never repeat)
Practical, evidence-based baby/parent topics: newborn sleep basics, safe sleep (AAP "ABCs": Alone, on Back, in a Crib), tummy time,
burping, swaddling basics, diaper bag checklist, crying/soothing ideas (5 S's – Harvey Karp), feeding cues, room temperature, bath time,
car-seat basics, milestones (CDC "Learn the Signs. Act Early."), parent self-care, partner tips, newborn myths, first-week checklists.
- **Medical safety rules:** only well-established guidance from AAP / CDC / WHO / NHS (name the source in script header + caption);
  no diagnosing, no medicine doses, no "cures", no scaring. Always end health content with "every baby is different – ask your
  pediatrician". Caption disclaimer: "ℹ️ General info, not medical advice – always check with your pediatrician."
- Never claim an app feature that isn't listed in BRIEF.md.

## 2. Reels (×2), 30–45 s, 1080×1920 – creator-reel-script structure
HOOK (≤ 8 words, from frame 0 with insta-kit `Hook`) · CLARIFY · PROOF (2–3 real facts/steps) · TWIST · CTA.
**CTA (last line, always):** ask to download the app via the link in bio, e.g. "Want this a little easier? Download MyNestCare – the link's
in our bio!" (vary daily). End card: "📲 DOWNLOAD MYNESTCARE – link in bio" (brand colours, no Finn).
- Cast: code-drawn rig2 characters – a parent (vary: mom, dad, two dads/moms, grandparent) + a baby prop; NEW looks per Reel.
  Voices offline Kokoro (no ElevenLabs): parent af_heart / af_bella / am_adam / am_michael; never a child voice for adults.
- Sets: nursery at night, kitchen at 3 a.m., park stroller, car-seat close-up, bath time, pediatrician waiting room … vary daily.
- Same tools as Finnomics: `../insta-daily/build_audio.py`, `sheet.sh`, `finalize_video.sh`; code in `src/videos/nest-rNNN/`.

## 3. Image posts (×2), 1080×1350 – vary layout (checklist, myth vs fact, 3 steps, do/don't, cute infographic). Headline = hook.
Footer: "📲 Download MyNestCare – link in bio". Code in `src/videos/nest-pNNN/`.

## 4. Captions
```
<hook line + 1–2 emojis>

<2–3 sentences: the tips/facts, source when it's health guidance>

📲 Download the MyNestCare app – link in bio 🔗
ℹ️ General info, not medical advice – always check with your pediatrician.
#mynestcare #newparents #babytips … (10 hashtags)
```

## 5. Queue
`/home/user/Cloudedee/deliverables/nestcare/queue/<YYYY-MM-DD>/manifest.json` (same format as Finnomics), order reel, post, reel, post.
`publish.py <date> --brand nestcare --dry-run` must pass. Commit code + ledger, push to claude/gracious-ride-e4ip81.
