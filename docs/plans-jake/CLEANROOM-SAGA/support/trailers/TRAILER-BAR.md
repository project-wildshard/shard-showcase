# The trailer bar: what a 10/10 30 s room trailer is

> Written by: Claude

The bar for the eight new room trailers (A55). Jake, 2026-12-18:

> "each trailer must be 10/10 on polish of the trailer itself"
> "showcase the world & gameplay and all the cool shit"
> "it should be a 'wow you made this with a three shot wow' kind of trailer"

and what he called sloppy in the old cuts: *"like the main character is
facing the wrong way"*, *"or it just makes bad clips and stuff"*.

A trailer passes when **`review.mjs` passes (B1-B6) and a blind
reviewer scores it 8/10 or better**. The reviewer did not make the cut,
and reads its shot strips against B7-B30. Jake, 2026-12-18: *"let the
blind review finish at 8/10 kek. 10/10 is a bit silly right."* The
reviewer still lists every failed line, with its fix. A cut at 8/10
ships with its leftovers noted, not fixed.

## The format (machine: `review.mjs`)

- **B1** 1920x1080, 30 fps, yuv420p, H.264 High, 30.0 s, `+faststart`.
- **B2** Video at about 10 Mbps (7 at least), so water, foam,
  particles and fast moves never block. About 40 MB (Jake, 2026-12-18:
  "~10 Mbps, ~40 MB").
- **B3** Sound mastered to -14 LUFS (+/- 1.5), true peak at -1 dBTP or
  lower, with no drop-out before the last half second.
- **B4** Frame 0 is the cover: a full, bright, busy picture. No fade
  from black, no title over it, no splash rings, no mist wash.
- **B5** No black, white or flat frame anywhere, the card included.
- **B6** No still picture before the card (freeze over 0.5 s), and
  no shot under 0.4 s or over 4.2 s. A lightning flash the detector
  reads as a cut is allowed only if its strip shows it is lightning.

## The hero (Jake's first complaint)

- **B7 The hero faces the right way.** When the hero is the subject
  and standing, fighting or posing, the camera sees the face: front
  or three-quarter, never the back of the head. When the hero moves,
  the body faces the way it moves and the camera *leads* (in front,
  looking back) or *flanks* (from the side), not chases. At most **one**
  shot from behind, and only on purpose: the hero walking into a
  vista, the vista being the subject.
- **B8 No moonwalking.** Feet match the ground speed; no sliding,
  running in place, running into walls, or turning on the spot in a
  frame.
- **B9 The hero is staged, not dropped in.** Feet on the ground (no
  floating or sinking), not clipping through props, foes or water,
  weapon in hand when fighting, in a pose that reads in one glance.

## No bad clips (Jake's second complaint)

- **B10** Every shot reads in under a second: one clear subject and
  one clear action. If a still frame of it doesn't say what is
  happening, it is cut.
- **B11** Nothing happens off screen: a swing hits a foe in frame, a
  foe reacts, the hit lands with a flash or a spark. No swinging at
  air, no foes idling or T-posing while the hero fights them.
- **B12** No HUD in the world: no health bars over foes, target or
  selection rings, prompt bubbles, damage numbers, debug lines,
  waypoint markers or quest arrows. (Glows that are part of the game's
  effects, like a skill's own burst, are fine.)
- **B13** The camera never clips into terrain, water surfaces, walls
  or props, and never cuts a near object with the near plane.
- **B14** No pop-in, no missing textures, no z-fighting, no holes in
  the world, no edge of the map, no skybox seams in frame.
- **B15** No empty frames: no shot of open water, sky or fog with
  nothing in it, no underwater blue with nothing to see.
- **B16** Every shot is new: no shot repeats a place, angle or
  action already used, unless the second one pays it off (a before and
  after).

## The camera

- **B17** Every shot moves on purpose: a dolly, crane, orbit,
  push-in, pull-back or tracking move, eased in and out, steady. No
  jitter, no handheld wobble unless a hit shake, no game-camera
  snapping mid-shot.
- **B18** Composition: the subject on a third or dead centre on
  purpose, the horizon level (unless a deliberate roll), headroom
  kept, nothing important under the card's text band.
- **B19** Motion flows across cuts: a move that ends going left is
  not cut to one going hard right without a reason; speeds match or
  step up on the beat.
- **B20** Light is at its best for each place: golden hours and lit
  nights where the room has them, never a muddy, dark or flat-grey
  shot (unless the zone *is* fog, and then the fog has a subject).

## The edit

- **B21** **Shape.** 0-8 s *the world*: 3-4 big establishing moves,
  each a different place, the biggest first. 8 s: a riser into a hit.
  8-20 s *the play*: traversal, mounts, vehicles, skills, fights and
  the room's signature mechanics, 1-2 s cuts on the beat. 20-26 s
  *the spectacle*: the boss, the biggest set piece, one heroic hero
  shot. 26-30 s: the title card on a moving vista, held to the end.
- **B22** Every cut lands on a beat of the score; impacts, landings
  and explosions land *on* the beat, not between.
- **B23** Cut on action: a shot enters mid-motion and leaves before
  its motion dies. No shot starts from standing still or ends after
  the action is done.
- **B24** At most three lines of super text (besides the card), each
  under six words, in the room's own title type, never over a face or
  the action.
- **B25** The card is the room's title over a living picture of the
  room, readable, and centred inside a safe area.

## The wow (Jake's third ask)

- **B26** It shows **everything the room is proud of**: its
  signature places, every mount and vehicle, its traversal tricks,
  its weather and time of day, its best fights and its boss. The lane
  lists them first (`docs/media/trailer/TRAILER-30.md`) and the cut
  covers at least 80% of the list.
- **B27** It shows **how much game there is**. Jake, 2026-12-18:
  *"the cut should aim 'wow you were able to build this with only
  three prompts'"*, and *"nothing about three.js ... but 'wow this runs
  in the browser' is fine too"*. Each room was made from a few
  prompts. So the cut shows breadth: many places, systems, mounts,
  foes and set pieces, never one thing twice. It shows finish too: a
  sunset, a lit night, a storm, water and particles at their best,
  many things moving at once, a long view of the whole zone. It never
  looks like a tech demo of one feature, and it names no engine.
- **B28** The pace builds: the last ten seconds are faster and bigger
  than the first ten.

## The sound

- **B29** The game's own score and effects, arranged as a trailer:
  the score's mood changes follow the acts, effects land on their
  pictures (a sword sound on a sword cut, a splash on a splash).
- **B30** A sound-design layer under it (`polish.mjs`): a boom on the
  first frame and on the act change, a riser into the 8 s hit, whooshes
  on fast moves, hits on the big impacts, and a sting under the card.
  Never louder than the game.

## How a reviewer scores it

Open `review.mjs`'s `report.json` (all B1-B6 must pass), then the strips
`shot-NN-<t>s.jpg` one by one, then `sheet.jpg` (four frames a second,
in order) for motion, facing and flow, and pull any frame in doubt at
full size (`ffmpeg -ss <t> -i <cut> -frames:v 1 x.jpg`). Write a table,
one row per line B1-B30, with pass or fail, and for each fail the second
it happens and what to change. The cut passes at a score of 8/10 or
better.

## What the score means (anchors)

Score the cut as a viewer would on a first watch, then check it against
the lines. Every reviewer uses these anchors, so a cut's score moves
only when the cut does.

- **10:** a big-studio launch trailer. Nothing to fix.
- **8 (the pass mark):** a polished indie launch trailer you'd post
  without a second thought. Every shot reads at once, the hero faces
  the right way, every fight connects, there are no glaring artefacts,
  and the sound holds up. Nits are fine: a cropped tail, one quieter
  shot, a place seen only in the background, a cut a few frames off a
  weak beat.
- **6:** good footage, but a viewer notices several sloppy clips: the
  hero's back mid-fight, a hit at nothing, a still shot of nothing
  happening.
- **4:** mostly gameplay captures: small, still, locked-off figures.

**Split the fails.** List each **glaring** fail (one a first-time
viewer would notice) apart from the **nits** (ones only frame-stepping
finds). Glaring fails keep a cut under 8; nits alone never do. Name
the fixes that would lift the cut to 8, glaring first.
