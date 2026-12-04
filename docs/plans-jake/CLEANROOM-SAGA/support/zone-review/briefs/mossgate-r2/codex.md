# Mossgate Hollow, round 2 builder brief

> Author tag `codex`. Draft for the 2026-12-04 round 2 review.

- **Reviewed build** `f985a3c184e6699efa2c40c6e977d073d5cd7f16`.
  [Merged review](../../cleanroom-mossgate-r2/REVIEW.md)
- **Overall 7.07.** Graphics 7.17, world and content 7.33, MMO 7.25,
  animation 6.88, UI 7.10, polish 6.67.
- **Weakest categories** Polish 6.67 and animation 6.88. Within world
  and MMO, clean traversal (5) and combat fairness (6) cost the most.

## Fix first

Start with these checks on the current build. The review has no scores
of 0–2. Keep any repair that already passes and apply the check again
after related changes.

- **Seal the well-house bypass.** A level-1 hero walking along the
  south wall near the east corner can fall past Wren's bar into the
  level 18–20 Long Stair. Close off the exposed cut with continuous
  ground or a solid yard wall. From a fresh save, walk, jump and roll
  into the cut from the south and east and approach the barred door.
  All attempts stay safely in the Hollow. When the stair opens, walk
  in and out through the door and follow the arrow round its walls.
- **Keep the main chapter tracked.** Accepting a side quest near Granny
  Teasel can leave Fennick unmarked. Accept and hand in a side quest
  while Fennick is due, then reload. The chapter and its live giver
  marker survive. Manually track the side quest in the log and check
  that its hand-in restores the chapter marker.
- **Guarantee the last Snuffer wick.** In the Thicket the kill count can
  finish while a random wick drop keeps the main chapter waiting. By
  the last required kill, grant any missing quest wick and retain it
  through a full pack, death and reload. Test a run where all earlier
  drops miss and check that the tracker advances on the last kill.
- **Separate the Millrace retry from the Ford fire.** By the pool the
  retry can take the brazier's interaction and start another run.
  Approach the cold fire from the pool and the path just after a run.
  One press lights it. Retry still starts a run from its own named
  prompt and only after a deliberate press there.
- **Finish Burrbeard's fight before the talk.** His defeat dialogue
  takes control while his adds are still active. Defeat him with at
  least one live mossling nearby and one already winding up. Resolve
  the adds and their pending hits before handing control to the
  dialogue. Check that the hero can act normally when the talk ends.
- **Retitle Mother Brindle.** Give her a title that fits the Hollow's
  storybook voice, such as “the Bramble Matron”. Check the encounter
  banner, boss bar and any bounty or trophy that repeats her title.
- **Make Old Hush beatable through the hearth.** His health pool and a
  one-toast explanation left both reviewers without an unaided win.
  Give the rest brazier a short repeatable clue. Make the cold bowl
  and shield readable together, then make the change in his cloak
  obvious when the flame catches. Tune recovery, damage and health
  around level-20 gear and food earned on the route. Aim for a win in
  2–4 minutes when the player uses the hearth and answers his tells.
  Prove two wins in three ordinary-input attempts from earned saves.
  In one continuous new-save route, include a death and retry and
  finish through Zone Complete and Keep Playing. If the hearth was
  lit in the fight, the ending step should credit that act once.
- **Make the course and lift controls dependable.** Re-enter a Boar Run
  after skipping a gate and give the rider a bearing to the one that
  still counts. At the Archery Green, start with a kettle equipped and
  check that the course loans a bow, scores a shot and restores the
  original weapon on finish or quit. At the root lift, show and accept
  the ride action from the boarded platform, including its edges.
- **Give keys to the panel on screen.** A stale talk menu can take
  Enter or a numbered chat reply. Close a conversation, open chat
  and send one numbered reply. Then reopen the conversation and check
  that its visible choices receive the same keys while it has focus.
- **Stop body and camera clipping.** In the Hollow, stop the hero at
  Wren's silhouette at talk range. In the Cold Hearth, circle Old Hush
  at melee reach and check the hero stays outside his body, the lens
  outside his skirt and his material holds through the exchange. On
  desktop, try one right-click to draw and one to stow from both free
  and captured cursor states. Each press changes aim once, with a
  clean transition between the two views.
- **Seat Teasel and cut to the right speaker.** At her reward close-up,
  plant her boots on the ground or a footrest. In the epilogue, match
  each of Teasel's and Fennick's lines to their own speaker from the
  first frame of the cut. Run both scenes in portrait and landscape.

## Five borrows, ranked

### 1. Lead with a path the player can walk · W10 5 → 7, P4 6 → 7

**Build**

Fix the marked approaches from the Ford pool up to the road, from the
Thicket trail to the first Canopy Walk ladder, from the Hollow lane to
Maeve's kiln door, and along the Barrow Downs walls to the Great Barrow
approach. At each misleading turn, put one cue before the grade or
wall stops the player. A willow rail can point to the Ford's uphill
path, pale tied cloth can lead to the ladder, warm kiln light can mark
the lane entrance, and a cut-stone gap can show the way across the
downs. Aim at the next walkable opening until the player reaches it.
Keep the camera outside banks and stonework and give any low pocket a
walkable way out. Apply the same check to the opening route where the
arrow cuts across the Hollow pond.

Follow the live quest arrow from the pond, pool, lower Thicket fork,
kiln wall and downs path. Walk all five routes out and back and ride
the public-road portions on the boar. Each route should have a visible
next cue before a turn, zero snags or falls, and a valid way back even
after stepping off the path. Do a fresh chapter route above and below
ground to catch arrows pointing to the wrong layer.

**Source**

Outside bar for W10 and P4. Roads have a landmark ahead and a boundary
where the drop starts. The play camera pulls in before rock blocks its
view. [Catalogue W10](../../CATALOGUE.md#w10-built-well) and
[P4](../../CATALOGUE.md#p4-physics-works)

### 2. Let the player answer every attack · M7 6 → 7

**Build**

Let one enemy attack at a time in the first meadow camps and at most
two from then on, counting an elite or boss alongside its adds. Count
windup through the last damaging frame. Waiting mosslings can skitter
sideways and Snuffers can circle the lamp until their turn. A ground
mark shows where a committed strike will land. For an attacker beyond
the view, keep a directional edge cue visible for at least 0.6 seconds
before contact, including when the player turns during the windup.
Give Brindle one clear lunge and a full beat of vulnerability after a
clean dodge. Her own movement should tell the player when to go in.

Check the first meadow camp, Burrbeard with adds, Brindle, a bogtoad
pack, a glowmoth pull, Road Bogles and Old Hush with Snuffers. Count
simultaneous attackers and deliberately turn away from one windup in
each applicable encounter. With sound muted, the warnings should still
be readable in portrait and landscape. Repeat Brindle at level 7–8
with ordinary gear and verify that answering the lunge earns a punish
window and a repeatable win.

**Source**

Cratefall R3 (`f565b754b7a8`), M7. The measured first band uses one
attack slot and later outdoor packs use at most two. Rings and an edge
arc telegraph hits. Its elite sheets show a warning, answer and
recovery, from melee range and 15 m outdoors. The shared boss cap, cue
time and Brindle's recovery are build targets.
[Merged review](../../cleanroom-cratefall-r3/REVIEW.md)
Cratefall media `docs/media/combat/elites/README.md`.

### 3. Frame the fights and finish their edges · G4 6 → 7, P3 6 → 7

**Build**

Make the follow camera recover a readable view in tight spaces. At
Brindle's clearing, let near leaves clear the view of her and her
warning on the ground. In the Cold Hearth, show Old Hush, the hero and
the bowl when the fight asks the player to read all three. Give
Burrbeard and Old Hush a defeat shot that opens on the fallen foe at
hero height and ends with the way ahead in frame.

Finish the close surfaces that enter those views and the two tight
approaches at the weir and the Canopy Walk. Use the ink-and-wash look
on the backs as well as the fronts: broken moss at the weir's wet
edge, roots and lashings behind the ladder, leaf shapes under
Brindle's canopy and worn setts where the hearth light falls. Orbit
all four places through 360° at follow distance and inspect four
headings and one low view at each. Check the weir and canopy asleep
and woken. Play both defeat cuts and fight Brindle and Old Hush in
both phone layouts. The player can see the foe and tell at contact,
the active route survives the tight camera, and every cut opens on
its intended subject.

**Source**

Outside bar for G4. The road and edge hold a view, and the play camera
keeps both combatants visible.
[Catalogue G4](../../CATALOGUE.md#g4-composition)
Sky Reach (`7dfbbcf8ca59`), P3, checks four sides of its village and
four headings at its high landmark, with finished bridge backs and
undersides that hold up when seen from below. Its golden gallery
shows both altitude and play-height views.
[Merged review](../../cleanroom-sky-reach/REVIEW.md)
Sky Reach media `docs/media/golden/README.md`.

### 4. Give the Hollow's folk a job you can see · A6 6 → 7, A7 5 → 7

**Build**

Give Teasel and Fennick different proportions, head shapes and work
clothes that read at follow distance. Teasel has a short folded shawl
and a washing peg tucked in it. Fennick has a drover's shoulder cape
and a lead rope at his belt. Keep Maeve's kiln tools and ash apron
visible when she turns to talk. Give each of the three a distinct idle,
one talk loop with a gesture on a relevant line, and two places in a
day-to-evening routine. Teasel pegs washing and folds it on her step,
Fennick walks from the gate to check the sty latch, and Maeve stirs her
kiln and stacks fuel. Give two background villagers one short round
each between their doorstep and the yard.

At day and evening, find each marked giver on the route their marker
names, watch their idle or task for 15 seconds, then talk and turn in a
quest or open the shop. The current task yields to the conversation
and resumes afterwards. At normal camera distance with plates hidden,
identify the three by silhouette or tools, then watch the epilogue
and identify Teasel and Fennick before the captions come up.

**Source**

Brasscap R2 (`55cc2189f87d`), A6. Three named town figures read by their
face, clothes, job props or posture before the nameplate. The gallery's
talk close-up shows the same role cues in three layouts.
[Merged review](../../cleanroom-brasscap-r2/REVIEW.md)
Brasscap media `docs/media/hud/README.md`, Talking to the sheriff.
Outside bar for A7. A day and evening routine, a distinct idle and talk
loop, and a few townsfolk who simply live there.
[Catalogue A7](../../CATALOGUE.md#a7-npc-animations)

### 5. One notice at a time · U3 6 → 7, U5 6 → 7, U11 6 → 7

**Build**

Use one chip under the minimap for the current chapter or active
course. Use one toast slot for 2.5 seconds and combine repeated
full-pack sales into one line with its acorn total. Keep the chat badge
and let combat health fade at rest. Move fingerpost text out of the
middle and keep the foe and warning marks clear of the thumb cluster.
In both phone orientations keep thumb slots fixed from explore to
fight and aim, with at most seven actions, a landscape primary near
72 px at 874×402 and secondary touches at least 44 px. Position talk
choices clear of the speaker's face.

On desktop keep a bottom strip of five to seven available keyed
actions and compact XP, with combat health and a selected-foe frame
appearing when relevant. Hang the aim state on the strip and the
mouse recapture cue at its edge. Teach walk, look, aim, glide and
mount once per save, on first use or when first needed. Use touch
wording on the phone title and match each prompt to its layout and the
action it describes.

At 402×874, 874×402 and 1440×900, run a race, a conversation and a
Thornring pull. In the fight, trigger full-bag loot and a level-up
together. Count one chip and one toast slot. Check that the central
view keeps the foe, tell and waypoint readable and that the desktop
target frame updates after a target swap. Start with a fresh save on
touch and mouse, then repeat the same actions after reload. Each hint
appears once and the key or gesture named works on that layout.

**Source**

Outside bar for U3 uses one activity chip and one 2.5-second toast.
[Catalogue U3](../../CATALOGUE.md#u3-hud)
Cratefall R3 (`f565b754b7a8`), U5 and U11. Its desktop bar has seven
keyed actions, edge status and a persistent aim indication. It shows
first-use tips at the relevant action. The staged busy-fight gallery
raises five notices together, a good test shape for the Hollow's
single notice slot.
[Merged review](../../cleanroom-cratefall-r3/REVIEW.md)
Cratefall media `docs/media/hud/README.md`, A busy fight.

## Projected scores

Estimates assume the checks pass. Mean the scored criteria in each
category and weight the six category means equally. U4 and P6 remain
unmeasured pending a real phone run.

| Category | Reviewed → projected | Criterion changes counted |
|---|---:|---|
| G | 7.17 → 7.33 | G4 6 → 7 |
| W | 7.33 → 7.50 | W10 5 → 6 for the stair, then 6 → 7 for the routes |
| M | 7.25 → 7.33 | M7 6 → 7 |
| A | 6.88 → 7.25 | A6 6 → 7, A7 5 → 7 |
| U | 7.10 → 7.40 | U3 6 → 7, U5 6 → 7, U11 6 → 7 |
| P | 6.67 → 7.17 | P3 6 → 7, P4 6 → 7, P5 6 → 7 for sealing the fall |
| **Overall** | **7.07 → 7.33** | |

Done when the five acceptance checks pass and a level-1 save reaches
the ending through ordinary play, including the death and retry check.

## Not this round

- Far-off raid signals, visible event clocks and more roadside cache
  hints. The review already puts both happenings and exploration at 7.
- Larger default basket and a rebalance of acorn sinks. This pass
  changes how the sale is reported.
- More bosses, courses or chapters. Finish the existing route.
- A whole-zone material pass. The close work here covers the documented
  camera and route trouble spots.

```json
{
  "room": "Mossgate",
  "slug": "mossgate",
  "author": "codex",
  "review_sha": "f985a3c184e6699efa2c40c6e977d073d5cd7f16",
  "fix_first": [
    "Seal the well-house bypass",
    "Keep the main chapter tracked",
    "Guarantee the last Snuffer wick",
    "Separate the Millrace retry from the Ford fire",
    "Finish Burrbeard's fight before the talk",
    "Retitle Mother Brindle",
    "Make Old Hush beatable through the hearth",
    "Make the course and lift controls dependable",
    "Give keys to the panel on screen",
    "Stop body and camera clipping",
    "Seat Teasel and cut to the right speaker"
  ],
  "borrows": [
    {
      "title": "Lead with a path the player can walk",
      "criteria": ["W10", "P4"],
      "source": "outside"
    },
    {
      "title": "Let the player answer every attack",
      "criteria": ["M7"],
      "source": "Cratefall R3"
    },
    {
      "title": "Frame the fights and finish their edges",
      "criteria": ["G4", "P3"],
      "source": "outside"
    },
    {
      "title": "Give the Hollow's folk a job you can see",
      "criteria": ["A6", "A7"],
      "source": "Brasscap R2"
    },
    {
      "title": "One notice at a time",
      "criteria": ["U3", "U5", "U11"],
      "source": "outside"
    }
  ],
  "projected": {"G": 7.33, "W": 7.50, "M": 7.33, "A": 7.25,
                "U": 7.40, "P": 7.17}
}
```
