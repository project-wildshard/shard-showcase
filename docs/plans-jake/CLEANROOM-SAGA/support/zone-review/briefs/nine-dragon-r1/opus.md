# Round-1 brief: Nine Dragon Stack

> Written by: Claude (opus writer)

| Field    | Value                                                   |
|----------|---------------------------------------------------------|
| Room     | Nine Dragon Stack (九龍疊城), slug `nine-dragon`          |
| Repo     | `~/projects/game-demos/nine-dragon-clean-room`          |
| Review   | `cleanroom-nine-dragon/REVIEW.md`, merged 2026-12-01    |
| SHA      | `344f9b5a3eadb1b6d6299730e476e523cfd19308`              |
| Author   | opus                                                    |
| Date     | 2026-12-17                                              |
| Round    | 1: the room's first build run (V2) works from this      |

| Category                          | Score |
|-----------------------------------|------:|
| G Graphics                        |  6.50 |
| W Good zone, content, world       |  6.92 |
| M Good and fun MMO                |  6.25 |
| A Well animated, well detailed    |  6.00 |
| U UI and HUD                      |  5.70 |
| P Polished, no slop               |  5.50 |
| **Overall**                       |  6.14 |

**Weakest categories, in order:** P (5.50), U (5.70), A (6.00), then
M (6.25). The weakest rows: W10 4, P4 4, U3 4, U10 4, then G4, W8, M1,
M7, A6, A7, U2, U7, U11, P2 and P3 at 5.

**Aim:** every category at 7 or more, weakest first. The fix-first
list clears the broken mechanics (most of them sit in W10, P4, P5 and
M7). The five borrows then go at U (map, HUD, chat, loading), P (the
camera and a polish pass), A (NPC life, enemy tells) and M (fair,
readable fights, presence). The projection below lands short of 7 in
G, A, U and P; it says why.

## Fix first

Everything here is broken today and comes before new work. Each item
says what is wrong, where a player meets it, and the check that shows
it is fixed.

**Already fixed in the build since the reviewed one, no work needed:**

- The revive after a death in the final fight dropped the Courier 19 m
  below the checkpoint. The final fight's checkpoint now stands inside
  the hub's rim (commit b0f0ff5). The dragon's heal (item 2) is not
  fixed.
- Loaded games start on open ground, a no-progress watch frees a stuck
  Courier, Settings has an Unstuck button, and the black water returns
  the Courier to the last safe open ground (b0f0ff5, dbbad7c,
  ac07246). This helps stability but fixes none of the items below.

**1. The waypoint walks off ledges, into the black water and at
walls.** The waypoint is a straight bearing. It leads off the Coin
Well, off the Throat's rim from the Lantern Market down to the Sump,
into the Sump's black water, and straight at solid shopfronts on the
way to Rat Alley and the pawnshop. The very first waypoint points at
the square's centre, not at Sergeant Lam 30 m behind it. Route it
along walkable ground instead: it points at the next stair mouth,
bridge, lift, dock or alley turn, and names that leg ("Down the Coin
Well stair", "Cross the red bridge"). It never points across a well
or at a wall. A deliberate dive stays a choice the player makes, never
the way the arrow leads.
*Check:* on a fresh save in phone portrait, a bot that only follows
the waypoint walks from Nine Dragon Square to each of the first eight
main-quest targets with 0 falls off a level, 0 entries into water and
0 stalls of 3 s or more against a solid front. The first waypoint
points at Lam.

**2. A death in the final fight heals the dragon to full.** When the
Courier dies on the Crown, the Dragon of Nine Coils keeps re-engaging
the dead Courier and heals 15 % each time, so it climbs back to full
health while it stays in phase two. The player meets it on any retry
of the final fight. Choose one rule and keep it: on the Courier's
death the dragon either resets health and phase together, or keeps
both as they were.
*Check:* bring the dragon under 50 %, die, and return. Its health and
phase on return match the rule: never full health in phase two.

**3. A required wall tap sits inside a solid wall.** In "Cut the
Taps", one of Rat Alley's wire taps sits inside a facade's solid
collider. No grapple anchor is in view inside the alley, so the step
takes a minute of fumbling or can't be done. Move the tap onto the
open face of the wall, at reach from the ground or from a ledge you
can get onto. Add two or three grapple anchors on the alley's fire
escapes.
*Check:* each tap's interact prompt shows from walkable ground. A bot
cuts all three taps from the alley mouth in under 60 s. From inside
the alley at least two anchors show the grapple marker.

**4. The Fort Breach door loses its interact to the Dragon Line
dock.** At the Fort Breach the interact button takes the Dragon Line
dock instead of the quest door and flies the Courier 270 m away. When
two things share a spot, the quest step wins, the prompt names what
it will do, and the two spots sit at least 4 m apart. The same rule
for the dock's own prompt: "Call the Dragon Line" shows only when the
line is awake and travel will work.
*Check:* stand at the Fort Breach and press interact: the door opens
every time, in 10 of 10 tries. No interact prompt anywhere names an
action that then does nothing or does something else.

**5. Mr. Ho the pawnbroker is walled in.** Mr. Ho's nameplate and
interact point sit behind solid shopfront on both approaches. Open his
counter to the street, or move him to it.
*Check:* from the square, walking only, the Courier reaches Mr. Ho's
prompt in under 40 s, and his shop opens.

**6. Kills and XP come in while the Courier is only climbing or
falling.** Enemies left on a level below the Courier die as falls and
still pay kills and XP, so levels come with no fight. Only a kill the
Courier caused pays: a hit, a throw over a rail, a hazard the Courier
set off.
*Check:* climb one stair flight and dive the Throat from The Leap with
no fight. The kill count and XP don't change.

**7. Ranged, cast, elite and boss attacks ignore the two-attacker
budget.** Ordinary melee is held to two attackers at once, but
gunners, casters, elites and the dragon's adds skip that budget. The
Crown aggroes eight at once (902 HP to 0 in about 3 s). Gunners at the
Red Pole Den and casters at the Storm Temple fire together. On the
Rain Well stair, HP fell from 66 to 12 with no attacker on screen.
Put every attack kind through one budget: at most two enemies
committing an attack on the Courier at a time, bosses aside (a boss's
adds count). Others hold, circle or reposition. Pull no more than one
pack at a time on the Crown's ring.
*Check:* sample 60 s of fights at the Red Pole Den, the Storm Temple
and the Crown ring, once a second. No sample has more than two
non-boss enemies in an attack wind-up or attack at once.

**8. Desktop right-click aim is a hold.** On desktop, aiming the
crossbow lasts only while the right button is held. It must be a
toggle: one click into first-person aim, one click out. Touch is
unchanged.
*Check:* on desktop, right-click once and let go: aim stays on.
Right-click again: it returns to third person. The camera blend goes
0 to 1 and back to 0.

## Five borrows

Ranked by how much they lift the weakest categories (P, U, A, then M)
and the W and M scores.

### 1. The Stack drawn: a level-by-level map, routed legs and a loading screen worth looking at

**Lifts:** U7 5 → 7, U9 7 → 8, U6 7 → 7 (the minimap's danger edges;
see the projection), U2 5 → 7. With fix-first item 1 it holds W10 at 6
and supports W1, W9 and M6.

**Build:** The map today is a list of nine levels. Make it a map you
can plan a route on.

- **One plan per level.** The map opens on the Courier's level as a
  top-down ink plan: streets, alleys, buildings as blocks, the wells
  as open rings with their rims drawn, stair mouths (up and down
  arrows), lifts, cable-car and monorail stops, Dragon Line docks and
  the black water. A strip of nine level tabs down the side (Sump to
  Crown, with each level's band) switches plans in one tap. A tenth
  tab, "The Stack", shows a side cutaway of all nine levels with the
  five wells, the stairs, the lifts and the rides as the links between
  them.
- **Fog, pins and a legend.** Streets you haven't walked are fogged.
  Discovered places are named on the plan; givers (! and ?), vendors,
  the bounty wall, shrines, docks and found caches have pins; a
  legend explains every pin. Tap a place to pin it; the waypoint then
  routes there.
- **The route as legs.** The tracked step is drawn on the plans as a
  dotted route, and a route card lists it as legs with the level of
  each: "Taiping Ward → down the Coin Well stair → Lantern Market ·
  3 legs · 180 m by route". The quest chip on the HUD shows only the
  current leg, and the waypoint points at that leg's end. It changes
  to the next leg as each is reached.
- **The minimap marks danger.** Well rims and the black water are
  drawn in a warning colour, and stair mouths carry an up or down
  arrow. When the target is on another level, the rim marker turns
  into an up or down arrow with that level's number, not a cluster.
- **The loading screen.** On boot, show the Stack cutaway in ink and
  wash, with a line of the city's lore that changes each load (a ward
  notice, a teahouse saying, a rumour about the dragon), and the load
  steps named in the city's own words ("Lighting the Lantern Market",
  "Filling the Sump", "Waking the Dragon Line") over the gold progress
  line. Write at least eight lore lines.

*Check:* on any level, the map opens on that level's plan, and each of
the ten tabs opens in one tap. Every discovered place on a level shows
on its plan. Unwalked streets are fogged. Each pin kind is in the
legend. For each of the first eight main-quest steps, the route card
lists the legs with their levels and a distance by route, and
following the legs reaches the target. The minimap shows the rim of
every well and the black water within its radius. Five boots in a row
show the loading cutaway, a lore line (no repeat in five) and named
steps.

**Source:** Sky Reach R2 above all (U7 8). Its map has layers by
height (All, Underglow, Road, Heights), fog, altitude bands, route
legs with heights and selectable crossings, and a route card
("Descend the east stairs to the wharf · Rope bridge · 258 m → 253 m
· 2 legs"). Its waypoint "names each leg ('Go around the shaft to the
signed arch') and points at single bridges, stairs and vents, never
across empty air" (W10 note). Copy the layers-by-height idea (here one
tab per level), the leg card and the rule that the arrow never points
across air. Media: `sky-reach-clean-room/docs/media/hud/map-p.jpg`.
Signal Dunes R2 (U7 8) adds the distance by route ("318 m by route ·
Join the marked Bone Road"), search and the discovery list. Signal
Dunes R2's loading screen (U2 8) is the shape for the last part:
"location art behind a lore line, a 'trace the sand' toy and named
tasks ('Finding firm ground')". Skip the toy; copy the art, the lore
line and the named steps.

### 2. A HUD that rests, and the ward radio behind one icon

**Lifts:** U3 4 → 6, U10 4 → 6, U11 5 → 6, U5 6 → 7, M1 5 → 6,
M4 6 → 7.

**Build:** Two halves: a HUD that goes quiet when nothing is
happening, and a chat that is an icon with a badge.

- **At rest** (no enemy within 20 m, no damage for 4 s): only the
  minimap with the level name, a one-line quest chip (the current leg
  and its count) and the thumb buttons. HP, stamina, XP and the level
  badge fade out after 4 s and come back on damage, on a fight, or
  while a value changes. A new or changed step opens the full tracker
  card for 4 s, then it shrinks back to the chip.
- **One toast slot.** Loot, XP, cash and system lines share one slot,
  one line at a time for about 2.5 s. Repeats merge ("Scrap Iron ×3",
  "The black water bites ×2") and never stack. Banners (level-up,
  area, quest) queue and never cover the toast or each other.
- **One event slot.** A happening takes over the quest chip's slot
  with a single counter and its timer. Its own job and a quest step
  that shares it show as one counter, not two.
- **The ward radio.** Givers already call the Courier on the radio.
  Make it the chat: a radio icon by the minimap with an unread badge,
  which opens a panel with three tabs. Calls holds messages from named
  people, each with a portrait, the time left to answer and two or
  three one-tap replies that do something ("On my way" pins the place,
  "Show on map", "Not now"). Street holds city chatter: ward-watch
  notices, rumours, happening alerts and the odd joke. Log holds the
  fight and loot history that used to stack on screen. On desktop the
  radio is a small chat window with the same tabs, closed to one line
  by default.
- **Shops one tap from the vendor.** A vendor's interact prompt has a
  "Shop" button that opens the shop at once, whatever quest talk the
  vendor also has.
- **Hints once.** The first use of the grapple, the umbrella, the
  dive, the crossbow aim and the Dragon Line each gets one short hint
  in the toast slot. The grapple's hint marks the first anchor in
  view. Each hint never shows again on that save. Move the paragraph
  of touch instructions out of Settings into those hints.

*Check:* walk 30 s in Taiping Ward with no enemy near, in phone
portrait. The screen shows no HP bar, and nothing is drawn between 30
and 70 % of the width and 22 and 75 % of the height except prompts and
the waypoint. In a fight with loot dropping, never more than one toast
line shows. Over the first 15 minutes of a fresh save, at least four
calls arrive, and at least one reply sets a map pin. The Street tab
gets a line at least every 2 minutes. Every vendor opens its shop
from the first prompt. Each first-time hint shows once and not again
after a reload.

**Source:** Mossgate R3 for the resting HUD (U3 7, the only room at 7;
Sky Reach R2 and Signal Dunes R2 are at 6): "HP and the large tracker
fade in quiet legs and HP comes up in combat; an event can take over
the next-step slot". Sky Reach R2 for chat (U10 7): "Chat is an icon
with a badge that opens the Reach (Calls, Journey and Battle tabs,
mute)". Its call cards carry a portrait, the time left and three
replies ("I'll meet you there", "Go ahead", "Show on map"). Media:
`sky-reach-clean-room/docs/media/hud/reach-p.jpg`. Copy the icon, the
badge, the tabs and the replies. Sky Reach's calls list was empty when
its reviewers checked, so the amount here (four calls in 15 minutes)
is the fix for that. Signal Dunes R2 for hints (U11 7): "Hints come
once in the toast slot and teach move, attack and recovery in
context". Its Road Channel replies gave a useful pin (U10 note).

### 3. Fights you can read: named wind-ups, a target frame and an off-screen warning

**Lifts:** M7 5 → 7 (with fix-first item 7), A5 6 → 7, W5 7 → 8 (with
fix-first item 2), U5 (part of 6 → 7 above).

**Build:** With the budget fixed, make every attack that hurts
readable before it lands.

- **Named wind-ups.** Every ranged, cast, elite and boss attack, and
  any ordinary attack that can take more than 20 % of the Courier's
  HP, has its own wind-up pose of at least 0.5 s: a gunner shoulders
  and steadies, a paper bride sways back before the hop, a storm monk
  raises the talisman, the Rat King lifts his pole two-handed. Each
  shows a short caption by the target frame naming the move and its
  side ("Visor gunner takes aim · left", "Rat King's pole sweep ·
  behind"). The caption sits at the top, never mid-screen, and only
  for moves that can hurt.
- **A target frame.** At the top, in a fight: the locked foe's name,
  level, health and the name of its next move when it starts winding
  up. Elites and rares carry their tag.
- **An off-screen warning.** When an enemy off screen or behind the
  camera winds up an attack on the Courier, a red ink stroke shows at
  the screen edge on that side at least 0.5 s before the hit.
- **The dragon's tells.** Each of the dragon's attacks (rise, sweep,
  slam, breath) gets its own caption and ground mark at least 0.8 s
  before it lands. A hit on a coil shows a cut (an ink slash, a spray
  of sparks off the scale, a short hit-stop), not only a flash.

*Check:* in 10 sampled fights across six bands, every hit of more than
20 % HP had a caption or ground mark at least 0.5 s before. Every hit
from off screen had an edge warning first. Over a 15-minute session
the Courier takes 0 hits from an attacker that gave no tell. The
Rat King's sweep and every dragon attack can be dodged on reaction by
a player who watches the caption: a scripted dodge on the caption's
start avoids 9 of 10.

**Source:** Signal Dunes R2 (M7 6, A5 7; telegraphs scored "first
class"): "named moves ('TURNING CHARGE', 'HEEL STAMP'), directional
captions ('A jackal gathers to leap · left', '· behind'), ground
cones". Its A5 note: each enemy has "its own anticipation, and the
captions agree with the pose". Its target frame names the next move
("Dust Jackal · LEAP"). Media:
`signal-dunes-clean-room/docs/media/hud/target-frame-p.jpg`. Copy the
caption grammar (move · side), the target frame's next move and
anticipation per type. Don't copy where it puts captions: its U3 note
says they "fill the screen middle every few seconds". Sky Reach R2
(M7 6) shows the budget holding and the edge warning: "an off-screen
chevron warns, and the two-attacker rule holds (Root Gallery: 53
samples, 12 at two attackers, none above)". That sampling is the check
used here. Cratefall R3 (M7 7, the best) uses "a red edge arc" for
off-screen hits.

### 4. A camera that never sits in the city, and a six-way polish pass

**Lifts:** G4 5 → 6, P2 5 → 6, P3 5 → 6, P4 (with fix-first items 3
and 5) 4 → 6, A3 7 (kept; the hit reads again in tight streets).

**Build:** The Stack's lanes are narrow, so the camera has to work
for them.

- **A spring arm.** When a wall, a shopfront, a pole or an awning comes
  between the camera and the Courier, the camera pulls in along its
  arm and eases back out when the way clears. It never renders from
  inside a solid. Thin things (poles, lamp posts, wires, signboards,
  awnings) that cross the view fade to a light ink outline instead of
  covering the Courier.
- **Fight framing.** With an enemy locked, the camera swings and rises
  so the Courier and the target are both in frame. In a lane narrower
  than 4 m it rises over the Courier's shoulder and looks down the
  lane rather than going into a wall.
- **No white ghosts.** An enemy inside the camera's near band fades
  cleanly (dither to the ink outline), with no white flash or speckles
  at the bottom of the frame.
- **Talk framing.** The dialogue close-up picks a side where no pole,
  rail or roof sits between the camera and the speaker.
- **Six-way polish pass.** At six spots (Nine Dragon Square, Rat Alley,
  the Heart Pavilion, the red bridge over the Throat, the Fort Gate in
  the Sump, the Crown's ring), turn the camera a full circle in six
  steps, plus one look straight up and one down. Whatever shows a bare
  slab, a plain white wall, a window-textured box back, a raw underside
  or a black hole gets dressing in the room's own kit: ink-lined
  timber, signboards, pipes and wires, laundry, AC units, shrine
  niches. The plain white wall at the Porcelain Barracks and the
  glowing purple block behind the desktop title are on the list.

*Check:* in a 15-minute portrait run and in the Rat King fight, a
frame sampled every second never shows the camera inside a solid.
Courier and locked target are both in frame in at least 90 % of the
fight's samples. No frame shows a white ghost of an enemy. In 10
dialogues, the speaker's face is never covered. The six spots' 48
frames (six turns and two looks each) show no bare slab or black
hole.

**Source:** The outside bar, as the catalogue says no room reaches 7
on G4 or P4. Sky Reach R2 and Signal Dunes R2 both lose points for the
camera in tents, ribs and cliffs. For G4 the bar is: "the play camera
never sits inside a wall, porch or tent; a fight keeps the foe and the
hero in frame … it holds in a 360° orbit". For P4 it is the PS5-feel
order: "a camera spring arm that never ends up inside rock … the
camera pulls in rather than clipping through" (Breath of the Wild).
The six-way pass is Signal Dunes R2's P3 (7, the best): "Six-way
orbits at the Salt Road gate and in Wormgrave hold, with dunes and
mesas on every side" (`O/frames/orbit-montage.jpg` in its review).
Copy the orbit check as a habit at named spots.

### 5. People who live in the Stack: gestures, short rounds and reactions

**Lifts:** A7 5 → 7, A6 5 → 6, M1 (with borrow 2) 5 → 6, M3 7 (kept;
the square reads busier).

**Build:** Named people hold one pose by their interact point today.
Give them life in the room's own city.

- **Talk gestures.** In the dialogue close-up each line plays its own
  beat: at least five kinds (a nod, a point toward the place named, a
  bow, arms folded, a hand raised to stop you), plus a change of gaze.
  Granny Mei pours tea as she talks. Sergeant Lam taps his ledger.
  Keeper Tam bows to the shrine before turning to you.
- **Short rounds.** At least eight named people walk a loop of two or
  three stops over a few minutes, timed by the game clock since the
  light never changes. Lam walks from the arch to the watch post, Clerk
  Wong pins a new notice on the bounty wall, Little Pearl runs between
  the banyan and the teahouse. Their markers and plates move with
  them. They stop and turn when the Courier comes to talk.
- **Reactions.** When a fight starts within 15 m, named people and
  street walkers react within 1 s: flinch, back off, duck behind a
  stall, or (the ward watch) shout and point at the enemy. They
  settle again when it ends. Walkers step aside when the Courier
  sprints through.
- **One face each.** Each named person gets one detail that holds in
  the close-up: brows and eyes that read, plus one prop (Mei's teapot,
  Lam's ledger and whistle, Tam's incense, Ho's loupe, Dr Fong's
  needle case).

*Check:* stand 3 minutes in Nine Dragon Square: at least six named
people change place, and each returns to the same loop. In each of 10
dialogues at least three distinct gestures play. Start a fight 10 m
from Priest Shek and from a stall keeper: both react within 1 s. In
the close-up, every named person shows eyes, brows and a prop.

**Source:** Signal Dunes R2 (A7 7, the best with Mossgate R3):
"Tamsin and the specialists gesture through dialogue; walkers move
between jobs (refilling, watching the road); road travellers have
routes, can respond or join". Media:
`signal-dunes-clean-room/docs/media/features/market-life-d.jpg`. Copy
gestures per line and walkers with jobs. Its weakness ("reactions to
the player were not seen beyond dialogue") is why reactions are
spelled out here. Sky Reach R2 (A6 7): "The main cast are recognisable
at game distance … each with a costume and props that help tell the
story in dialogue". Copy one prop per named person.

## Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; every other criterion keeps its review score. A borrow seldom
adds more than two points.

| Id  | Now | After | Why                                              |
|-----|----:|------:|--------------------------------------------------|
| G4  |   5 |     6 | Spring arm, fight and talk framing (B4)          |
| W5  |   7 |     8 | Retry fixed (F2), dragon tells, Rat King in view |
| W10 |   4 |     6 | Routed waypoint (F1), tap, door, Ho (F3–F5)      |
| M1  |   5 |     6 | Ward radio (B2), rounds and reactions (B5)       |
| M4  |   6 |     7 | Chat exists, shops one tap from vendor (B2)      |
| M6  |   6 |     7 | Navigation no longer eats the road (F1, B1)      |
| M7  |   5 |     7 | One attack budget (F7), tells and warnings (B3)  |
| M9  |   6 |     7 | Desktop aim toggle (F8)                          |
| M12 |   7 |     8 | The verdict's two conditions: navigation, fights |
| A5  |   6 |     7 | Named wind-ups per type (B3)                     |
| A6  |   5 |     6 | Faces and a prop each (B5)                       |
| A7  |   5 |     7 | Gestures, rounds, reactions (B5)                 |
| U2  |   5 |     7 | Cutaway, lore lines, named steps (B1)            |
| U3  |   4 |     6 | Resting HUD, one toast, one event slot (B2)      |
| U5  |   6 |     7 | Desktop chat window, target frame (B2, B3)       |
| U7  |   5 |     7 | Level plans, fog, pins, legend, legs (B1)        |
| U9  |   7 |     8 | Leg chip, waypoint true to the route (F1, B1)    |
| U10 |   4 |     6 | Chat behind an icon and badge (B2)               |
| U11 |   5 |     6 | Hints once, prompts that work (B2, F4)           |
| P2  |   5 |     6 | No camera in walls, no ghosts, dressed backs     |
| P3  |   5 |     6 | Six-way pass at six spots (B4)                   |
| P4  |   4 |     6 | Collider fixes (F3, F5), spring arm (B4)         |
| P5  |   6 |     7 | Dragon heal and door fixed (F2, F4)              |

U6 stays 7: the danger edges fix its main weakness, but the fixed
radius and the flat plan of a city that is all height remain. U4 and
P6 stay `?` until the phone.

| Category | Now  | After | Short of 7 because                           |
|----------|-----:|------:|----------------------------------------------|
| G        | 6.50 |  6.67 | G2, G3 (no cast shadows) untouched           |
| W        | 6.92 |  7.17 |                                              |
| M        | 6.25 |  6.83 | M5 sink, M11, no other adventurers           |
| A        | 6.00 |  6.50 | Blocky hero, recoloured enemies (A1, A4)     |
| U        | 5.70 |  6.80 | U3, U10, U11 at 6; the chat is authored      |
| P        | 5.50 |  6.33 | P1 slabs beyond six spots; P3 off the paths  |
| Overall  | 6.14 |  6.72 |                                              |

W clears 7. M is close and needs the economy sink next. G, A, U and P
need a graphics pass (cast shadows, materials) and a model pass that
this round leaves out (below).

## Not this round

- Economy sink (M5 6): runs end on 75k to 137k 文 against about 35k of
  upgrades. Add a long sink next.
- Secrets that announce themselves (W8 5): 36 caches, 20 scrolls and
  16 chests sit unhinted and unchecked for reach.
- Con colours on nameplates and grey givers by level (M2 7).
- Cast shadows and a richer material language (G2 6, G3 6): there is no
  shadow pass at all.
- The hero and the enemy models: box limbs, a block face, recoloured
  types inside an archetype (A1 6, A4 6).
- Happenings with a real fail branch and a beacon seen from afar
  (W11 7).
- The quiet 11:00 to 15:00 stretch and the backstreet walk to Rat Alley
  (W9 6).
- Stair pace: 14 to 22 s per flight (M8 7).
- Dialogue that pops up mid-walk and blocks movement, and turn-ins that
  fire before the choice (M4).
- Music by place, not only by mood (M10 7, still unheard).
- Day and night, absent by design (M11 6).
- A mount or a creature besides the dragon and the hornets (A8 6).
- Phone checks: touch feel, safe areas, frame rate and memory near
  560 MB in Safari (U4 ?, P6 ?).

```json
{"room": "Nine Dragon Stack", "slug": "nine-dragon", "author": "opus",
 "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "fix_first": ["Waypoint follows walkable ground",
               "Final-fight death no longer heals the dragon to full",
               "Rat Alley wall tap out of the solid wall, anchors in view",
               "Fort Breach door wins the interact over the dock",
               "Mr. Ho reachable from the street",
               "No kills or XP from enemies that only fall",
               "One attack budget for ranged, cast and elite attacks",
               "Desktop right-click aim is a toggle"],
 "borrows": [{"title": "The Stack drawn: level plans, routed legs, loading screen",
              "criteria": ["U7", "U9", "U6", "U2", "W10"],
              "source": "Sky Reach R2 (U7, W10); Signal Dunes R2 (U7, U2)"},
             {"title": "A HUD that rests, and the ward radio behind one icon",
              "criteria": ["U3", "U10", "U11", "U5", "M1", "M4"],
              "source": "Mossgate R3 (U3); Sky Reach R2 (U10); Signal Dunes R2 (U11)"},
             {"title": "Fights you can read: wind-ups, target frame, off-screen warning",
              "criteria": ["M7", "A5", "W5", "U5"],
              "source": "Signal Dunes R2 (M7, A5); Sky Reach R2 (M7); Cratefall R3 (M7)"},
             {"title": "A camera that never sits in the city, and a six-way polish pass",
              "criteria": ["G4", "P2", "P3", "P4"],
              "source": "outside bar (G4, P4); Signal Dunes R2 (P3)"},
             {"title": "People who live in the Stack: gestures, rounds, reactions",
              "criteria": ["A7", "A6", "M1"],
              "source": "Signal Dunes R2 (A7); Sky Reach R2 (A6)"}],
 "projected": {"G": 6.67, "W": 7.17, "M": 6.83, "A": 6.5, "U": 6.8,
               "P": 6.33}}
```
