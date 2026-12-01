# Cratefall round 1

Author: codex · 2026-12-01
Review SHA: `26d30fcb348449077632d7ba2daedcae1879bcee`
Overall: **7.07 / 10**. Weakest categories are polish, UI and HUD,
and animation, in that order.

| Graphics (G) | World (W) | MMO (M) | Animation (A) | UI and HUD (U) | Polish (P) |
|---:|---:|---:|---:|---:|---:|
| 7.67 | 7.42 | 7.17 | 6.88 | 6.80 | 6.50 |

## Fix first

The review scored no criterion 0–2. Clear these checks before the five
builds.

- **Keep the hero in view.** The follow camera enters rock in Rivet Row
  and at the Rock’s bend, and enters stalls, container walls and the
  Titan’s legs. Pull it forward before the lens crosses a surface and
  ease it back as space opens. Turn through 360° at each spot, walk the
  cave both ways and fight a full Titan phase at melee distance. Require
  zero inside-surface or lost-hero frames in third person. Separately,
  retest the suspect split view on desktop aim. Drawing the bow from the
  hip must give one first-person view, stowing it must restore the
  third-person view, and two right clicks must toggle aim on and off.
  Repeat ten times at a wall.
- **Limit attack pressure.** The first gate road, gate camp and
  supply-drop overlap put three or more attackers on Rook. Allow at most
  two simultaneous attackers across nearby groups, counting an elite
  that targets Rook as one. A robot keeps its place in that limit
  through its wind-up and active strike, including a shot already in
  flight. Waiting robots can reposition outside melee range. Run each of
  the three pulls twice in portrait. Require zero third attacks and a
  visible wind-up cue for each strike, including a directional edge
  warning while the attacker is off-screen.
- **Make elite openings readable.** A first-time player can die
  approaching Gatecrasher or reading Slag’s first exchange, and the side
  approach to Foreman Unit 7 pulls a live Sentry camp. Give Gatecrasher
  and Slag a clearly marked approach and at least one full second on
  their opening tell, with a safe lane a player can walk into from the
  opening position. Give Foreman a pull boundary clear of the
  neighboring camp. Enter each fight at its band’s intended level with
  ordinary gear. Require a readable first tell, one avoided first attack
  by walking and a clean solo Foreman pull from the side.
- **Clear hard snags and protect band gates.** The range fence, Blast
  Wall, Tallyline Signal Post, Pallet Docks alleys, Plumb Heights
  boulder, Physics Yard rear and the Rock’s bend block or catch the
  player. Walk and sprint each in both directions, including an angled
  approach. The marked lane must pass on foot and Rook must be able to
  back away from every contact. Mark the yard’s blocked rear as a dead
  end at the last fork. The range and Physics Yard arrows currently
  point through obstacles. On those approaches, check that the arrow
  leads through the usable opening. Recheck the earlier level-1 gate
  bypass by walking the entire locked perimeter and trying ledges,
  jumps and available traversal toys. Verify the intended route opens
  once eligible and that an out-of-band pack cannot hit Rook from the
  safe approach.
- **Keep the tracked quest.** Accepting the Grand Tour can silently
  replace First Day, and the tracker disappeared on the walk back. Track
  First Day, accept the Grand Tour, do the camp and walk through the
  gate to turn in. First Day’s current step must survive the walk and a
  save reload. A manual Track choice must take effect immediately.
  Closing a course or event must restore the chosen quest.
- **Make rewards match their prompts.** Ready bounties pay in the field
  while pointing to Tallyline’s board. Keep the completed bounty ready
  until the player claims it there. Kill the last target out of town and
  check that scrip and trophy totals change exactly once on claim,
  including across reload. For Waste Not, show salvage already in the
  pack on accept and let the player hand it in explicitly. Accept once
  with enough qualifying salvage and once with none, then finish both
  ways for one payout each.
- **Clear expired HUD state.** The Lock-up Puzzle clock follows Rook
  into the Rock and the tuning badge can sit for ten minutes. Hide the
  puzzle clock on leaving its boundary, finishing or failing. Give new
  tunings a brief notice and a persistent count in the pack that leads
  to the tinker. Leave the yard mid-run, enter the cave and return. The
  clock must follow course state, and two unspent tunings must remain
  findable after the notice expires and a reload.
- **Prevent text collisions.** Course expiry can paint OUT OF TIME over
  BROKEN, and a tuning badge covered GOLD CRATE. Trigger the two pairs
  deliberately, then coincide a level-up with a supply-drop alert.
  Require one fully readable notification at a time and clear space
  around combat tells, prompts and action buttons in portrait, landscape
  and desktop.
- **Hide diagnostics by default.** The green FPS counter appears in
  normal play. Launch a clean save in all three layouts and continue
  from title. Require zero debug overlays unless the player explicitly
  enables them.
- **Restore Vault floor, navigation and return.** Earlier QA caught a
  fall through the Training Vault floor, and its minimap goes black.
  Walk, jump and roll through all four rooms, both ways at every seam.
  Repeat after a death and a reload. Require zero fall-throughs or
  safety-net rescues, and a minimap with the current room, heading and
  reachable doorway. In narrow lanes, give the next turn priority over
  nearby pins. At the cave bend and in each Vault room, identify the
  next doorway at a glance in portrait with two adjacent points of
  interest on the map. Continue from a Vault checkpoint and leave
  through the portal. The expected outdoor robot camps must be present.
- **Make the Gauntlet entry repeatable.** A hand entry worked where the
  runner stuck on the porch. Walk the marked approach from the threshold
  into court one without a jump or detour, both by hand and with the
  runner. Require three clean entries apiece, with wave one starting
  once per entry.

## Five borrows

### 1. Quiet HUD and paced first shift

**Expected** — U3 5 → 7, W9 6 → 7.

**Build** — Keep one single-line chip under the minimap. Show the chosen
quest step there at rest and let a course or drop the player has joined
take it over for its duration. Give transients one 2.5 s slot and merge
identical notifications. Show health during combat and clear it within
three seconds of leaving combat. Keep chat behind its icon with a badge
that clears when read. Keep fight actions in their touch slots across
quests, drops and courses. Test 30 s on a safe street and one drop with
loot, combat and a timer in both phone layouts.

Leave 25–40 s free of mandatory prompts around the clock plaza after
the first return. On the longer walks, expose the range’s folding dummy
from the path and frame the first Signal Post’s lamp at its turn.
Keep the first supply drop as the big beat about six to eight minutes
into a normal first route. Let its beam and passing freighter do the
signalling from afar. On two fresh 15-minute runs, count new sights,
NPCs, places or events by game time. Target median gaps of 20–40 s for
notices and 60–120 s for interactions, with one major set piece in the
first 5–15 minutes and no forced interruptions on the quiet plaza
stretch. Count each drop’s arrival and resolution as one set piece and
exclude loot, chat and repeated messages.

**Source** — Outside bar. Jake’s HUD rulings specify one chip, one 2.5 s
toast, combat-only HP and a chat icon. The catalogue’s W9 pacing bar
times fresh play and counts discoveries and events.
[Catalogue, U3](../../CATALOGUE.md#u3-hud)

### 2. Route by the next visible turn

**Expected** — W10 6 → 7.

**Build** — Send the guide to a reachable turn or doorway before the
final destination. Test six legs. Walk from the clock plaza to the first
east camp via the gate, from the plaza to the range through the fence
opening, and from Tallyline to the Pallet Docks gate. Then follow the
usable ramp from the Docks to Plumb Heights, the Physics Yard front to
its signed exit, and the Rock approach to the mouth of the squeeze. For
the cave, use the entrance and bend as turns and preserve the glow as
the secret’s clue. Give each ambiguous junction one readable yard sign
or lamp visible at least 8 m before the turn. Rail lethal edges on these
legs. Offer a stopping point on the safe side of each locked gate. For
each leg, follow the guide on foot on the intended route, then start up
the wrong branch and check that the guide leads back within one turn.
Require zero guides through solid walls, collisions on the marked lane,
or gate bypasses.

**Source** — Outside bar. The path test calls for an always-visible
landmark, protected lethal edges and steadily rising band danger on
roads that lead somewhere.
[Catalogue, W10](../../CATALOGUE.md#w10-built-well)

### 3. Get levels out of robot kills

**Expected** — M2 6 → 7.

**Build** — At level 1, give enough experience for level 2 in four to
six on-level Mite kills before Odell’s hand-in. Award all level XP
through robot kills across the six bands. Keep quests, courses and
discoveries worth doing with their scrip, medals, equipment and
unlocks. At each gate, tune the band’s main jobs and one nearby
optional on-level camp to bring a player to the requirement without
repeating the same spawn. Use the existing band ranges on the entry
placard and zone map. Colour the
enemy level badge by difference from Rook. Use grey at −4 and below,
green at −3 to −2, yellow within one level, orange at +2 to +3, and
red at +4 and above. Keep the level number visible and give orange and
red badges different chevron counts. An available job has a yellow
exclamation mark and a level-locked offer has a grey mark with the
required level. Check all five badge bands and check both quest marker
states on the same giver before and after levelling. Log XP by source
from the first camp through both early gate checks, then repeat the
per-band check once in each later band.

**Source** — Mossgate. Its first pack gave level 2, five relative level
colours distinguish enemies, and two quest givers were visibly
level-locked at the start.
[Mossgate review, M2](../../cleanroom-mossgate/REVIEW.md)

### 4. Close the Titan shift

**Expected** — P7 6 → 8.

**Build** — Let Rook loot the strongbox and turn in Cratefall at
Brasswick. On hand-in, sound the clock plaza’s bell once to close the
shift and show a stamped Proving Yard completion card. Show four earned
stats on it. Include final level, registered Signal Posts, course medals
and Tally Book finds. Put one Continue button on the card to return to
the plaza, with the completed entry and After Hours link available in
the Tally Book afterward. Play one fresh level-1 save through all six
bands, the Vault, the Gauntlet, the Titan, the strongbox and the
hand-in. Log normal play or the explicit XP multiplier if a runner is
used. Cause one earlier death and verify that respawn keeps earned
progress and permits completion. Check that the four counters match the
finished save and that Continue from title after a reload preserves the
completed entry with one trophy and one payout.

**Source** — Nalati. Two level-1 runs reached its boss and a four-stat
ending card. Earlier deaths returned play to a checkpoint and title
Continue restored the finished save.
[Nalati review, P7](../../cleanroom-nalati/REVIEW.md)

### 5. Give Rook readable weight changes

**Expected** — A2 6 → 7.

**Build** — Give Rook a visible push-off, a planted braking step and a
weight shift on a hard turn. Let the scarf lag the shoulder turn and
settle after the stop. Add a distinct soft-knee landing and a ladder-top
step that plants a boot on the deck before Rook takes the next stride.
Keep the grounded boot fixed to the surface through the supporting part
of the stride. Capture four short uninterrupted passes in portrait.
Start, sprint, turn 90° and stop in the plaza. Jog uphill and down in
Plumb Heights. Drop from a low step at the Physics Yard. Climb onto the
deck at the Climb Yard. Repeat each twice. Read the poses at normal
speed, then check that planted boots slip at most 10 cm during contact,
and that a sharp turn keeps Rook and the next footing visible in one
continuous view.

**Source** — Nine Dragon (clean room). Distinct starts, stops, landings
and traversal poses read on the move, with scarf motion following turns
and acceleration. The walk study is eight seconds at portrait play
scale.
[Nine Dragon review, A2](../../cleanroom-nine-dragon/REVIEW.md)

## Projected scores

All criterion changes are below. Subtotals use full precision. U4 and P6
are unmeasured pending real-phone touch and frame-rate checks.

| Category | Fix-first changes | Borrow changes | Projection |
|---|---|---|---:|
| G | — | — | 7.67 |
| W | — | W9 6 → 7, W10 6 → 7 | 7.58 |
| M | M7 6 → 7 | M2 6 → 7 | 7.33 |
| A | — | A2 6 → 7 | 7.00 |
| U | U6 6 → 7, U11 5 → 6 | U3 5 → 7 | 7.20 |
| P | P4 6 → 7 | P7 6 → 8 | 7.00 |
| **Overall** | | | **7.30** |

## Not this round

- A full surface and set-dressing pass on the west courses, Docks and
  exposed rock faces.
- New work routines and more expressive conversations for Brasswick’s
  townsfolk.
- A broader pass on rare frequency, night-shift silhouettes and Arc
  Field’s enemy mix.
- A long scrip sink and a full retune of early shop prices and gear
  unlocks.

```json
{
  "room": "Cratefall",
  "slug": "cratefall",
  "author": "codex",
  "review_sha": "26d30fcb348449077632d7ba2daedcae1879bcee",
  "fix_first": [
    "Keep the hero in view",
    "Limit attack pressure",
    "Make elite openings readable",
    "Clear hard snags and protect band gates",
    "Keep the tracked quest",
    "Make rewards match their prompts",
    "Clear expired HUD state",
    "Prevent text collisions",
    "Hide diagnostics by default",
    "Restore Vault floor, navigation and return",
    "Make the Gauntlet entry repeatable"
  ],
  "borrows": [
    {"title": "Quiet HUD and paced first shift",
     "criteria": ["U3", "W9"], "source": "outside"},
    {"title": "Route by the next visible turn",
     "criteria": ["W10"], "source": "outside"},
    {"title": "Get levels out of robot kills",
     "criteria": ["M2"], "source": "Mossgate"},
    {"title": "Close the Titan shift",
     "criteria": ["P7"], "source": "Nalati"},
    {"title": "Give Rook readable weight changes",
     "criteria": ["A2"], "source": "Nine Dragon"}
  ],
  "projected": {"G": 7.67, "W": 7.58, "M": 7.33, "A": 7.00, "U": 7.20, "P": 7.00}
}
```
