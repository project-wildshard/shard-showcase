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

Cut 2, the same day, after Jake: *"I need to see that there is CONTENT,
DISCOVERY, ACTION, BOSSES, STUFF TO DO. I want to enter this world."*
Act 2 now gives each room something to do before its fight, every
finale flash is a boss, the open is a boom and push-in on Driftwood's
sea, and the end holds the title-card grid bright instead of fading.
A booms, risers and whooshes layer made from sines and noise, plus a
compressor, low end, width and a limiter, takes it to -12 LUFS. A
light contrast and saturation grade lifts the paler rooms (Sky Reach's
haze, Pine Hollow's fog).

Cut 3 (CM14), the same day: Brasscap's own trailer landed, so its
still panels gave way to its footage (the town under the mesa, the
train, the revolvers, the gatling, the bone-wyrm queen) with its own
sound and title card, and the still-panel code went. Every shot in the
trailer is now game footage from the nine rooms' own trailers.
