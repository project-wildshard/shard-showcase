# Round-1 brief: Nine Dragon Stack

Codex · 2026-12-17 · Round-1 review SHA
`344f9b5a3eadb1b6d6299730e476e523cfd19308`

**6.14 overall.** Polish 5.50 · UI 5.70 · Animation 6.00 · MMO 6.25 ·
Graphics 6.50 · World 6.92. Work first on how the Courier's journey
from Taiping Ward to the Crown holds up in play, from the narrow
streets to the Throat dive.

## Fix first

The review scored no criterion 0–2. Fix these breaks before adding the
five borrows.

**Already fixed since review.** `b0f0ff5` moved the final-fight
checkpoint inside the pagoda hub rim and made respawns resolve onto open
ground. `dbbad7c` corrected the buried level-1 Dragon Line landing and
checked all nine dock landings. The Fort Breach interaction and the
dragon's retry state still need work.

1. **Route to the next safe step.** The opening marker misses Sergeant
   Lam, then objective bearings send the Courier into the pawnshop and
   Rat Alley fronts, off Coin Well and the Lantern Market rim of the
   Throat, and into black water on the Sump approach. Lead to the next
   walkable turn, traversable crossing or dry landing. Mark and guard
   lethal edges where ordinary paths skirt them. Keep The Leap an
   explicit jump with a marked approach and pullout. Walk from spawn to
   Lam, to the pawnshop, around to Rat Alley, across Coin Well toward
   the Heart Pavilion, from Lantern Market toward the Seer and along the
   dry Sump route to the fort. Follow only the markers, and take a wrong
   turn on each level to check the route rejoins from where the Courier
   stands. None of the ordinary walks should end in a collision, drop or
   water hit.
2. **Make the Crown retry consistent.** Death in phase two lets the
   dragon re-engage and heal again every frame while the Courier is
   down, leaving a full bar in phase two. End the attempt on death and
   restart at full HP in phase one on intentional re-entry. Clear
   hazards, adds and queued attacks from the last attempt. Die once in
   phase two and once in phase three, stay down through the full death
   screen, and re-enter each time. The opening pose, health bar, attack
   cycle and first add wave must agree. Include one fall off the ring in
   that check and walk back from the existing pagoda checkpoint.
3. **Expose the Rat Alley tap.** The required wall tap in Cut the Taps
   sits inside a solid facade, with zero anchors visible from the alley.
   Put the tap on the street-facing surface with standing room and give
   the alley fire escape a visible grapple anchor. From street height,
   spot and use the anchor, reach all three taps and cut them by hand.
   Each press should count once and the last should bring out Rat King
   Lo.
4. **Give the Fort Breach door its own interaction.** At the door,
   Interact can choose the Dragon Line dock and send the Courier 270 m
   away. Give door and dock distinct standing points and prompts, with
   travel requiring a dock action and a destination choice. Test walking
   up to the door from both sides with the Line attuned. One press on
   the door prompt must start the breach on the same level. At the dock,
   choose and reach a destination on purpose. Hide the call action while
   the Line is asleep.
5. **Open Mr. Ho's counter.** The pawnbroker is walled in on both
   approaches. Open the frontage or bring the counter to reachable
   ground. Reach him from the south and from the square, finish his
   quest dialogue and make a trade on the same visit. Keep Trade
   available when a quest topic changes. At the teahouse and pawnshop,
   verify that ordinary dialogue opens on a deliberate interaction, that
   a turn-in waits for the player's choice, and that passing the counter
   leaves movement available.
6. **Keep the chase camera out of walls.** In the Rat King fight it
   hides both bodies, and the same problem recurs at the Heart Pavilion,
   in market dialogue and at the monorail station. Pull the camera clear
   of solids and frame the speaker or target. Fix the white speckle and
   ghosting over nearby enemies and clear the lamp from the monorail
   view. Test a full turn and a dodge against each Rat Alley wall, a
   talk beside a market pole, a turn under the pavilion roof and one
   station departure. Check portrait and landscape, including
   first-person aim at a near wall and the return to third person.
7. **Remove snags and enforce fair attacks.** Low barrels and awnings
   catch the Courier, enemies hang behind walls, and ranged, cast and
   elite attacks skip the melee limit. Give walking and lunging room on
   the Rat Alley and Lantern Market approaches. Block hits
   through solid fronts and give enemies a path around them or a clean
   disengage. Share two attack slots across melee, shots, casts, elites
   and adds. During the final fight count the dragon as one attacker
   while its move is live, with each tell clear before damage and a
   directional warning for a threat outside the view. In Rat Alley, on
   the Rain Well stair, at Red Pole Den, at the Storm Temple and on the
   Crown, pull a mixed pack, switch targets and dodge. Count at most two
   concurrent attacking sources through wind-up and impact, and show
   that a dodge in response to the warning works. For a Rat King swing,
   a gunner volley and a monk cast, identify the attacker and the move
   from the wind-up alone before checking the impact.
8. **Pay XP for earned kills.** The kill feed and XP can tick up while
   the Courier only climbs or falls. Walk one full stair flight and dive
   the Throat past live spawns without engaging, then cross back into
   the district. Check the kill tally, XP, loot and bounty counters stay
   steady through both transitions. Repeat by using the guandao or
   grapple to knock a foe off a ledge and check the earned kill pays
   exactly once.
9. **Make desktop aim a toggle.** Drawing the crossbow takes the camera
   into first person, but right-click aim ends when released. With it
   drawn, click and release once and verify aim stays set. Click again
   to leave aim. Repeat during a draw and after holstering and
   redrawing. Check the view settles smoothly, melee returns to third
   person and returning from a menu or a death leaves the aim state
   predictable.
10. **Keep feedback readable and ending controls live.** The level-up
    banner covers loot, the Sump hazard repeats its line and the ending
    card can intercept a bounty-board tap. Trigger a level-up with loot
    while an event is running and check that each message is readable in
    turn. Stay briefly in the water and check one warning per entry.
    From the completion card choose Walk the Stack, open an endgame
    bounty and accept it on the first deliberate press.

After the fixes, run a fresh level-1 save through all 22 main quests,
take one death on the Crown and beat the dragon by ordinary
inputs to the completion card. Walk the objective approaches and use the
actual grapple, glide, rides and doors. Confirm a saved Continue resumes
with the earned progress. On an iPhone 17 Pro, check portrait, landscape
and app-switch resume. Sample frame time and memory in the Square, a
crowded fight, downpour and crossings between levels. The aim is a
steady 60 fps, with streaming hitches and Safari reloads visible in the
run record.

## Five borrows, ranked

### 1. Finish the streets from every angle

**Expected** P1 6 → 7, P2 5 → 7, P3 5 → 7, G2 6 → 7, G3 6 → 8, G4 5 → 6
with the camera fix.

**Build**

Make a small kit of inked wet masonry, lacquered timber, paper and metal
fittings. Carry each material round its corners and under the walkways
where the grapple and umbrella take the Courier. Replace the bare
Porcelain Barracks slab with stone courses, drainage and guard fittings.
Give Rat Alley's fire escapes bracing and service hardware, give the
Lantern Market shutters a readable open and closed state, and lay a dry
edge of lit pilings and damp steps from the Sump landing toward the
fort. Let the nearest shop or bridge cast soft shadows on paving and
seat characters with contact shadows. Use separate pools of lantern
light and keep lit edges and enemy silhouettes readable through drizzle,
mist and the Blackout. Frame a recognisable landmark at each of those
four approaches and at the station exit.

Walk those five approaches, then take six views around each at play
distance, including a look back from a higher or lower route. Inspect
one ordinary lane on each of the other levels with the same material
pass. Include a grapple view under Rat Alley, the player at the Sump
waterline and combat silhouettes under the brightest lantern and during
the Blackout. The near walls and undersides should read as built
surfaces and the ground should visibly hold each footfall in light and
shade.

**Source** Sky Reach R2 ties the best for detail and finished materials.
Copy the treatment of both sides of a player-facing structure, such as
the rings, seams and bracing visible under Kitewick's market, and carry
the same palette into the menus. Signal Dunes R2 leads for lighting and
orbit polish. Copy its soft shadows at street scale and use its six-view
orbit at two sites as the minimum kind of inspection. The catalogue's
outside composition bar supplies the landmark framing and the
collision-aware camera. [Sky Reach R2, G2 and
P1](../../cleanroom-sky-reach-r2/REVIEW.md) · [Signal Dunes R2, G3 and
P2–P3](../../cleanroom-signal-dunes-r2/REVIEW.md) · [Outside bar, G4 and
P4](../../CATALOGUE.md)

### 2. Quiet the HUD and make the wait readable

**Expected** U2 5 → 7, U3 4 → 6, U5 6 → 8, U11 5 → 7. U4 stays unscored
until the device check.

**Build**

Open with an illustrated ink section of the Stack from Sump to Crown.
Use one short line of local lore and three readable progress stages tied
to actual readiness. Make the loading card visibly hand over to the live
title as soon as the game is ready.

Put one next-step chip under the minimap. Let a timed happening take the
slot until the event ends, then restore the tracked step. Use one
single-line toast for 2.5 s, with repeat loot counted together and
details available in the menu. Bring HP up in combat and fade it when
clear. Keep seven thumb buttons or fewer with the crossbow drawn,
including fire, and use contextual replacements for aim and reload. Keep
the stick, attack, dodge and jump in fixed safe-area-relative slots in
both phone orientations. Start with a primary about 18% of landscape
height and secondary targets at least 44 pt. On desktop give the hotbar
labelled binds and cooldowns, with a target frame, buffs and a small log
at the edges.

Teach three first uses at the place they happen. Light Granny Mei's
banyan anchor, point out the Rat Alley fire-escape anchor and teach the
umbrella at the safe approach to The Leap. Show input wording for the
current device and retire each hint after a successful use, including
after Continue. Inspect cold load, quiet travel, talk, melee, crossbow
aim, ride and a raid with loot in portrait, landscape and desktop. The
centre stays open for prompts, the waypoint and combat. Rotate while
aiming and check the same actions remain under the player's thumbs.

**Source** Sky Reach R2 shows how one control cluster changes in place
from foot to ranged, board and catch, and how the town and conversation
let the HUD recede. Its R2 review also shows why the event and quest
need to share one slot. Signal Dunes R2 leads for the detailed loading
card, desktop and first-use hints. Copy illustrated loading with named
tasks, the keyed bar and target frame from its boss view, and the single
toast that teaches an action where it is used. The phone layout follows
the catalogue's real-device bar. For the desktop aim fix, Signal Dunes
R2 also demonstrates two clicks with release between them. [Sky Reach
R2, U3–U4](../../cleanroom-sky-reach-r2/REVIEW.md) · [Signal Dunes R2,
U2, U5, U11 and M9](../../cleanroom-signal-dunes-r2/REVIEW.md) ·
[Outside bar, U4](../../CATALOGUE.md)

### 3. Give the Courier, cast and dragon recognisable silhouettes

**Expected** A1 6 → 8, A4 6 → 7, A6 5 → 7, A7 5 → 6, A8 6 → 7. The fight
fixes cover A5 6 → 7.

**Build**

Give the Courier's straw hat, red scarf, sleeve, coat hem and wrist hook
layered shapes that read on a phone. Show the jian, crossbow and one
fitted charm on the model and their actual grip in play. Give Lam,
Granny Mei and Priest Shek distinct faces, work clothes, props and
postures. Give each a two-stop routine near their usual station and two
timed gestures in their first conversation. Lam can check the arch and
return to his post, Mei can put down a kettle before pointing out the
hook and Shek can withdraw behind the shrine when a fight breaks out.
Keep each reachable for hand-ins during the routine.

Separate one set of look-alike enemies in each level band by profile or
equipment shape. In mixed packs the ranged or cast threat should read
before its plate appears. Give the Dragon of Nine Coils a shaped head,
overlapping lacquered coils and a tail that follows the weight of the
turn. Use different full-body silhouettes for rise, sweep and rest, with
the pearl visible during rest. Check the Courier's loadout and three
givers with plates hidden at dialogue and street distance. Check one
mixed pack per band on a phone and capture a 10-second view of the
dragon from the ring. The head, trailing coils and recovery should read
without the boss bar. Watch each giver go about both stops and use both
gestures during a conversation. Start a Blackout fight near Shek and
check he returns to the altar when the street is clear.

**Source** Sky Reach R2 ties the best for the hero, NPC models and
creatures. Copy the Warden's layered outline and gear shown on the body,
Oda's costume and prop doing the work of a nameplate, and the way one
short pass of Old Mossback shows both the creature's mass and how it
moves. Signal Dunes R2 leads for enemy silhouettes and NPC motion. Copy
its long-range enemy profiles and the way the market cast switches
between a work loop and a dialogue gesture. Its matching wind-up pose
and directional caption are useful for the fight fix. Cratefall R3 is
the only 7 for combat fairness. Copy its shared outdoor attack slots
and edge warning, and measure concurrent attacks the way Sky Reach R2
did in the Root Gallery, where 53 samples stayed at two or fewer.
[Sky Reach R2, A1, M7 and
A6–A8](../../cleanroom-sky-reach-r2/REVIEW.md) · Sky Reach media
`docs/media/clips/old-mossback-passes.mp4` (8 s) · [Signal Dunes R2, A4,
A5 and A7](../../cleanroom-signal-dunes-r2/REVIEW.md) · [Cratefall R3,
M7](../../cleanroom-cratefall-r3/REVIEW.md)

### 4. Draw nine street plans and show each crossing

**Expected** U7 5 → 7. Uses the safe routes built in Fix first.

**Build**

Open the Stack map on the Courier's current level. Keep the nine-level
strip, with level bands, as a way to switch between nine zoomable
top-down street plans. Give each plan a legend, named places and pins
for services, the tracked step and discovered finds. Fog the unexplored
lanes. Draw dry paths, well rims and black water distinctly. Selecting a
stair, lift, cable car or monorail connection should show the departure
and arrival on their respective levels and what the Courier needs to use
it. Selecting a quest or a service should draw the route, show total
distance by route and pin one next turn, with the destination floor
visible. Put the same local route leg and hazard edges on the minimap.

Check off-route starts at the Square, in Rat Alley, by the Lantern
Market rim and on a dry Sump path. From the map alone, plan to the
pawnshop and then to a quest two floors away. Follow a stair and a ride,
keeping the correct departure and landing through a level change. Test
the route while one relevant crossing is locked, then reopen the map
after it unlocks. At phone size each next stop should be readable
without zooming the whole map, and a tap on a service should pin that
service.

**Source** Sky Reach R2 ties the single-zone ceiling with a layered map,
fog, crossings the player can select, heights and a next-stop card. Copy
the crossing list and the per-leg cue. Signal Dunes R2 ties it with a
chart that gives distance by route and found a vendor round a walled
approach. For safe ground use the catalogue's outside bar for W10. Even
the closest of the three remasters, Nalati R2, wedged on its climb
during a route check. [Sky Reach R2,
U7](../../cleanroom-sky-reach-r2/REVIEW.md) · Sky Reach media
`docs/media/hud/map-p.jpg` · [Signal Dunes R2,
U7](../../cleanroom-signal-dunes-r2/REVIEW.md) · [Nalati R2,
W10](../../cleanroom-nalati-r2/REVIEW.md) · [Outside bar,
W10](../../CATALOGUE.md)

### 5. Make street leads pay off

**Expected** U10 4 → 7, M1 5 → 7, M4 6 → 8 with the counter fixes, M5 6
→ 7, M6 6 → 7, W8 5 → 7, W9 6 → 7.

**Build**

Add a Ward Dispatch icon with an unread badge. Give it three voices from
the city and three quick replies. A reply can ask Lam for a safe
crossing or ask an off-duty courier where they left a parcel. Make two
named couriers walk actual routes through the ward and market, and leave
three paper trail notes visible in the street. At least one reply should
drop a useful pin and one should offer a named lead the player can
decline. Keep incoming reports in the dispatch. Give shops Buy, Sell and
Buy Back with price, quantity and equipped comparison on the same
portrait screen.

Place three leads to existing finds on the Square–Rat Alley–Lantern
Market loop. Try a scrap of waxed paper by a fire escape, a note under a
teahouse cup and a strip of red cloth visible from a bridge. Each lead
points to a different reachable find, with a real pickup and an entry in
the journal. Put one in each quiet stretch the route now passes. Give an
early hand-in a choice of two workshop fittings that matter in the next
band, such as faster crossbow reload or a quicker jian recovery. Price
one within reach from starter fights, one lead and one sale. Make higher
tiers a material and cash choice by tuning the elite payouts against
those prices. Give the smith three optional late sinks across gear and
lacquer finishes, with prices based on the cash actually earned in a
fresh run. A player arriving at the Crown should have enough to make one
choice and a reason to save for the others.

Prove it in two 15-minute fresh walks. Log a new world notice about
every 20–40 s and an interaction every 1–2 min on average, including a
deliberate set piece and a clean stop at a hand-in or fitting by minute
15. Count discoveries, people and events from the street, excluding
repeat banners and loot lines. In one walk follow a lead without a map
pin, collect the find and spend the proceeds. In the other ask for a
pin, follow it, then buy, sell and buy back one item. Verify wallet,
bag, journal, unread badge and equipped stats after Continue. Walk to
all three finds without warps and check the broader collectible routes
for blocked pickups before using them in more dispatch leads.

**Source** Sky Reach R2's first chapter pays with a usable fitting, and
its optional cache behind Butterhorn's broken fence gives a world cue
before a map icon. Its media shows a timed reply and a map action in the
Reach panel. Signal Dunes R2 ties the best for shop, chat and the
economy. Copy a populated channel whose reply gives someone a usable
pin, and the earned purchase with a visible stat difference inside a
quarter-hour. Nalati R2 ties the best for pacing and is near the top for
exploration. Copy the shape of the Veil's visible trail into a found
place and a payoff, and its mix of travel, work and discoveries in the
first 15 minutes. [Sky Reach R2, W8, M6 and
U10](../../cleanroom-sky-reach-r2/REVIEW.md) · Sky Reach media
`docs/media/hud/README.md` (The Reach) · [Signal Dunes R2, M4–M6 and
U10](../../cleanroom-signal-dunes-r2/REVIEW.md) · [Nalati R2,
W8–W9](../../cleanroom-nalati-r2/REVIEW.md)

## Projected scores

Targets after fixes and borrows, with equal weight across six
categories. Deltas are from the merged review and count each criterion
once. U4 and P6 stay `?` and out of the averages until device evidence
exists. Polish reaches 7.00 if traversal, collisions and framing also
hold through the full run. A P4 score of 6 puts the polish projection
at 6.83.

| Category | R1 | V2 target | Changed criteria |
|---|---:|---:|---|
| P Polish | 5.50 | 7.00 | P1 6 → 7, P2 5 → 7, P3 5 → 7, P4 4 → 7, P5 6 → 7 |
| U UI | 5.70 | 7.00 | U2 5 → 7, U3 4 → 6, U5 6 → 8, U7 5 → 7, U10 4 → 7, U11 5 → 7 |
| A Animation | 6.00 | 7.00 | A1 6 → 8, A4 6 → 7, A5 6 → 7, A6 5 → 7, A7 5 → 6, A8 6 → 7 |
| M MMO | 6.25 | 7.08 | M1 5 → 7, M4 6 → 8, M5 6 → 7, M6 6 → 7, M7 5 → 7, M9 6 → 8 |
| G Graphics | 6.50 | 7.17 | G2 6 → 7, G3 6 → 8, G4 5 → 6 |
| W World | 6.92 | 7.42 | W8 5 → 7, W9 6 → 7, W10 4 → 7 |
| **Overall** | **6.14** | **7.11** | |

## Not this round

- A day–night cycle or broader changes to the blue-hour direction.
- New districts, dungeon wings, mounts or bosses.
- New event fail branches or a zone-wide event clock. Start with
  readable counters on the existing events.
- A full level-band and quest XP rebalance or con-colour overhaul. Fix
  unearned fall credit first.
- A new inventory system or player-to-player chat. The local dispatch
  and existing bag cover this build.

```json
{
  "room": "Nine Dragon Stack",
  "slug": "nine-dragon",
  "author": "codex",
  "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
  "fix_first": [
    "Route to the next safe step",
    "Make the Crown retry consistent",
    "Expose the Rat Alley tap",
    "Give the Fort Breach door its own interaction",
    "Open Mr. Ho's counter",
    "Keep the chase camera out of walls",
    "Remove snags and enforce fair attacks",
    "Pay XP for earned kills",
    "Make desktop aim a toggle",
    "Keep feedback readable and ending controls live"
  ],
  "borrows": [
    {"title": "Finish the streets from every angle", "criteria": ["P1", "P2", "P3", "G2", "G3", "G4"], "source": "Sky Reach R2, Signal Dunes R2, outside"},
    {"title": "Quiet the HUD and make the wait readable", "criteria": ["U2", "U3", "U5", "U11"], "source": "Sky Reach R2, Signal Dunes R2, outside"},
    {"title": "Give the Courier, cast and dragon recognisable silhouettes", "criteria": ["A1", "A4", "A6", "A7", "A8"], "source": "Sky Reach R2, Signal Dunes R2"},
    {"title": "Draw nine street plans and show each crossing", "criteria": ["U7"], "source": "Sky Reach R2, Signal Dunes R2, Nalati R2, outside"},
    {"title": "Make street leads pay off", "criteria": ["U10", "M1", "M4", "M5", "M6", "W8", "W9"], "source": "Sky Reach R2, Signal Dunes R2, Nalati R2"}
  ],
  "projected": {"G": 7.17, "W": 7.42, "M": 7.08, "A": 7.00, "U": 7.00, "P": 7.00}
}
```
