# How Houses Are Built in Canada – STATUS
- Script, voice (Kokoro bm_lewis), timing, 3D scenes, sound mix: DONE
- YouTube package (titles, storyboard, description, keywords, thumbnail concept, sources): youtube.md
- Final render: DONE 99-exports/house-build-canada.mp4 (2:41, −16 LUFS)
- Remake (realistic 3D + exploded views, no captions): composition HouseBuildReal
  (src/videos/house-build/HouseBuildReal.tsx + realkit/realsite/realwall.tsx), audio mix-real.wav
  (00-setup/tools/housebuild_real_audio.py, loudnorm −16 LUFS). QA stills checked and fixed.
  Render: 300-frame chunks in 99-exports/.chunks_HouseBuildReal → 99-exports/house-build-canada-remake.mp4
- Remake render: DONE 99-exports/house-build-canada-remake.mp4 (2:41, 4830 frames, −16.1 LUFS, no captions).
  Fade bug (material stuck opaque when opacity drops mid-chunk) fixed in realkit/realwall; ranges
  3520-3545, 3805-3899, 4055-4080, 4520-4799 re-rendered into .chunks_HouseBuildReal/fix and spliced
  (frame-exact concat + one x264 encode, crf 17).
