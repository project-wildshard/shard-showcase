# Round-3 brief: Mossgate Hollow

> Author: codex · 2026-12-22

Reviewed at `ae09faebbeda30cb0ea820b91f81305dc0e18909`.
Mossgate is fourth of nine clean rooms at **6.94**. The scores are
Graphics **7.17**, Zone and world **7.25**, MMO **7.17**,
Animation **6.88**, UI **7.20**, and Polish **6.00**. Polish comes
first, then animation. This is a
refresh of the brief against the catalogue led by Driftwood R3 (7.56).
Mossgate’s scores still describe the reviewed build.

## Fix first

The review scored no criterion 0–2. Since that review, `7d9ed0c7`,
`b8ff8527` and `354d83a7` added automatic rescue, recovery onto open
ground and the menu’s Unstuck button. Its first press can move the
hero to nearby open ground during a fight, addressing the quarry’s
death-only escape. Start over clears old quest state. The tests check
that rescue cannot cross the barred Long Stair doorway.

- **Close the Long Stair surface bypass.** A jump east of Maeve can
  drop a level-3 hero among level-18 Hushlings before the Stair opens.
  With the gate still barred, start beside Maeve at (21.2, −12.3),
  walk east to (28.2, −9.3) and jump steering south-east ten times,
  varying the takeoff by a step. Each jump lands above ground without
  triggering rescue. Enter the Stair through the intended door once the
  story opens it.
- **Remove the quarry wall pinch.** Near (202.3, 192.0, −135.6) the
  wall pins the hero under a Cobble’s blows. Round or fill the pinch so
  a hero pressed into it can walk or roll out along the floor. Re-enter
  from both ends of the wall during a live fight and escape each time
  with ordinary movement. Separately verify that the existing Unstuck
  button still offers a local escape if the hero is placed in a wedge.
- **Wake at a nearby lit fire.** If the selected fire is snuffed, use
  the closest lit fire by a walkable route on the hero’s side of the
  hills and any closed gates. Keep the Pondside Brazier as the final
  fallback. Let the Great Oak fire go out, then die in the Thicket with
  two reachable fires still alight and verify the shorter wake-up
  route. Repeat below ground with a surface fire closer as the crow
  flies, and once with no eligible fire.
- **Stop simultaneous pack strikes.** Four mosslings can pile onto a
  level-1 hero and three snuffers can wind up at once. Give the first
  mossling pack one attacker at a time and subsequent packs at most
  two, including wind-ups through hit resolution. The others can circle
  or threaten the brazier. Give an incoming off-screen hit a readable
  edge cue at least 0.6 seconds before impact. Play the first meadow
  fight and a three-snuffer raid three times apiece, including a turn
  away from the pack in portrait. Count the overlapping attacks and
  confirm each off-screen hit is warned.
- **Keep encounters out of travel and timed courses.** The route can
  pull Burrbeard into a fight before his chapter, and a high-level
  toad can kill a low-level runner on the Stepping Stones. Walk the
  approach before Burrbeard’s chapter without triggering him, then
  enter his marked encounter when it opens. Run the Stepping Stones
  twice at level 2 with a live toad beside the route. From countdown
  through result the course stays clear of roaming attacks.
- **Make Pip’s hand-in match the run.** A 0-point, 0/14 result enables
  the reward and gets a line about hitting a rolling wheel. A failed
  run should show the score and offer an immediate retry. Check three
  runs in order: zero hits, stationary targets only, and a rolling
  wheel hit. The quest’s wheel condition, line and reward agree with
  the result, and the reward pays once.
- **Make the current objective and controls truthful.** At the Stile
  Brazier, if the carried flame expires, show which lit fire can
  restore it and let a player return and finish the step. The Cold
  Hearth objective needs its full instruction readable in the quest log
  at portrait width. On desktop, reject the request to capture the
  pointer and check that the return prompt dismisses or offers a
  working retry. With two recent named sightings, follow up on the
  older one in zone chat and verify the reply gives its bearing and
  distance.

## Five borrows

### 1. Walkable approaches and a clear fight camera — P4 5 → 7, W10 5 → 7

**Build.** Walk three existing approaches end to end: the opening yard
past Marigold’s wall, the Millrace approach at the Ford, and the
quarry floor up to Flint. Show the stile, plank walk and ramp as the
next reachable turns. Keep the arrow with the turn until the hero has
passed it. Use worn footpaths and fingerposts to mark the line, and
stone or timber edging where an unintended drop borders it. On wet
banks, give the traversable grade a visible shoulder and a way back
to the path. In third-person fights, bring the camera in ahead of
nearby rock, rail or trunk, then ease it back out. Keep the hero and
the active foe’s wind-up in the portrait frame when they are in reach.
Use the Tumbledown ball to check that a movable prop rolls and settles
against the actual ground.

Walk each approach both ways with the tracker and cross a wet bank
from each side. From three ordinary starts on the quarry floor the
arrow leads to Flint with zero reversals at the tower, snags or rescue
calls. In portrait, rotate the view through 360° while fighting once
by the quarry wall, once in the Thicket and once at the Cold Hearth.
The lens stays clear of rock, rails and bodies, and the target’s
wind-up or its edge warning stays readable. Push the Tumbledown ball
twice from different sides and watch it contact, roll and come to rest.

**Source.** Outside bar. The catalogue’s P4 camera pulls in before it
hits rock, with physical objects that move and settle. Its W10 bar
puts a landmark on the approach, holds dangerous edges and keeps
marked roads traversable. Driftwood R3 still has boss-camera clipping
and a waypoint that reverses at a staircase. [Catalogue,
W10 and P4](../../CATALOGUE.md)

### 2. Earn the ending on one save — P5 6 → 7 after fixes, P7 6 → 7

**Build.** On the build with all the changes, finish one fresh level-1
save through all 13 chapters, Old Hush and Wren’s hand-in using
ordinary inputs, earned gear and the normal chapter gates. On a
phone, close the game once under the hills, reopen it and use Continue.
Rotate the phone during a live encounter. Record one ordinary death and
wake in the Thicket and one loss and retry at the Cold Hearth. Check
chapter, kit and lit-fire state before and after each recovery against
what normal death and saving should preserve. Use the hearth’s relight
and rest windows and kit available from the main route and kiln to win
the rematch. If that kit still makes the fight run past five minutes
with successful punishes, shorten the health grind while keeping the
hearth, adds and attack phases.

The end check is Wren’s completion card with the run’s actual time,
fires, courses, bounties and secrets. Choose Keep playing, then reload
and see the completed story and responsive controls. Record each
chapter, the wakes, the retry and the card. The run passes with zero
unplanned reloads, page errors, falls through the land, stalls or
forced rescues. Use the same playable build for a desktop check of
Continue, death and the ending.

**Source.** Cratefall R3. Its P5 sessions logged zero page errors
across deaths, loads, layout changes and the boss hand-in. Two near
stalls recovered with the town-return control. Its P7 check saw the
fresh start, recovery and a completion card, with a boosted finale.
The media shows the wake-up message in all three layouts
(`docs/media/hud/README.md`, “Down”). Cratefall leads the combined
check on stability. Driftwood R3’s P7 proof covers unedited story
legs, and its P5 records phone crashes.
[Cratefall R3 review, P5 and P7](../../cleanroom-cratefall-r3/REVIEW.md)

### 3. Finish and frame the rough views — P3 6 → 7, G4 6 → 7

**Build.** Finish four places from the player’s feet and from above.
Break up the Ford’s broad chalk bank with layered cuts and a wet
margin. Give the quarry’s cut faces ledges, broken ends and rubble
that carries round the corners. Carry the bog’s reed line and ink
marks up its exposed banks. Give the Toadstool Drop a rounded,
root-bound shaft wall, cap gills seen from below and a threaded line
of glowworms down to a visible landing. Put one local landmark or
lit destination in view on each approach. Keep the pencil-and-paint
change on the finished surfaces.

Reframe three game shots. At the fourth meadow brazier put the Ford
flame and the country it wakes in the frame. On Burrbeard’s exit put
his body and the lift in the frame until he leaves. At Old Hush’s
defeat show his face and the hearth as he folds. Check each event in
portrait and landscape on its live trigger. At all four locations,
walk in from the normal route and take six views around a full orbit.
Check both sleeping and lit palettes wherever fire changes the colour.
Include the rider’s view of the Ford bank and a view looking back up
the shaft. Every angle should read as a finished place, with no blank
wall, open void or visible join where the player’s eye lands.

**Source.** Driftwood R3. The P3 review describes a full turn in Port
Barnacle with no bad side and finished undersides seen from the
water. The G4 note describes a landmark on the horizon and deliberate
framing of faces and hands.
The library sets 20 golden views in three layouts, including a
finished underground vista at Glasswater Falls
(`docs/media/golden/README.md`).
[Driftwood R3 review, G4 and P3](../../cleanroom-driftwood-r3/REVIEW.md)

### 4. Give six Hollow folk distinct silhouettes — A6 6 → 7

**Build.** Give the six people a distinct build, face and two details
that show what they do. Wren is long and forward-leaning, with wick
scissors at her waist and a lean face. Granny Teasel is low and
round-shouldered, with a twig-handled basket and a broad smile.
Marigold has a square stance, a pointed chin, and a coin apron and
rolled cloth swatches. Maeve has broad forearms, a blunt nose and a
scorched apron with kiln tongs. Bryony has a wide riding stance, a
freckled face, a lead rope and high muck boots. Fennick has a spare
build, a long face and a crook and knotted weather cape. Shape hands
for their tools. Keep them in the Hollow’s brushed colour and ink
lines. Check all six from six metres in a portrait walk with names
hidden. A player who has met them can name each from the outline,
with hats and colour hidden for the check. In talk close-ups all six
retain their own face shape and read clearly around the hands.

**Source.** Driftwood R3. The A6 note identifies six named characters
who read by silhouette and whose faces hold in close shots. The
library’s door-side portrait of Keeper Fitch shows the close scale
(`docs/media/features/README.md`, “Voiced talk”).
[Driftwood R3 review, A6](../../cleanroom-driftwood-r3/REVIEW.md)

### 5. Put weight into the Boar Run — A8 6 → 7

**Build.** Give Bryony’s boar a broad bristled shoulder, tucked
haunches, a curved tusk profile and a low padded girth under the
rider. Animate three readable paces from grounded walk through trot
to charge. The rider rises with the trot, tucks over the shoulder on
a charge and sits back when the boar digs in to stop. The boar plants
its outside feet on a tight turn, gathers before the wall and lands
forefeet first. Keep the next hoop’s upper ribbon visible over the
hedge at the sharp turn. Give the Drift’s little seed spirits husks
and fine feathery tails so you can see them against the waking sky.
They draw in on a gust, then open into a glide.

Ride two Boar Run laps, in portrait and landscape, and film ten
seconds of the transition from walk through charge to the wall jump.
At the hedge turn, pick the next hoop before committing. From the side,
each pace has a distinct stride and the planted feet hold on a slow
turn and a stop. On one glide, pick out the seed spirits against sky
and pale rock and see both motions.

**Source.** Nalati R2. Both rooms score 8 in A8. Driftwood shows
banking in water. Nalati shows three ground gaits and changes the
rider’s posture as the animal opens its stride. The eight-second
landscape “A gallop down the Wolf Road” shows the posture at speed
(`docs/media/clips/README.md`).
[Nalati R2 review, A8](../../cleanroom-nalati-r2/REVIEW.md)

## Projected scores

These are conditional on passing the checks above. The calculation uses
the reviewed scores as its baseline. Phone HUD (U4) and frame rate
(P6) remain `?` until measured on the target phone and are excluded
from the averages.

| Criterion | Reviewed → projected | Evidence needed for the lift |
|---|---:|---|
| P3 | 6 → 7 | Four finished places hold up from the route and in a full orbit. |
| P4 | 5 → 7 | The Stair and quarry cases pass, slopes hold and the fight lens stays clear. |
| P5 | 5 → 6 → 7 | The known traps are closed, then the earned run verifies stability through reloads and deaths. |
| P7 | 6 → 7 | A fresh save earns the boss win and completion card through ordinary play. |
| A6 | 6 → 7 | Six main faces and silhouettes read at play and talk distances. |
| A8 | 6 → 7 | The boar’s paces, load and landings read and the glide companions hold their shapes in motion. |
| W10 | 5 → 7 | The two traps, lost respawn and three marked routes pass their checks. |
| M7 | 6 → 7 | Attack slots, off-screen cues and live fight framing pass. |
| G4 | 6 → 7 | Three live scenes hold their subjects, and the reworked approaches have clear focal points. |

| Category | Reviewed | Projected |
|---|---:|---:|
| Graphics | 7.17 | 7.33 |
| Zone, content and world | 7.25 | 7.42 |
| MMO | 7.17 | 7.25 |
| Animation | 6.88 | 7.13 |
| UI | 7.20 | 7.20 |
| Polish | 6.00 | 7.00 |
| **Overall** | **6.94** | **7.22** |

## Not this round

- Reweighting kill, quest and discovery XP, and adding foe con colours
  and level-sensitive quest marks.
- A zone-wide lighting pass for rain and night, including the pale
  slopes beyond the four selected sites.
- New quest branches, bounty types or course variants.
- A broad phone HUD redesign and frame-rate optimisation pending
  real-device measurements.
- Reworking the whole background cast or its daily routines.

```json
{
  "room": "Mossgate Hollow",
  "slug": "mossgate",
  "author": "codex",
  "review_sha": "ae09faebbeda30cb0ea820b91f81305dc0e18909",
  "fix_first": [
    "Close the Long Stair surface bypass",
    "Remove the quarry wall pinch",
    "Wake at a nearby lit fire",
    "Stop simultaneous pack strikes",
    "Keep encounters out of travel and timed courses",
    "Make Pip’s hand-in match the run",
    "Make the current objective and controls truthful"
  ],
  "borrows": [
    {"title": "Walkable approaches and a clear fight camera", "criteria": ["P4", "W10"], "source": "outside"},
    {"title": "Earn the ending on one save", "criteria": ["P5", "P7"], "source": "Cratefall R3"},
    {"title": "Finish and frame the rough views", "criteria": ["P3", "G4"], "source": "Driftwood R3"},
    {"title": "Give six Hollow folk distinct silhouettes", "criteria": ["A6"], "source": "Driftwood R3"},
    {"title": "Put weight into the Boar Run", "criteria": ["A8"], "source": "Nalati R2"}
  ],
  "projected": {"G": 7.33, "W": 7.42, "M": 7.25, "A": 7.13, "U": 7.20, "P": 7.00}
}
```
