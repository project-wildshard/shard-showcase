# Mossgate — round 1

**Author** `codex` · **Date** 2026-12-01 · **Reviewed SHA**
`3fa7f64919a847b1077499d4aa4972a02abca252`

**Reviewed scores** 5.76 overall · G 5.67 · W 6.17 · M 6.33 · A 6.12 · U
5.10 · P 5.17. All six are below 7. UI and HUD, polish, and graphics are
the lowest, in that order. Phone HUD and phone frame rate are unscored.

## Fix first

1. **Cover the cold boot.** Before the dawn title, a cold visit shows a
   blank page and a view from beneath the pond. Put a painted
   pond-and-lantern panel on the first visible frame, with a short line
   of lamplighter lore and three progress stages that report when the
   Hollow, save and view are ready. Reveal the title after its dawn
   camera has rendered a valid frame. Record three cold starts, a
   throttled start and a warm Continue at phone size. Every recorded
   frame should be loading art or a correctly framed scene, with the
   title's single entry action arriving as soon as the scene is ready.
2. **Point at the next reachable objective.** First Light can point at
   the pond before Wren and draw the player into the yard wall. The
   Meadow Wakes sends a level-1 hero to the South Gate in the level
   16–18 Barrow Downs. From a fresh save, follow the tracking marker to
   Wren, then to the actual three yard fires via their approaches. In
   chapter two, show the nearest reachable unfinished objective by
   walking distance, with the target name and remaining count. At a
   blocked sightline the marker should point through the next gate or
   path junction. Follow it from each of the four meadow fires in turn,
   including after a reload and after the last objective, when the
   marker should lead back to Teasel. The map pin and tracker should
   name the same destination at every step.
3. **Separate the ford and Millrace from Old Gulper.** Move the
   chapter-two Ford Brazier onto the walkable meadow bank and give the
   barrel a flat landing shelf on the safe side of the pool. Keep Gulper
   in a clearly marked side pool reached by a spur. Keep the existing
   medal timing line before the safe dismount. At level 1 light the Ford
   Brazier and walk back, then at level 3 finish at gold pace (the
   review recorded 21.70 s) and at a slower pace. All three runs must
   stay at least 10 m outside Gulper's maximum aggro and pursuit
   envelope. Each barrel run must display its result, allow a normal
   walk back to the mill road within 20 seconds, and leave the hero
   clear of any boss bar, attack or forced respawn. Approach the signed
   spur at level 10 to verify Gulper can still be challenged.
4. **Open the bounty board.** The physical board by the Hollow gate has
   no interaction. Give it a prompt and let the player accept a posted
   hunt, see progress, and claim its reward at the board. Test a new
   hunt and an already-earned elite reward. Each must credit acorns and
   any first-kill trophy once, including after closing, reopening and
   reloading.
5. **Make Bryony's stable work.** “Visit the stable” loops back to the
   greeting. Open the stable service from that line, with the loaner
   choice and directions to the first pennant. From the conversation
   take a loaner, mount, pass the first pennant, return it and take it
   out again. Reload mid-loan and confirm the service still offers the
   correct next action.
6. **Make Burdock's root lift work.** “Ride the root lift” in the
   Lantern Market does nothing. When available, it should take the
   player to a clear landing in the Hollow, with a way back down. Give a
   reason on the offer when the trip is locked. Try both directions on
   foot, repeat after reload and verify that control returns on solid
   ground facing the exit at each end.
7. **Make Lamp Oil restore the flame.** Using oil from the pack
   currently spends it with no effect. With the weapon dark and away
   from any brazier, use one bottle and see the flame, normal refuel
   duration and flame HUD return together. Repeat with a ranged weapon
   drawn and let the timer expire. A declined use or a use that cannot
   restore a flame must leave the quantity intact.
8. **Put the victory after Old Hush.** Lighting the Cold Hearth
   currently plays “Morning, all the way down” while Old Hush is alive.
   Lighting should advance the hearth objective and affect the fight.
   Fire the victory beat once both the hearth and the defeat are
   recorded. Light it at high boss health, die and retry, then win and
   reload. Check for zero victory beats before the kill and exactly one
   on successful completion.
9. **Restore desktop aim and keep heavy attack.** Right-click currently
   does a heavy attack. Make a click enter ranged aim and a second click
   exit, keeping aim after release. Drawing the bow and the sling should
   ease to eye level, holstering should restore third person, and melee
   should play in third person. Give tap and held-charge heavy a
   separately labelled input. Verify with mouse and keyboard, comparing
   the prompts, key badges and Controls screen to the actions that fire.
10. **Keep the camera and talking bodies clear of solids.** The camera
    clips into the yard wall, inn roof, trunks and Ford rock, and the
    hero can overlap Wren in talk. Pull the view in against obstacles,
    ease back out in the clear, and stop the hero at conversational
    distance with the speaker in view. Walk the gate, circle an inn
    corner and a trunk, talk to Wren from both sides and respawn at the
    ford. In portrait, landscape and desktop, look for zero frames
    through solid scenery, visible speaker faces and an unobstructed
    exit from talk.
11. **Clear broken overlays and the blank Downs minimap.** The archery
    clock crosses the portrait quest tracker, the landscape flame
    control covers it, stacked raid alerts obscure play, and the opening
    desktop hint persists long after First Light. Let the course clock
    use the objective slot until the attempt ends, give flame controls a
    fixed safe slot, show one alert at a time for 2.5 seconds and merge
    identical raid lines. Retire the opening hint after talking to Wren.
    Run one archery attempt, one fire use, one Millrace finish and one
    snuffer alert in both phone layouts and on desktop. Check for zero
    overlaps and the tracker returning when play resumes. Walk into the
    Barrow Downs and verify the minimap still shows terrain, position
    and nearby objective pins.

## Five borrows

### 1. Waymarked roads from the Hollow to the hills

**Criteria** W10 5 → 7 after the route safety fix, W9 6 → 7.

**Build.** Make a continuous walk from the Pondside Brazier through the
actual yard exit to Stile, Mill Pond, the ford and Archery Green. Give
each fork a direction cue and a visible next landmark, such as a
coppiced willow by the mill road or the Green's pennants above a cut
bank. Move the drover's kit out of the east approach, cut an obvious
ramp into the Green's bank, and replace the Long Stair's 51-degree pitch
with two switchback flights and a waymarked landing, with an effective
grade of 30 degrees or less on the main line. Leave 2 m clear on the
foot routes and 3 m where a rider is expected. Put a low stone wall or
split-wood rail beside any abrupt drop on those routes, with visible
openings at intended descents. At each of the five level gates (3, 6, 8,
12, 20), keep the required level visible and point one level-short
heroes to a nearby, level-appropriate hunt or course. Check that
completing the suggested work from the usual chapter arrival state opens
the next step.

Walk the roads in both directions at ordinary run speed and take the
rider route on the loaner. Reach each destination with no jump, scramble
or collision retry required. On a fresh 15-minute play pass, use game
time and log landmarks, encounters and set pieces. Aim for a new notice
every 20–40 seconds, a distinct interaction every 1–2 minutes and 1–2
set pieces, counting each encounter once. Check the meadow and the
Millrace return separately for any stretch over 60 seconds with no new
notice.

**Source.** Outside bar for W10 and W9. Keep a landmark in sight, guard
steep road edges, keep threats within their band, and time pacing on a
fresh save.
[Catalogue, paths and density](../../CATALOGUE.md#w9-density-and-flow-timed-over-15-min-of-play).

### 2. Read the threat before committing to a swing

**Criteria** M7 6 → 7, G4 5 → 6, A5 6 → 7.

**Build.** In open third-person fights, start with a portrait camera
about 20% farther back and half a metre higher, with the lamplighter
slightly left of centre. Keep the committed attacker and the ground
between it and the hero in view. Share the two attack slots among melee
and ranged foes, reserving a slot until its attack can no longer deal
damage. Give every damaging attack a matching pose and footprint at
least 0.45 seconds before impact. Make three common tells readable with
just their poses. Have the mossling dip its cap before lunging, the
burrback tuck its head before rolling, and the marsh wisp gather its
glow before firing. Show one edge marker per off-screen committed
attacker from wind-up to impact or cancellation. Let staff melee lightly
turn toward a selected wisp within normal strike range when it dips
after firing, and give the dip a full second to punish.

At intended levels, record one live fight in each band and one Old Hush
exchange at portrait size. In a five-foe mixed pull, track active
wind-ups and damaging windows. At most two foes may be committed at once
and every off-screen impact must have a preceding edge cue. Dodge each
sample tell, land a staff hit after a wisp's shot, and check the hero's
body leaves the attacker's tell and the dodge lane visible. Repeat the
mixed pull with the bow drawn to check that the warnings work at eye
level.

**Source.** Outside fair-fight bar for M7. Limit attackers, show the
tell before impact and warn at the screen edge when the attacker is out
of view. The tell starts in the enemy's pose.
[Catalogue, combat](../../CATALOGUE.md#m7-combat-is-fun).

### 3. A Hollow with people to cross paths with

**Criteria** M1 4 → 6, M4 6 → 7, A7 5 → 6, U10 4 → 6.

**Build.** Give three resident workers short job routes with two stops
each. Wren checks the hearth and the gate lamp, the basket weaver
carries reeds from the pond to the bench, and Bryony walks between the
trough and the stable. Give each a walk, one task motion, an idle and a
talk loop. Keep service prompts on the person throughout and let them
resume the route after talk. Add three named, simulated lamplighters
with their own weapons and titles. One warms up at the inn, one walks
out through the gate and fights in the meadow, and one comes back to the
cart or takes shelter at the shrine in rain. They use their own routes
and leave the player's quest targets and rewards available.

Add one chat icon with an unread badge and a compact drawer with Hollow
and Notices tabs. Use a zone sighting, a snuffer warning and an
acknowledgement of the player's level-up as triggers, with ambient lines
limited to two a minute. Offer two contextual quick replies that post
and get an appropriate response. In a five-minute visit, catch two work
journeys and two different adventurers in motion, talk to a moving
service NPC, see chat react to a real event, post a reply and clear the
badge by opening the drawer. Then buy and sell one item on touch to
check the drawer leaves normal interaction unobstructed.

**Source.** Cratefall uses named simulated adventurers, town porters,
event reactions and one-tap replies. The catalogue's outside
NPC-animation bar specifies task routes and idle and talk loops.
[Cratefall merged review, feels alive](../../cleanroom-cratefall/REVIEW.md#m-good-and-fun-mmo).

### 4. Carry the flame through the Cold Hearth

**Criteria** W5 6 → 7 after the approach and order fixes, M12 6 → 7, P7
5 → 7.

**Build.** Put Old Hush behind a deliberate, quest-gated crossing into
the Cold Hearth. Give the approach a recognisable silhouette with an
arch of braided roots around a dark hearth and two side basins, with
amber cinders picking out the two safe routes along the chamber floor.
At entry, spend at most three seconds revealing Old Hush above the unlit
hearth. Keep the existing fire-and-cloak idea in two distinct beats. In
the first, read the cloak's sweep and carry fire to the central hearth.
At half health, snuff the side basins and send one marked wave down the
centre. Light either basin to open a clearly visible five-second punish
window while Hush's cloak drops. Show the change with the boss's
silhouette and the warm pool on the ground. On defeat with the hearth
lit, send morning up the roots in a six- to ten-second portrait-readable
reveal. After the epilogue, show one completion card with final level,
fires lit, places found and course medals. Let Continue return to a
walkable Hollow with the completed chapter and trophies intact.

Play from a fresh level-1 save using normal player inputs through the
level-20 kill. Try the crossing before the quest is ready. Once it
opens, die once in the arena, return by the checkpoint, read both beats
and win through ordinary combat. Record the reveal and the card in
portrait. Dismiss the card and reload through Continue. Check that the
fight stays complete, the tally matches the save and the victory
sequence pays out once.

**Source.** Nalati gates its final fight by quest, changes the encounter
across two distinct spaces and pays it off with a homecoming and a
four-stat completion card. Its merged P7 notes also record a fresh
start, checkpoint death and successful Continue.
[Nalati merged review, special bosses](../../cleanroom-nalati/REVIEW.md#w-good-zone-good-content-good-world).

### 5. Make the waysides worth leaving the road for

**Criteria** W8 6 → 7, G2 5 → 6, G5 6 → 7, P1 5 → 6.

**Build.** Dress one 25–40 m approach in each of the six surface
regions, at a junction a player actually crosses. Give each a distinct
ground palette and landmark outline. Use dew grass and rounded flower
clumps at the meadow stile, layered dark foliage and low roots in the
thicket, ochre reeds and black pools in the bog, pale fractured shelves
and hoist ropes at the quarry, wind-combed grass and bare crowns on the
ridge, and grey turf and leaning stones on the downs. On each stretch
replace the blunt road-edge blocks with fitted stone, planted banks or
timber where the local work calls for it. Carry that finish around the
back and down to the footing. At three of the six approaches, give an
existing find a clue visible from the road and a short second clue in
the treasure list. Bent stems under the Stile hedge lead to its coffer,
a string of bubbles and a reed knot mark a bog-side collectible, and a
chipped spiral on a downland stone hints at a nearby find behind the
rise. Mark a clue complete only after the player collects its reward.

Take one phone-sized daylight view and one mist view at each approach
with the region name hidden. A first-time viewer should distinguish the
six regions by ground and silhouette. Walk a loop around each new
landmark and check its back and footing for bare blocks, gaps and snags.
From the road, have a fresh player find all three rewards from the clues
within 90 seconds each and verify the treasure list after reload.

**Source.** Cratefall uses differentiated silhouettes across six bands,
working props at road sites, and a visible glow plus a collection clue
to lead players to a payoff. Its testable pattern is the short detour
with a hint and a recorded find.
[Cratefall merged review, exploring pays](../../cleanroom-cratefall/REVIEW.md#w-good-zone-content-world).

## Projected scores

| Category | After fixes | After five borrows | Changed criteria from review through fixes and borrows |
|---|---:|---:|---|
| G | 5.67 | 6.17 | G2 5 → 6, G4 5 → 6, G5 6 → 7 |
| W | 6.50 | 6.92 | W1 6 → 7 (fix), W5 5 → 6 → 7, W6 5 → 6 (fix), W8 6 → 7, W9 6 → 7, W10 4 → 5 → 7 |
| M | 6.50 | 6.92 | M1 4 → 6, M3 6 → 7 (fix), M4 6 → 7, M7 6 → 7, M9 6 → 7 (fix), M12 6 → 7 |
| A | 6.12 | 6.38 | A5 6 → 7, A7 5 → 6 |
| U | 5.80 | 6.00 | U2 0 → 5 (fix), U3 4 → 5 (fix), U9 6 → 7 (fix), U10 4 → 6 |
| P | 5.50 | 6.00 | P1 5 → 6, P4 5 → 6 (fix), P5 6 → 7 (fix), P7 5 → 7 |
| **Overall** | **6.02** | **6.40** | Equal-weight mean of the six unrounded category means |

U4 and P6 stay `?` pending play on an iPhone. M1 stays at 6 with a small
local population and scripted chat. P7 reaches 7 only after the fresh
run, death recovery, finish and Continue are all demonstrated.

## Not this round

- Full HUD revision, desktop bar customisation and new zone-map layers.
- A zone-wide mist, contact-shadow and ground-lighting pass beyond the
  selected approaches and Cold Hearth.
- New death animations and a full weight and reaction pass for each
  weapon.
- New economy sinks, loot tables and course medal balancing.
- New activities, regions and additional under-hill routes.

```json
{
  "room": "Mossgate",
  "slug": "mossgate",
  "author": "codex",
  "review_sha": "3fa7f64919a847b1077499d4aa4972a02abca252",
  "fix_first": [
    "Cover the cold boot",
    "Point at the next reachable objective",
    "Separate the ford and Millrace from Old Gulper",
    "Open the bounty board",
    "Make Bryony's stable work",
    "Make Burdock's root lift work",
    "Make Lamp Oil restore the flame",
    "Put the victory after Old Hush",
    "Restore desktop aim and keep heavy attack",
    "Keep the camera and talking bodies clear of solids",
    "Clear broken overlays and the blank Downs minimap"
  ],
  "borrows": [
    {"title": "Waymarked roads from the Hollow to the hills", "criteria": ["W10", "W9"], "source": "outside"},
    {"title": "Read the threat before committing to a swing", "criteria": ["M7", "G4", "A5"], "source": "outside"},
    {"title": "A Hollow with people to cross paths with", "criteria": ["M1", "M4", "A7", "U10"], "source": "Cratefall"},
    {"title": "Carry the flame through the Cold Hearth", "criteria": ["W5", "M12", "P7"], "source": "Nalati (clean room)"},
    {"title": "Make the waysides worth leaving the road for", "criteria": ["W8", "G2", "G5", "P1"], "source": "Cratefall"}
  ],
  "projected": {"G": 6.17, "W": 6.92, "M": 6.92, "A": 6.38, "U": 6.00, "P": 6.00}
}
```
