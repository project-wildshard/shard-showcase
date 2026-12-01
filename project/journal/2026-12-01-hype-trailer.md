# 2026-12-01: the nine-room hype trailer (CM13)

Jake asked for one 45 s hype trailer cut from all nine clean rooms'
trailers. `src/scripts/hype-trailer/cut.mjs` is a plain ffmpeg edit, no
new shooting. Two things learned on the way:

- The rooms mix their trailers at different levels: Nine Dragon's runs
  about 10 dB under the others until its last six seconds. Each sound
  piece is measured and matched to -15 LUFS before the final -14 LUFS
  pass, or that room's fight sounded half as loud.
- Sky Reach's score has a 1.4 s near-silence at 5.5 s (a swell into its
  flight theme), so it can't sit under a run of fast vistas; Cratefall's
  150 bpm score from its first downbeat (2.4 s) is steady and puts the
  1.2 s vista cuts on its beat. Its own flash montage and card then end
  the cut, so the finale's flashes land on its 0.4 s beat.

Brasscap had no trailer yet (CM9 was still shooting), so its shots are
its HUD-free golden frames, three portrait panels sliding in. Swap in
real footage when `brasscap-30s.mp4` lands.
