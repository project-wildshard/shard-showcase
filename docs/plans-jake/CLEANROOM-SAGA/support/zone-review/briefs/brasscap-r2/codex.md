# Round-2 brief: Brasscap Mesa

- **Author** codex · 2026-12-22
- **Review SHA** `55cc2189f87db6da5b45f922bcb9060b8368cd9a`
- **Reviewed scores** 6.82 overall (tied fifth of nine clean rooms).
  Graphics 7.00, world and content 7.42, MMO 6.83, animation 6.62, UI
  6.70, polish 6.33.
- **Weakest first** Polish 6.33, animation 6.62, UI 6.70, MMO 6.83.
- **Refresh** Brasscap’s scores still come from its R2 review. Driftwood
  R3 now leads the nine rooms at 7.56 and was the first comparison for
  each borrow.

## Fix first

The review has no criterion at 0–2.

**Already addressed since the review**

- `9cdeecd` and `524b204` added automatic recovery from buried, wedged
  and below-world positions, a pause-menu Unstuck action, and safe save
  and ride-exit placement. They cover the endless-fall failure mode and
  fix embedded placements at the Brasscap Halt deck and the top of a
  mine ladder. Initial test-spawn validation is tracked below.
- `1cf6dd7` fixed walkers settling inside rock overhangs or sliding into
  the next rock face. `56b7058` lets a wyrm move again after reburrowing
  under a low shelf. The remaining Perdition fix is the emergence site
  and its warning.
- `0826da9` and `2452ece` improved the Queen’s surface and framing for
  the trailer. The roof fight in normal play still needs its own checks.

1. **Keep the live lens clear.** The tent wall by the stage road, the
   bank porch and the Perdition shacks swallow the third-person camera.
   Pull the camera in before it crosses solid scenery and ease it back
   when the gap opens. Give the player a clear shoulder angle in melee
   while preserving look control. Sweep a full turn at all three spots,
   then fight a coyote and a Perdition pack in portrait and desktop. The
   camera stays outside surfaces and a visible attack stays readable.
   Draw, aim and holster on foot and mounted. The guns line up with the
   aim point and clear the touch controls. Holstering gives the player
   back the same heading.
2. **Make the marked routes safe to travel.** The Longrope approach
   fence stops the horse, the Pruitt bottle post is easy to reach only
   by jumping the yard fence, and the east ranch bank gives no visible
   way back onto the route. Give each a readable passage and allow
   glancing contact to slide along the boundary. Rail the mission
   forecourt where a normal dodge can send the player over the rim. Mark
   higher-level turnoffs on the rim and at Coach Bridge before aggro
   range, with a visible place to turn back. Walk and ride the marked
   approaches from both sides without Unstuck. A level-3 rider can read
   the warning and turn back before a higher-band pack joins. Ordinary
   dodges on the marked forecourt route stay on the butte.
3. **Make group and burrow attacks readable.** At Stranded Stage, three
   to four attackers landed hits at once. The Wanted Man disappeared
   among a neighbouring camp, and a dust wyrm could erupt under a
   Perdition building with no usable tell. Share the two-attacker limit
   across the event and nearby camp, counting foes whose attacks can
   currently hit. Keep the Wanted Man identifiable and show the
   direction of an off-screen attack before impact. Wyrms must find open
   emergence points, show dust on the actual strike area and give at
   least 0.7 s before it can hurt. Repeat both events with the nearby
   camp alerted and bait three eruptions from Perdition doorways. Verify
   the attacker count, warning lead time and clear emergence points.
   Check the same crowd limit on Boiler Bess’s approach, where the
   room’s shooter went down under crew fire. Ordinary crowding in
   Perdition should stop flooding diagnostics.
4. **Give the Deacon a fair firing window.** From the nave, a shooter
   can spend the fight aiming at an unreachable target in the tower.
   Give him a clearly signalled opening where shots from the nave
   connect and moving between cover keeps the player in the fight. Beat
   him at levels 6–8 with normal gear using aim and movement, with
   visible damage in the first cycle. Check that a second attempt is
   possible after a death.
5. **Let the campaign continue in one session.** The assisted run
   stopped at Rosa’s reward and at Wen’s first offer. On a naturally
   earned save, take Rosa’s reward once, see the next objective take
   over and accept Wen’s offer when eligible, all in one session. Check
   that a full-bag hand-in proceeds once a slot is freed. Check the full
   chain from a fresh level-1 run through the Queen’s hand-in and
   closing roll, including an ordinary death and wake with quest and bag
   state intact.
6. **Point the first hunts and the level-4 gate somewhere useful.** The
   opening marker lands between packs and one kill competes with another
   counter. Point at a live pack until it is exhausted, then point at
   the next one. Keep one active count in the tracker and show other
   credited work in the journal. After chapter two on a level-3 save,
   the tracker leads to the board and its first view shows the available
   paid daily. Turn it in, reach level 4 and get the next story offer
   without hunting for a hidden board item.
7. **Put the right person in the talk shot.** Fitch’s normal-range
   close-up shows empty street, Wen’s cage can block the view, the
   drifter can stand inside Hester, and steering can spin the dialogue
   camera. Start a conversation with each from both sides at normal
   range. Keep the speaker in frame or use a clear wider angle, keep
   both bodies apart and keep steering from moving the lens during
   dialogue. Each conversation must also dismiss and return look
   control.
8. **Make every phone interaction respond.** The prompt sits under
   Reload in both layouts. At the shop, the sell stepper and a tap
   during the slide can be lost, and the price button can report
   insufficient funds after buying. With a gun drawn, tap the interact
   prompt and Reload independently in portrait and landscape. Open a
   shop item and tap at the first visible opportunity, sell two from a
   stack of three, and verify the new count, balance and price state. In
   the first coyote fight, Fitch’s talk and hitching travel on foot,
   check that hints and prompts name actions the device and character
   can actually take. At the western coyote chest, one valid tap must
   deliver loot once. If a fight bars opening it, show the reason on
   that tap.
9. **Check the Queen’s roof and train recovery in play.** Two assisted
   attempts logged falls and re-seated the drifter. Replay a
   tunnel-to-trestle circuit without the re-seat. Walk and roll on the
   roof without falling, keep the Queen’s called attack readable from
   the tail car and verify that a deliberate jump is the only normal
   movement that leaves the roof. After a death the player must be able
   to find and reboard the next train by ordinary play.
10. **Give invalid test starts and missing world data a clear exit.**
    Starting from an unprepared local copy stalls at loading. Verify the
    ordinary local launch either prepares the world or gives a clear
    action to prepare and retry. Reject the under-Pump House test spawn
    before placing the drifter, or start them on safe ground. The first
    controllable frame should already be safe.

## Five borrows

### 1. Break up and frame three travelled views

**Expected lift** P3 6 → 7, G4 6 → 7.

**Build**

Dress three short existing approaches, one on each layer. On the high
rim, run a broken shelf and irregular groups of scrub and sandstone out
toward a stepped mesa silhouette. On the Perdition road, use the last
bend and boardwalk posts to frame the town and the railroad below. At
the Mother Lode approach, let rails and timbers lead to an opening lit
by silver veins. Dress the backs and underside visible from the landing.
Keep the gold sunset and the different light underground.

Walk each approach in play for 10 seconds in portrait and landscape with
the normal camera. At the bend or landing, the destination or a landmark
showing the way should read without a label. Stop for a full turn at all
three spots and check the reverse view walking back. Look for dressed
backs and undersides, distinct silhouettes in daylight, and continuous
backdrops through the turn.

**Source**

Driftwood R3 leads composition at 7 and shares the lead for 360° polish
at 7. Landmarks stay visible through a traversal shot, and backs and
undersides seen from moving routes are dressed. Its media shows the
scale in an 8-second zipline with a landmark ahead and an 8-second
ascent past finished undersides.
[Driftwood R3 review](../../cleanroom-driftwood-r3/REVIEW.md) ·
`docs/media/clips/README.md`, “Down the Twin Palms zipline” and “Up a
riser, back into the sea”.

### 2. Make the mare and the Silver Queen move with weight

**Expected lift** A8 6 → 8.

**Build**

Give the mare three distinct rhythms for walk, trot and gallop. Blend a
slow turn and a stop through planted steps. Put the drifter low in the
saddle at full speed, let the reins and saddlebags follow the motion,
and give the mare a defined brow, mane and tack that hold up at hitching
distance. For the Silver Queen, replace the square-looking joints with
overlapping silver plates. On the rise, turn and dive, let the head
lead, then carry the motion through body and tail. Do this in the
encounter seen from the roof.

Take a ten-second pass from the saddle yard onto the rough rim in the
normal chase view. A viewer with the HUD hidden can distinguish all
three gaits, see hoof plants on the turn and see the horse and rider
settle at the stop. In a ten-second roof pass that includes her rise and
turn, the Queen’s near joints keep a continuous silhouette and the tail
follows the bend after the head. Check both sides of the train and both
phone orientations.

**Source**

Signal Dunes R2 ties Driftwood at 8 for mounts and creatures. Its
example covers both halves of the job in normal movement: three gaits on
a saddled land mount and a long plated creature whose breach and rolling
body read separately. The media shows an 8-second acceleration to gallop
and a 9-second creature traversal.
[Signal Dunes R2 review](../../cleanroom-signal-dunes-r2/REVIEW.md) ·
`docs/media/clips/README.md`, “A camel at the gallop” and “Riding the
Singer”.

### 3. Give Main Street and the stage road people with work to do

**Expected lift** A7 6 → 7, M1 6 → 7.

**Build**

Act two beats in conversations already on the route. Have Larkin look
down and mark the quarry on a wanted notice during the first job. Have
Fitch check the action on the borrowed gun and set it down during the
lesson. Give two named riders short jobs between the livery, telegraph
line and stage road. One returns with news from the road. The other
calls out the Stranded Stage when nearby and visibly helps with that
fight, then rides on. Let the two riders greet the drifter in their own
words.

Stand on Main Street for two minutes and see both riders pass and at
least one stop to do its work. See both conversation gestures on the
lines they belong to, then arrive during Stranded Stage and watch one
rider call it out, join and leave when the timer resolves. The encounter
can also run and resolve while the drifter stays away.

**Source**

Driftwood R3 shares the top score of 7 for both rows. Its eight named
adventurers travel, fight and react in chat, and important dialogue uses
gestures tied to the scene. The 9-second throne clip puts a specific
two-handed action on the story beat, and the M1 notes record the
adventurers in play.
[Driftwood R3 review](../../cleanroom-driftwood-r3/REVIEW.md) ·
`docs/media/clips/README.md`, “Somebody is on the Throne”.

### 4. Give the fight HUD one objective and fixed thumb positions

**Expected lift** U3 5 → 7, U5 6 → 7. Check both phone layouts without
assigning a U4 score.

**Build**

Keep one objective under the minimap. Stranded Stage can take it over
with its timer and tally, then hand it back to the quest. Share one
2.5-second line among arrivals, loot and results. Health appears during
a fight and clears afterward. Put threat arrows at the edge and give
boss name and health one shared space. On phone, use one fire control
and at most seven right-thumb actions in a fight. The primary is about
18% of landscape height and the others at least 44 pt. Change the action
in an existing slot when the drifter draws, rides or talks. Keep the
slots fixed within each orientation and put occasional gear swaps in the
menu.

On desktop, give the action bar readable key labels and cooldowns,
provide a target frame and XP readout, and size the journal and
saddlebags windows to their content. Check exploration, drawn gun,
mounted fight, Stranded Stage during a quest, dialogue and the Queen in
portrait, landscape and 1440×900 desktop. During unobstructed play,
leave the central 30–70% of width by 22–75% of height for the world,
prompts and aiming or combat feedback. Finish or fail the stage event
and see the quest return in the same slot. On desktop, read the key
labels and progress on pale sand and in the mine.

**Source**

Mossgate R3 is the only 7 for the minimal HUD. Health fades on quiet
legs and an event can take the next-step slot. The media shows resting,
combat and elite layouts across all three views. Driftwood R3 ties for
best desktop HUD at 8 and supplies the desktop pattern: key labels and
cooldowns, plus a target frame, an XP bar and windows sized for desktop.
[Mossgate R3 review](../../cleanroom-mossgate-r3/REVIEW.md) ·
`docs/media/hud/README.md`, “Walking into the Hollow” and “An elite on
the big bar” ·
[Driftwood R3 review](../../cleanroom-driftwood-r3/REVIEW.md) ·
`docs/media/hud/README.md`, “Exploring: the base HUD” and “Fighting: the
target frame”.

### 5. Put a late-game job on Fitch’s workbench

**Expected lift** M5 6 → 7.

**Build**

At level 18, have Fitch offer one fitting for a gun the drifter already
owns. Give the player a choice between a steadier sight after moving and
a smoother action with a shorter reload. Show the change beside the
gun’s current stats. Charge silver dollars worth about three
level-appropriate daily payouts plus two salvage pieces earned in
existing late Tin Hand fights. Let the player buy either fitting and
come back later to refit for a different encounter.

Earn the coin and both pieces in play, choose a fitting, and verify the
exact purse and bag changes. Repeat the same range drill before and
after to show the displayed change, then Continue and check the fitting
persists. A purchase without enough coin or salvage leaves the gun and
both balances intact.

**Source**

Mossgate R3 shares the top economy score of 7. Its reviewed purchase
shows the whole transaction: 65 acorns plus three of one drop and two of
another paid for a visible +12% staff upgrade. Put that transaction at
the end of the gear ladder. Driftwood R3 also ran out of reasons to
spend late-game money.
[Mossgate R3 review](../../cleanroom-mossgate-r3/REVIEW.md) ·
`docs/media/hud/README.md`, “Cinder Maeve’s kiln”.

## Projected scores

Changes are against the reviewed SHA and depend on the checks above
passing in normal play. U4 and P6 remain unmeasured on an iPhone and are
omitted from their category means.

| Category | Reviewed | Changed criteria | Projected |
| --- | ---: | --- | ---: |
| P · Polish | 6.33 | P2 6 → 7 from coherent live framing and interaction fixes. P3 6 → 7 from the three route orbits. P4 5 → 7 from safe placement, a collision-safe lens and clean on-foot, mounted and train contact. | 7.00 |
| A · Animation | 6.62 | A7 6 → 7 from acted talk and road jobs. A8 6 → 8 from the mare and live Queen motion pass. | 7.00 |
| U · UI | 6.70 | U3 5 → 7 from the context HUD. U5 6 → 7 from the desktop layout. | 7.00 |
| M · MMO | 6.83 | M1 6 → 7 from participating riders. M5 6 → 7 from the fitting. M7 6 → 7 from readable, limited attacks and a reachable Deacon. | 7.08 |
| G · Graphics | 7.00 | G4 6 → 7 from playable approach framing. | 7.17 |
| W · World and content | 7.42 | W10 6 → 7 from safe, clearly marked approaches with clean traversal. | 7.50 |
| **Overall** | **6.82** | Equal-weight mean of the six unrounded category scores. | **7.13** |

## Not this round

- A new loading illustration or waiting activity. The broken local
  launch is covered above.
- A new tunnel activity or overhaul of the Queen’s downtime. The live
  camera, roof and creature checks come first.
- New cache or vista quests, a larger mesa dressing pass, and a weather
  or day-night cycle. The three approaches use the existing sunset and
  routes.
- A full on-foot locomotion pass. The snags and camera faults block more
  of the current play.
- Real-device touch, sustained frame rate, heat and audio still need a
  playthrough on the target phone.

```json
{
  "room": "Brasscap Mesa",
  "slug": "brasscap",
  "author": "codex",
  "review_sha": "55cc2189f87db6da5b45f922bcb9060b8368cd9a",
  "fix_first": [
    "Keep the live lens clear",
    "Make the marked routes safe to travel",
    "Make group and burrow attacks readable",
    "Give the Deacon a fair firing window",
    "Let the campaign continue in one session",
    "Point the first hunts and the level-4 gate somewhere useful",
    "Put the right person in the talk shot",
    "Make every phone interaction respond",
    "Check the Queen’s roof and train recovery in play",
    "Give invalid test starts and missing world data a clear exit"
  ],
  "borrows": [
    {"title": "Break up and frame three travelled views", "criteria": ["P3", "G4"], "source": "Driftwood R3"},
    {"title": "Make the mare and the Silver Queen move with weight", "criteria": ["A8"], "source": "Signal Dunes R2"},
    {"title": "Give Main Street and the stage road people with work to do", "criteria": ["A7", "M1"], "source": "Driftwood R3"},
    {"title": "Give the fight HUD one objective and fixed thumb positions", "criteria": ["U3", "U5"], "source": "Mossgate R3"},
    {"title": "Put a late-game job on Fitch’s workbench", "criteria": ["M5"], "source": "Mossgate R3"}
  ],
  "projected": {"G": 7.17, "W": 7.50, "M": 7.08, "A": 7.00, "U": 7.00, "P": 7.00}
}
```
