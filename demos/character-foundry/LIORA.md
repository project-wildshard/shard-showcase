# Liora / Bell District runner
An original, adult playable avatar. Art reference: Square Enix’s Tifa portrait and athletic costume imagery, not a licensed character model or texture. The primary study is how side-parted hair frames a direct gaze and a fitted garment takes load across a moving torso. Liora instead wears an ivory plastron and wine leather courier strap over her split field coat.

Editable authoring:
- `liora.mjs`: proportions and fitted rig. `legReach` coordinates hem/boot/foot motion.
- `liora-meridian.mjs`: sculpted midline, paired cheek pads, nasal cartilages, Cupid's bow, lower-lip roll, canthi, authored skin pigment and head-fitting acceleration.
- `liora-groom.mjs`: parametrically fitted central part, two hanging curtain sections and continuous hair mantle.
- `mirror-kit.mjs`: Bell-specific coat front, darts, trim, bell detail. Other Mirror Duelist wearers retain their original ensemble.
- `liora-field.mjs`: constrained mouth/cheek/nose triangulation. The outer boundary reuses the original rig's 62 vertices. Rebuild after changing the cage's projected boundary: run `node export-liora-boundary.mjs /tmp/liora-perimeter.json`, then `python rebuild-lark-face.py /tmp/liora-perimeter.json liora-field.mjs`. Ordinary depth/profile edits do not require triangulation.
- `liora-proof.html`: independent deterministic WebGL camera fixture for the wearing avatar. Run `node --test demos/character-foundry/*.test.mjs` from the checkout to verify the complete geometry and loadout tests.

The central skin is a closed neutral expression, not a speech-shaped mouth rig. The groom is head-driven and has no secondary cloth/hair simulation. No reference game asset was imported.
