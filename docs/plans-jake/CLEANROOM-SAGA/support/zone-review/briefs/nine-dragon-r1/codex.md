# Round-1 brief: Nine Dragon Stack

**Author:** codex · **Date:** 2026-12-15
**Build:** V2, first build run after round 1
**Reviewed SHA:** `344f9b5a3eadb1b6d6299730e476e523cfd19308`
**Overall:** 6.14/10 · **Graphics:** 6.50 · **World:** 6.92
**MMO:** 6.25 · **Animation:** 6.00 · **UI:** 5.70 · **Polish:** 5.50
**Weakest first:** Polish, UI, animation.
Target 7 or more in all six categories.

## Fix first

**Already repaired since review.** `b0f0ff5` moved the Crown checkpoint
inside the pagoda rim and made death respawns resolve onto open ground.
`dbbad7c` settled Dragon Line arrivals onto open ground and made closed
gates solid before placing a save. `dbbad7c` and `ac07246` added and
refined automatic trap recovery. These repairs cover the checkpoint drop
and trapped arrivals. Fort Breach still needs to select the quest door,
and the dragon still needs a coherent retry.

1. **Guide the Courier along safe ground.** The bearing sends the
   Courier off the Coin Well and Throat rims, into the Sump's black
   water, and into fronts on the way to Rat Alley and the pawnshop.
   Start by pointing at Sergeant Lam's actual post. Guide by the next
   walkable turn or usable level crossing, respecting closed gates and
   showing the arrival level at a stair, lift or dock. Mark well edges
   and water on the minimap. Add rails or a clear break in the route
   where a marked path skirts a lethal edge, with a deliberate entry for
   The Leap. Follow the marker from the Square through Rat Alley and the
   pawnshop, then from the Coin Well and Lantern Market to the Sump and
   Fort Breach. Each leg must reach the active objective with zero
   accidental drops, water entries or collisions with frontage. Walk all
   22 main quests on these route rules, including when a gate is closed.
   Take the intended Throat dive separately and glide out onto its
   landing.
2. **Reset the dragon once per death.** On the Crown the dead Courier
   re-engages the Dragon of Nine Coils every frame, filling its HP while
   it stays in phase two. On death, end the attempt once, clear its
   active attacks and adds, and stage full HP, phase one and the opening
   posture together for the next deliberate engagement. Die in phases
   two and three, watch through the entire death interval, and retry
   twice. Each retry must start from the existing safe checkpoint with
   the same opener, no attack or add from the previous attempt and quest
   progress intact.
3. **Expose the Rat Alley wall tap.** A required tap sits inside a wall
   and the alley has no grapple anchor in view. Mount the tap on the
   exposed face and put one clearly visible anchor on the fire escape
   that serves it. From street level, take the intended grapple route
   and cut all three taps on touch and desktop. The prompt, hand reach
   and objective count must agree at each tap.
4. **Give Fort Breach its own interaction.** The dock steals the door
   prompt and sends the Courier 270 m away. At the threshold, the
   interact shown and performed must be the quest door. At the dock,
   offer travel only when the Line and the destination are available.
   Approach each from both directions and use the same interact control
   to enter the fort and, separately, to board the Line by choice.
5. **Open Mr. Ho's counter.** His plate and talk point sit behind solid
   frontage from both approaches. Set his counter and talk position on
   an open threshold or street-facing stall. Walk in from the north and
   south, talk from normal prompt range, and complete his required
   exchange with the Courier's feet clear of the frontage.
6. **Credit earned kills.** Falling through a well or climbing a stair
   can award kills and XP for enemies the Courier never touched. Give
   kill rewards only when the Courier caused the defeat, including a
   deliberate grapple or blow that sends a foe over a rail. Climb the
   Rain Well and dive the Throat with enemies active above and below.
   With no attacks, XP, money, loot and counters must stay put. Then
   defeat a foe directly and send another over a rail. Each must pay
   exactly once.
7. **Make desktop right-click aim toggle.** A press and release should
   leave aimed view engaged until the next click or holster. Verify two
   clicks with the crossbow drawn, holster to third person, and draw
   again with no stale aim state. Check that melee stays in third person
   and touch aim still works.
8. **Clear the camera and the lanes.** The Rat King fight disappears
   into a facade, poles obscure dialogue, the pavilion roof and a
   station lamp block the view, and near enemies wash the lower frame
   white. Pull the camera in on obstruction and ease it back when clear.
   Remove the prop snags at the Lantern Market and give a pursuing enemy
   a clear way around a wall or a clean disengage. Turn and fight
   through Rat Alley, circle the pavilion, talk at the pawnshop and ride
   past the station lamp. The lens must stay outside solids, the target
   and Courier must read in the fight, and pursuit must resolve from
   either side of the wall.
9. **Make talk, trade and turn-in deliberate.** Nearby dialogue can
   seize movement mid-walk, quest dialogue can hide trade, and hand-ins
   can fire before a reward choice. Passing a giver must leave movement
   alone. Open talk or trade by choice, keep both available during an
   active quest, and settle each reward once after confirmation. Walk
   past Mei, then accept, track and turn in her work and buy and sell
   during each quest state. Confirm a single reward and matching purse
   and bag changes.
10. **Make mixed fights fair.** Ranged, casting and elite attacks bypass
    the melee budget, and the Rain Well stair can deal unseen damage.
    Before adding enemy animations, put melee, shots, spells, elites and
    boss adds under one two-attacker budget per player. Count an
    attacking boss as one while its attack is active. Give off-camera
    attacks a directional warning before the hit. Check a mixed pack at
    the Red Pole Den, casters at the Storm Temple, the Crown approach
    and a dragon phase with adds. Record zero overlaps above two
    committed attackers and a visible warning before every off-screen
    hit.
11. **Stop HUD messages colliding.** Level-up, loot, Blackout and damage
    notices overlap or stack, and ranged mode adds a second fire button.
    Keep alerts in a single slot clear of both thumbs, combine repeated
    water warnings, and make the primary button fire the drawn weapon.
    In portrait and landscape, draw and holster during loot, a level-up
    and the Blackout. Check one fire control, zero UI overlaps and a
    readable active objective.

Run the repaired main line from a fresh save to the completion card at
normal strength, using the actual routes and interactions. Include a
death and Continue, a Crown retry and a hand-played final fight. After
**Walk the Stack**, open the endgame board. Record any page error,
unplanned fall, blocked step or lost progress.

## Five borrows

### 1. Finish the streets from every angle

**Lift:** P1 6 → 7, P2 5 → 7, P3 5 → 7, P4 6 → 7 after fixes, G2 6 → 7,
G3 6 → 7.

**Build.** Give each of the nine streets one play-distance finish pass
along its main approach, the adjacent back lane and the landing seen
from the next level. Start with Rat Alley, the Porcelain Barracks, the
Sump, the station and the Crown. Give each bare wall, deck and underside
a visible construction rhythm with courses, brackets, drains, repairs or
layered signage suited to its district. Give the Courier and nearby
props soft contact shadows. Preserve the blue-hour wash, keep lantern
bloom below the point that it eats faces, and use lit edges and
reflected light to separate the Sump's usable walkways from black water.
Frame the next landmark from the road and from the landing.

Capture a six-view check on each level: four headings at walking height,
one from the highest normal grapple or bridge view, and one up from the
street or ride exit below. Take the actual approach, then circle the
same corner in play. A floor passes when its focus landmark reads, its
wall backs and undersides hold up, and its new dressing leaves the
walking, grapple and camera clearances intact. Repeat in rain on the
Sump and Crown.

**Source.** Signal Dunes R2 ties the best room on G2, G3 and P1–P3. Copy
the Lastwater market's purposeful props and street-scale materials, the
way shadows seat things in the world, and the six-way Salt Road and
Wormgrave orbit check. Its own plain gate pillars are the surface to
catch here. For road composition and physical clearance, use the
catalogue's outside bar for G4, W10 and P4: landmarks visible from
actual routes, protected edges and a camera that pulls clear of solid
geometry.
[G2–G3, P1–P3](../../cleanroom-signal-dunes-r2/REVIEW.md)
[Catalogue](../../CATALOGUE.md)

### 2. A quiet HUD and a map of all nine streets

**Lift:** U2 5 → 7, U3 4 → 7, U5 6 → 7, U7 5 → 7, U11 5 → 7.

**Build.** Keep the nine-floor directory and open a zoomable street plan
for any floor. Mark stairs, lifts, docks, wells and water, with a
legend, fog over unexplored streets and searchable places. A tracked
quest or one placed pin gets a route with its walking distance, next
crossing and arrival floor. While walking, keep one next-step chip under
the minimap and one toast slot for 2.5 seconds. An active happening can
use the chip and return it to the quest when done. HP appears in combat.
Show the combat log and infrequent actions on demand. On desktop give
the key-labelled bar cooldowns and a compact selected-target frame. On
touch keep a maximum of seven thumb actions, a primary around 18% of
landscape height, and the rest at least 44 pt with fixed centres for
shared actions. Show a first-use hint in the current input language at
the first usable anchor, first safe glide, and first working dock. Each
hint appears once across Continue. Give cold loading a ruled-line
cutaway of the Stack, one short local line and named progress stages
tied to actual work.

From the Square, search for Ho and route to him. From Lantern Market,
pin Fort Breach and follow the displayed crossing to the right floor.
Check a cold boot and a walk → fight → aim → ride → talk sequence at 402
× 874, 874 × 402 and 1440 × 900 for safe-area clearance, stable shared
controls, one objective chip, one alert and a clear centre. Check touch
reach and rotation on a real phone before scoring touch feel.

**Source.** Signal Dunes R2's Chart shows a usable road around a wall,
distance by route and searchable services. Copy its desktop keys and
target frame, and its loading art, local line and named progress. Nalati
R2's drawn roads and water and tap-to-pin map show how terrain, hazards
and completion can read together. Signal Dunes shows the compact resting
state. Mossgate R3's U3 lead shows the missing combat-to-quiet
transition: HP and the large tracker fade and the event uses the
existing step slot.
[U2–U5, U7, U11](../../cleanroom-signal-dunes-r2/REVIEW.md)
[Nalati U7](../../cleanroom-nalati-r2/REVIEW.md)
[Mossgate U3](../../cleanroom-mossgate-r3/REVIEW.md)

### 3. Put working faces on the ward

**Lift:** A1 6 → 7, A6 5 → 7, A7 5 → 7, U10 4 → 7, M1 5 → 7, M4 6 → 7.

**Build.** Finish the Courier's face and hands, preserve hat and scarf
as the long-distance read, and show two earned gear pieces on the player
and in the Bag. Give Lam, Mei, Wong, Ho and Shek distinct profiles, work
clothes and tools that hold up in dialogue. Give each a recognisable
work idle and two gestures timed to their lines. Have three of them move
between two visible work stations, with the same conversation and
service at either station, and let Shek react to a fight at his altar.
Send two named couriers on short rounds through the Square and Lantern
Market, visibly delivering or taking shelter.

Put a small unread badge on a dedicated ward-radio icon. Keep reports in
the channel with three short replies. One asks for directions and offers
a usable map pin. Let the player trade directly at the teahouse and
pawnshop. Show owned versus selected gear beside price and quantity, and
give Buy, Sell and Buy Back predictable places on portrait. Watch one
full work round, talk to a giver at both stops, and recognise all five
named figures with their plates hidden. Follow the radio reply's pin.
Sell and buy back one stack and check the inventory and wallet agree,
including while a quest is ready to turn in.

**Source.** Signal Dunes R2 is at the bar or better on all six rows.
Copy Imra, Brask and Nettle's distinct faces, work props and settings,
Tamsin's line-timed gestures and the jobs that carry walkers between
stops. The earned garb visibly changes the hero, and the Road Channel
turns a quick reply into a pin. Copy that action and the shop's clear
stat comparison and buyback.
[A1, A6–A7, M1, M4, U10](../../cleanroom-signal-dunes-r2/REVIEW.md)

### 4. Let enemy poses give the warning

**Lift:** A4 6 → 7, A5 6 → 7, A8 6 → 7, M7 5 → 7 across the fix and this
pass.

**Build.** Start with the rats and Rat King Lo, Red Pole gunners,
jiangshi, Storm Temple casters and the dragon. Give melee, ranged and
casting roles in every band an outline and ready pose that read at phone
size, and give the rare or elite in each band at least one physical
distinction visible without its plate. Make every dangerous move read in
three beats: anticipation, impact and recovery. The gunner shoulders and
sights, the caster gathers and holds, and the King plants before the
sweep. Mark each danger area on the ground during anticipation and show
a directional edge warning when its source is off-camera. Give heavy
attacks at least 0.5 seconds of visible warning.
Shape the dragon's close plates, joints and feet so its coil gathers
before a lunge and settles visibly during the pearl opening.

In all six bands, identify the threat and dodge direction from portrait
wind-up frames with nameplates hidden. Measure wind-up, warning and
recovery in motion and play one mixed pack per band. In the Crown fight,
punish the pearl opening after dodging each major attack. Verify that
the added cues stay readable when two attackers commit together.

**Source.** Signal Dunes R2's Rusk, Cantor and jackal show how
silhouettes and distinct anticipations name the attack before the hit.
Its Singer shows how a segmented creature's weight reads from the lead
motion through the tail. Nalati R2's Tulpar makes a speed change visible
in stride and posture, a useful model for separating the dragon's
gather, burst and settle. Cratefall R3 clearly beats both on the
two-attacker rule. Copy its shared cap and off-screen edge arc, and
apply the cap to the Crown's boss-plus-adds case too.
[A4–A5, A8, M7](../../cleanroom-signal-dunes-r2/REVIEW.md)
[Nalati A8](../../cleanroom-nalati-r2/REVIEW.md)
[Cratefall M7](../../cleanroom-cratefall-r3/REVIEW.md)

### 5. Make the detour pay and give a reason to return

**Lift:** W8 5 → 7, W9 6 → 7, M5 6 → 7, M6 6 → 7, M11 6 → 7.

**Build.** Use the existing caches, scrolls and chests. Check the
approach and pickup of all 72, and give at least one per street an
in-world clue off its main route, a short optional traversal payoff and
a journal count. On the early route, let a counter worker mention a
missing delivery, give the player a visible trail of scratched enamel
route marks, and let the same find fill a collection entry and pay a
board contract. Use the quiet Rat Alley approaches and the Sump return
to space out sights, people at work and reachable finds. Time two fresh
15-minute walks. Aim for a new notice every 20–40 seconds, a meaningful
interaction every 1–2 minutes and a planned set piece within 5–15
minutes, with an earned hand-in or purchase as a clean stop. Count world
discoveries and encounters, leaving loot, chat and repeats out.

Give the first session an affordable smith improvement with a visible
stat change and a nearby fight that demonstrates it. Tune elite payouts
and add two late tiers of commissions that take cash and materials. Use
75k–137k 文 as the starting range for an end wallet. Price the complete
set of top commissions beyond one ordinary clear's spare cash. Keep one
useful late purchase possible from that clear. Give three distinct
reasons to return after the ending: refreshed board work, unclaimed
district finds and a repair commission due at the next typhoon window.
Let the blue-hour weather cycle advertise that window at docks and on
the board. Check the first purchase from a fresh wallet and use a
completion save to show all three return hooks and one board refresh.

**Source.** Nalati R2's Snow Lotus detour pays in a hidden approach, a
hoard and a vista, and its postgame points back to weather, work and
collections. Copy the short journey from environmental clue to discovery
and the three return hooks. Signal Dunes R2's first-session gear
purchase has a tangible stat gain and fits a 15-minute route with a
stopping point. Pine Hollow R2 does the rumour and reward hand-off more
concretely than either: talk gives a real location, the journal keeps
the clue, and the pickup pays twice by advancing a board contract.
[W8–W9, M11](../../cleanroom-nalati-r2/REVIEW.md)
[W9, M5–M6](../../cleanroom-signal-dunes-r2/REVIEW.md)
[Pine Hollow W8](../../cleanroom-pine-hollow-r2/REVIEW.md)

## Projected scores

Targets assume the checks above pass. The last step from P4 6 to 7
depends on clean walks and camera sweeps across all nine streets. U3 and
U10 have three-point lifts because their checks resolve persistent
clutter and add a working chat surface alongside trade. U4 and P6 stay
`?` pending real-phone evidence.

| Category | Reviewed → projected | Changed criteria from review |
|---|---:|---|
| G · Graphics | 6.50 → 7.00 | G2 6 → 7, G3 6 → 7, G4 5 → 6 (camera fix) |
| W · World | 6.92 → 7.33 | W8 5 → 7, W9 6 → 7, W10 4 → 6 (safe routing and reachable interactions) |
| M · MMO | 6.25 → 7.00 | M1 5 → 7, M4 6 → 7, M5 6 → 7, M6 6 → 7, M7 5 → 7, M9 6 → 7 (aim toggle), M11 6 → 7 |
| A · Animation | 6.00 → 7.00 | A1 6 → 7, A4 6 → 7, A5 6 → 7, A6 5 → 7, A7 5 → 7, A8 6 → 7 |
| U · UI | 5.70 → 7.00 | U2 5 → 7, U3 4 → 7, U5 6 → 7, U7 5 → 7, U10 4 → 7, U11 5 → 7 |
| P · Polish | 5.50 → 7.00 | P1 6 → 7, P2 5 → 7, P3 5 → 7, P4 4 → 6 → 7 (repairs, then the nine-street pass), P5 6 → 7 (Crown retry and progression checks) |
| **Overall** | **6.14 → 7.06** | Equal average of the six categories |

## Not this round

- New dungeons, weapons or traversal toys. Put the build time into the
  existing city and its approaches.
- Redesigning the Blackout and raid objectives or adding an encounter
  catalogue. The pass covers their fight readability and shared tracker.
- Real multiplayer and player-recorded ghosts. The ward radio and
  authored couriers cover solo presence.
- Rebalancing level bands or adding con colours and grey quest givers.
  Fix erroneous kill rewards first.
- Audio mix changes and a phone performance score. Device listening,
  touch feel and sustained frame time need real hardware evidence.

```json
{
  "room": "Nine Dragon Stack",
  "slug": "nine-dragon",
  "author": "codex",
  "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
  "fix_first": [
    "Guide the Courier along safe ground",
    "Reset the dragon once per death",
    "Expose the Rat Alley wall tap",
    "Give Fort Breach its own interaction",
    "Open Mr. Ho's counter",
    "Credit earned kills",
    "Make desktop right-click aim toggle",
    "Clear the camera and the lanes",
    "Make talk, trade and turn-in deliberate",
    "Make mixed fights fair",
    "Stop HUD messages colliding"
  ],
  "borrows": [
    {"title": "Finish the streets from every angle", "criteria": ["P1", "P2", "P3", "P4", "G2", "G3"], "source": "Signal Dunes R2"},
    {"title": "A quiet HUD and a map of all nine streets", "criteria": ["U2", "U3", "U5", "U7", "U11"], "source": "Signal Dunes R2"},
    {"title": "Put working faces on the ward", "criteria": ["A1", "A6", "A7", "U10", "M1", "M4"], "source": "Signal Dunes R2"},
    {"title": "Let enemy poses give the warning", "criteria": ["A4", "A5", "A8", "M7"], "source": "Signal Dunes R2"},
    {"title": "Make the detour pay and give a reason to return", "criteria": ["W8", "W9", "M5", "M6", "M11"], "source": "Nalati R2"}
  ],
  "projected": {"G": 7.0, "W": 7.33, "M": 7.0, "A": 7.0, "U": 7.0, "P": 7.0}
}
```
