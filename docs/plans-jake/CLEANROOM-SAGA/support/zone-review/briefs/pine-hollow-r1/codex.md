# Pine Hollow round-1 brief

> Written by: codex
>
> **State:** draft, 2026-12-01.

Reviewed SHA `3602db843b9a5bd51addbb7f8dad2ca7a76cbd60`. Merged
overall **5.40/10**. All six categories are below 7. Animation and
detail is lowest, followed by polish and MMO play.

| G | W | M | A | U | P |
|--:|--:|--:|--:|--:|--:|
| 5.83 | 6.08 | 5.42 | 4.25 | 5.50 | 5.33 |

## Fix first

1. **Ground the lodge respawn.** A death at Hollow Lodge leaves the
   hunter 3.8 m up on the roof, with wolves stuck under the eaves.
   Put the checkpoint on clear ground inside the lodge's safe area.
   Die three times from the dock or Birch Run, including once while
   a wolf is still pursuing at the edge of the safe area. Each
   return lands feet-down, facing the path. Walk straight off the
   checkpoint and resume the tracked objective.
2. **Ground and separate the packs.** Birch Run wolves hang on the
   slope, and the mill pack piles onto one raised point. Give each
   creature a separate, walkable spawn and a route around steep
   ground. Across three fresh spawns at each site, pull and reset the
   entire pack. Watch feet stay on the bank, bodies pass each other,
   and shots hit visible torsos on both the slope and the flat.
3. **Cap attackers and warn before the hit.** Mixed packs can commit
   four attackers. Share two attack slots across melee, ranged, event
   mobs and boss adds. Count a slot from windup through the last
   damaging part of the move, including a shot in flight. Give
   Whitemuzzle's lunge and Greybark's heavy hit at least 0.8 s of
   legible windup, with a directional edge cue before off-screen
   impact. Pull a mixed pack, overlap the dock happening and the
   story pack, then repeat with boss adds. Log at most two committed
   attackers including the boss. Turn away from each legend and
   verify the warning comes early enough to step clear.
4. **Make the opening talk safe and visible.** Wolves reach Maren's
   porch, the talk camera misses her, and late-band stalkers roam
   close to the starter lodge. Keep the South Track spawn, the porch
   and its service area outside hostile pursuit, and keep high-band
   packs beyond starter destinations and their approaches. Frame
   Maren from the front three-quarter angle when talking. Pull a wolf
   toward the lodge, then finish her dialogue and open Bess's shop.
   Check for zero hits or enemies crossing the porch and a clear view
   of Maren's face in both phone orientations.
5. **Give ride exits space.** Whisper Landing and Glimmerdeep drop the
   hunter into active packs. Set each exit on a level, railed or
   walled landing with at least 5 m of clear walking space before a
   marked combat threshold. Ride three times per exit on an uncleared
   save. Step off, turn, and draw without taking a hit. Crossing the
   threshold on foot should still pull the pack.
6. **Clear the starter trail, banks and camera.** The lodge and dock
   diamonds lead through water. Dock boulders, the pond lip and the
   mill or ranger cabin approaches snag walkers. Point to the existing
   dry trail or bridge at those turns. Give the bank a walkable
   exit beside the dock and clear a continuous passage around the
   mill and cabin. Pull the camera in before it hits a boulder,
   trunk or wall and ease it back on exit. In each phone layout,
   follow the markers on foot from South Track to Maren to the dock,
   sprint round the mill and cabin both ways, and swim out at the
   dock. Swing the camera through a full orbit at the dock rock,
   mill wall and Heartpine roots. The hunter stays controllable and
   the view stays outside solid geometry.
7. **Keep dock and mill objectives actionable.** The dock diamond
   points at the rally spot after wolves spread, the lore page sits
   underwater behind them, and a distant boar can tick the mill
   objective. Mark the dock search area, update it as eligible
   targets move, and put the page on a reachable dry footing. Make
   the mill counter and its shown hunt boundary agree. Let the dock
   wolves scatter, finish the hunt by following the marker, and
   collect the page from the dock path. Kill a boar outside the mill's
   hunt boundary and one inside it. Only the local kill advances it.
8. **Make boss attempts winnable from full health.** The lookout,
   mine and crown fights reward repeated deaths by keeping boss
   damage. Reset boss health, adds and hazards on each retry and
   tune existing attacks and health against the weapon and ammunition
   available on the normal quest route. Give each heavy attack a
   way out from the position where its tell first appears. For each
   boss, force one loss and verify a clean reset, then record a
   full-health kill at the intended level on earned gear and a
   successful next quest step.
9. **Toggle desktop aim.** Right-click currently aims only while held.
   Draw the bow and a firearm in turn. Click and release once to stay
   in sights, click again to leave sights, then holster while aimed
   and confirm third person returns with aim cleared.
10. **Match prompts to the active input.** Touch shows a keyboard
    "E" and the landscape waypoint can cover the tracker or target
    plates. Show a tappable verb on touch and the bound key on
    desktop. At 402 × 874 and 874 × 402, use a door, a talk prompt
    and a ride prompt with touch. In the dock wave on landscape,
    verify the tracker, aim point and attack warnings stay readable
    and switch to a keyboard to check the key prompt.
11. **Offer Continue after a real save.** Fresh boot presents Continue
    before a journey exists, and a dev-session reload lost progress.
    On a clean profile, show New Journey and keep loading feedback
    visible until the player gains control. Start, finish a quest
    step, earn loot and reload the same origin. Continue must restore
    the same quest progress, level and pack. Confirm New Journey on
    that profile and check that it starts at level 1. Run the reload
    check in the player build and in a stable local dev session.

## Five borrows

### 1. Give each story boss an opening to shoot

**Expected lift** W5 6 → 7, M7 5 → 6 after repairs.

**Build**

Keep the three arenas and ranged weapons. Start each fight with a
deliberate step across its marked threshold. Show the boss and where
to fight in a skippable introduction of up to 4 seconds. Use two
phases at the lookout, two in the mine, and three on the crown.

- **Garrick Vane.** On the top landing, he marks one side before
  firing across it. Give the hunter 0.9 s to move to the other
  side. Below half health he shoots three marked bursts from behind
  a shutter, then opens it and exposes his upper body for 3 s to
  reload. Give the hunter a usable firing lane from each side.
- **Taproot Engine.** Its sweep leaves a safe aisle and ends with a
  4 s shot at the open vent. At half health the shell closes. Expose
  two amber pressure roots from opposite alcoves. Breaking both
  opens the shell for 5 s. The roots stay broken for the attempt and
  each subsequent sweep ends in another 5 s opening.
- **Hollow King.** Start with a charge that pins his antlers for a
  4 s side shot. At two-thirds health, two summons join while root
  lanes advance along the floor. At one-third health, use a widening
  ring with a visible gap, followed by 5 s of exposed chest. Distinct
  poses and floor shapes tell the hunter what to do before each
  move. The King and his summons share the two-attacker limit.

**Check.** Enter each threshold by choice. From a full-health start
on gear earned by that chapter, see every phase and land a shot in
each opening. Aim for 60–120 s for Vane and the Engine and 90–180 s
for the King in clean wins. Confirm all three award quest credit once.
In portrait, record 10 s on the crown from normal firing distance
with the King's head, the attack shape and the exposed target visible
in the same sequence.

**Source.** Cratefall's merged W5 note describes a deliberate portal
entry, an intro and three phases that change the target or the answer.
Its elite media notes a 2.6 s vulnerability window at
`docs/media/combat/elites/README.md` (showcase-zone-clean-room,
`26d30fc`). For M7, the catalogue's outside bar is the GW2 fair fight
with readable tells and answers.

### 2. Pay off the first Stillwater circuit

**Expected lift** W1 6 → 7, W6 6 → 7, W9 5 → 7, W11 6 → 7,
M6 5 → 7, U11 5 → 6 after repairs.

**Build**

Put Maren's bark-wolf hook within 2 min of New Journey. Send the
hunter to one wolf in a dry clearing with at least 8 m of clear
sightline. At the first bow draw, show how to hold and release using
the active input. Dismiss the lesson after a successful shot and keep
the desktop key list in Controls. After the first wolf, lead by two
fresh sign clusters to two more eligible wolves on the dry dock
approach, spaced so the hunter can fight each alone. Aim for the third
wolf by minute 8. On the dry return path, frame the Heartpine's crown
above the lake from a turnout. Put the existing lever-rifle unlock
on the one-time hand-in at Maren, with two full reloads of ammunition.
Place one level-appropriate encounter within a minute's walk so the
hunter can try it before stopping.

Place 24 first-time notices along the main circuit, roughly four
before the lodge, twelve from the lodge to the dock and eight on
the return. Use the bridge, lodge regulars, first wolf, dock, mill
view and Heartpine as anchors. Add two signs of the forest changing
per leg, such as a bark-scraped trunk and an interrupted deer trail
on the way in, wet paw marks and amber sap toward the dock, and a
fresh split rail and windblown songleaf on the return. Stage the
six clues around bends where the hunter has time to register them.

Make the first Howl over Stillwater a 150 s optional defence with a
short rebuilding action. A watch horn and rising lantern smoke mark
the dock. Start it on the first dock approach after the solo wolf,
and let later cycles run while the hunter is away. Three waves
threaten the dock lantern. Give the player a 3 s relight action
after the last wave and award 30 silver for finishing it. On failure
the flame stays out, a split lens sits beside it and the dock is
dim until the next cycle. Show one event clock while the player
participates, then return to the previous objective. The lookout
on the return path and the chapter hand-in work with either
outcome or if skipped.

**Check.** Walk two fresh 15 min routes at a normal pace, one taking
the defence and one sticking to the chapter. Log a new sighting,
place, NPC, event or reveal every 20–40 s on average, an interaction
every 1–2 min and at least one set piece between minutes 5 and 15.
Count the bridge, tracks, distinct encounters, signs of hollowing
and crown view when first seen, and use quiet stretches for travel
or dialogue. In both runs, turn in the chapter and fire the new rifle
before 15:00. Pick out the smoke from the trail at 45 m and identify
the horn from the lodge porch. Replay the event, time out on purpose,
see the lens and dim dock, then complete its next cycle. Draw the
bow again after a reload to check the lesson stays dismissed.

**Source.** Cratefall's merged W1 and M6 notes show an early quest
hook and a hunt, a level and a new attack style within eight minutes.
Its W6 and W11 notes show a world signal, guard clear, channel, payout
and explicit timeout. The catalogue's outside W9 bar (GW2 §4.4)
supplies the three timing bands. Brasscap's merged U11 note shows
contextual first-use hints matched to input.

### 3. Put hunters and working people at the lodge

**Expected lift** M1 3 → 5, M4 6 → 7, A6 3 → 5, A7 3 → 5,
U10 4 → 6.

**Build**

Distinguish three lodge regulars by silhouette and job at talk
distance. Give Maren a weather cape and field journal, Aldo a heavy
shoulder patch and pin apron, and Bess rolled sleeves and a divided
supply satchel. Give each a different face shape and two work beats:
Maren checks trail stakes and marks the journal, Aldo pins and
sorts notices, and Bess counts stock and packs bundles. Each turns
and gestures in conversation, then resumes work. Keep every
service reachable from its marked station as the regulars work.

Add two named local hunters on staggered 90–150 s loops. One comes
through Birch Run to check the board and the other hauls reeds
from the dock to the lodge. Give them a short exchange or greeting
when they cross. One diverts to the dock signal when it goes up,
stopping clear of the player's firing lane. Add a camp chat icon
with an unread badge and no preview over play. Use one camp channel
with up to two relevant lines per minute, prompted by a sighting,
the horn or its outcome. Provide two one-tap replies and a local
response to each. Opening chat clears the badge.

**Check.** Wait 3 min at the lodge. See all three work poses, both
hunters pass and one greeting. With labels hidden, identify the
three regulars at 5 m by shape and kit. Talk to each midway through
work and see them resume. Trigger Howl, watch a hunter divert, see
a line about the event, post a reply and see its response. Buy and
sell one item with the existing shop controls and verify a single
correct change to stock, pack and purse per transaction.

**Source.** Cratefall's merged M1, M4, A6 and U10 notes show named
adventurers on routes and at events, job-specific kits and quick
replies that actually post. The 9 s town walk appears in
`docs/media/clips/README.md` (showcase-zone-clean-room, `26d30fc`).
For A7, the catalogue's outside hub bar calls for work routines,
distinct idle and talk loops, and passing townsfolk.

### 4. Give common enemies readable bodies and motion

**Expected lift** A4 4 → 6, A5 5 → 6, P2 5 → 6.

**Build**

Refit four enemy families along the main route, one rare and the
final boss. Shape the wolf around its shoulder blades, narrow muzzle
and hocks. Give the boar a low wedge head, deep chest and bristled
withers. Give the Ashcloak Trapper a hunched load-bearing coat,
defined hands and a slung field kit. Joint the Canopy Sentinel
around curved branch limbs and a suspended amber heart. Give the
Amber-Eyed Wolf a split ear and an uneven ridge of bark across its
shoulders. Give the Hollow King a weighted neck, branching antlers,
load-bearing legs and bark that follows the ribcage and joints.
Keep the hollowing motif inside seams and scars so fur, cloth and
wood still read as different surfaces at arm's length.

For the four families and the King, author clear idle, travel,
windup, recovery, hit and fall poses. Let the wolf shift its weight
back before a pounce, the boar stamp into a charge, the trapper
brace before firing and the sentinel gather its limbs before release.
Keep planted feet and paws in place during weight shifts. A hit
interrupts the pose visibly, and the body falls before the existing
dissolve.

**Check.** At 2, 8 and 15 m, take portrait views from front, side
and rear and identify each family and the rare from silhouette
without tags or coloured glow. Watch one 10 s fight sequence per
family through windup and recovery, and one close King sequence.
Confirm grounded travel on the Birch Run slope, visible reaction to
one shot and a distinct fall on the finishing shot. Compare the
wolf and trapper beside the real trunks and rocks at the lodge
approach to judge the material match.

**Source.** Cratefall's merged A4 and A5 notes show that size, limb
count and weight distribution separate regular enemies, and that a
coil, charge or collapse reads as a distinct pose. The source
lineup is in `docs/media/combat/README.md` (showcase-zone-clean-room,
`26d30fc`).

### 5. Guide the hunter across the stacked realms

**Expected lift** W10 5 → 6 after repairs, U6 6 → 7, U7 6 → 7.

**Build**

Draw walkable roads, bridges and ride approaches on the existing
Forest, Mines, Canopy and Heartwood maps, using contours on the
surface and passages underground. Mark each transfer with paired
entry and arrival pins, destination layer and any access requirement.
Paint one line for the tracked journey, ending at the next reachable
transfer when the destination is on another layer. Show unexplored
parts with muted terrain and reveal names as the hunter arrives.
Keep the player's layer, the next segment and the destination in one
tappable legend.

On the minimap and in the world, show the next turn or threshold
and its walking distance. At every fork on the lodge–dock circuit
and each transfer approach, put one readable landmark or sign in
view by the time the hunter chooses a turn. Name both ends of the
Whisper Lift, Glimmerdeep cart and Heartwood entrance. Rail or
block marked path edges beside lethal drops.

**Check.** With the normal quest route unlocked, track a dock step
from the lodge, a mine step from the forest, a canopy step from the
mine and a Heartwood step from the canopy. Follow the next marker
on foot and use the indicated rides. At each layer change, check the
arrival pin and see the route continue on the new layer. Run the
forks and landings in both directions and verify that the route
avoids water shortcuts, closed transfers and lethal edges. At
402 × 874, read the map pin and next transfer without overlap and
see the legend, zoom and recenter work.

**Source.** The catalogue's outside W10 bar calls for roads that
lead, visible landmarks, protected drops and threats matched to
the route.
Brasscap's merged U6 and U7 notes show minimap terrain and a labelled
goal with a dotted route, legend and recenter. Its map is pictured in
`docs/media/hud/README.md` (brasscap-clean-room, `6bb9a5f`).

## Projected scores

Estimates assume the checks pass. The overall uses equal category
weight and unrounded category means. Phone touch (U4) and phone
performance (P6) stay unmeasured and are excluded from the means.
The merged review has no criterion at 0–2.

| Category | Merged | Projected |
|----------|-------:|----------:|
| G | 5.83 | 6.17 |
| W | 6.08 | 6.75 |
| M | 5.42 | 6.17 |
| A | 4.25 | 5.13 |
| U | 5.50 | 6.10 |
| P | 5.33 | 6.00 |
| **Overall** | **5.40** | **6.05** |

The middle value in a three-value change is the repair estimate.

- **G** G4 4 → 6.
- **W** W1 6 → 7, W5 6 → 7, W6 6 → 7, W9 5 → 7, W10 4 → 5 → 6,
  W11 6 → 7.
- **M** M1 3 → 5, M4 6 → 7, M6 5 → 7, M7 4 → 5 → 6, M8 4 → 5,
  M9 6 → 7.
- **A** A4 4 → 6, A5 5 → 6, A6 3 → 5, A7 3 → 5.
- **U** U6 6 → 7, U7 6 → 7, U10 4 → 6, U11 4 → 5 → 6.
- **P** P2 5 → 6, P4 3 → 5, P5 6 → 7.

## Not this round

- A rideable mount, climbing and ride time trials.
- A day–night cycle and late-game return events.
- A zone-wide cache and loot pass.
- The ranger's gear silhouette and the rest of the creature roster.
- Market Hall, Heartchamber and the dark stretch of the mine line.
- A loading-screen redesign, a quieter HUD and a full desktop HUD.
- Real-phone touch and thermal qualification.

Done when every repair and borrow check passes and a fresh,
unassisted run reaches the ending and returns to free travel.

```json
{
  "room": "Pine Hollow",
  "slug": "pine-hollow",
  "author": "codex",
  "review_sha": "3602db843b9a5bd51addbb7f8dad2ca7a76cbd60",
  "fix_first": [
    "Ground the lodge respawn",
    "Ground and separate the packs",
    "Cap attackers and warn before the hit",
    "Make the opening talk safe and visible",
    "Give ride exits space",
    "Clear the starter trail, banks and camera",
    "Keep dock and mill objectives actionable",
    "Make boss attempts winnable from full health",
    "Toggle desktop aim",
    "Match prompts to the active input",
    "Offer Continue after a real save"
  ],
  "borrows": [
    {
      "title": "Give each story boss an opening to shoot",
      "criteria": ["W5", "M7"],
      "source": "Cratefall"
    },
    {
      "title": "Pay off the first Stillwater circuit",
      "criteria": ["W1", "W6", "W9", "W11", "M6", "U11"],
      "source": "Cratefall"
    },
    {
      "title": "Put hunters and working people at the lodge",
      "criteria": ["M1", "M4", "A6", "A7", "U10"],
      "source": "Cratefall"
    },
    {
      "title": "Give common enemies readable bodies and motion",
      "criteria": ["A4", "A5", "P2"],
      "source": "Cratefall"
    },
    {
      "title": "Guide the hunter across the stacked realms",
      "criteria": ["W10", "U6", "U7"],
      "source": "outside"
    }
  ],
  "projected": {
    "G": 6.17,
    "W": 6.75,
    "M": 6.17,
    "A": 5.13,
    "U": 6.10,
    "P": 6.00
  }
}
```
