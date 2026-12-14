# Reproducing the West Gate to Shardbreak film

Use the native review at `?preset=wildshard-coppice-leaves&shardbreak-fixed-proof-shadow` in your ordinary local review server; this is the visual version of the same scene the Journey keyboard mode uses. From this directory:

- Run `node capture-cross-zone-film.mjs <review-url> <frame-dir>` with Playwright and Chromium. This samples 72 actual positions over the native 229 m main-route camera and saves each pixel image and its eye/chapter in a receipt.
- Run `bash pack-cross-zone-film.sh <frame-dir>` with FFmpeg/FFprobe and DejaVu Sans. This makes the labeled 18-second H.264 clip, fully decodes it, and verifies its dimensions and 432 presentation frames. It uses four distinct rendered samples per second, held to 24 fps; it does not interpolate or show actual player input.
- Given your two already-sampled reference sheets and the exact art commit, `python compare-native-reference.py <frame-dir> <reference-sheet-dir> <output-dir> <art-sha>` selects one seeded native image from each tenth of the review. This is a route-only comparison, not a score for the whole zone. Reference media, screenshots and MP4s do not belong in Git.
