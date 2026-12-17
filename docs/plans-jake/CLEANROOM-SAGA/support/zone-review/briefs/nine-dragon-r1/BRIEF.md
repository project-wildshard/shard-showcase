# Round-1 brief: Nine Dragon Stack

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

| Field  | Value                                                      |
|--------|------------------------------------------------------------|
| Room   | Nine Dragon Stack (九龍疊城), slug `nine-dragon`             |
| Repo   | `~/projects/game-demos/nine-dragon-clean-room`             |
| Review | `cleanroom-nine-dragon/REVIEW.md`, merged 2026-12-01       |
| SHA    | `344f9b5a3eadb1b6d6299730e476e523cfd19308`                 |
| Author | merged (from `opus.md` and `codex.md`)                     |
| Date   | 2026-12-17                                                 |
| Round  | 1: the room's first build run (V2) works from this         |

| Category                    | Score |
|-----------------------------|------:|
| G Graphics                  |  6.50 |
| W Good zone, content, world |  6.92 |
| M Good and fun MMO          |  6.25 |
| A Well animated, detailed   |  6.00 |
| U UI and HUD                |  5.70 |
| P Polished, no slop         |  5.50 |
| **Overall**                 |  6.14 |

**Weakest categories, in order:** P (5.50), U (5.70), A (6.00), then
M (6.25). The weakest rows: W10, P4, U3 and U10 at 4; G4, W8, M1, M7,
A6, A7, U2, U7, U11, P2 and P3 at 5.

**Aim:** every category at 7, weakest first. The fix-first list clears
the broken mechanics the review names, most of them in W10, P4, P5, M7
and G4. The five borrows then go at U (map, loading, a resting HUD,
hints, chat), M and A (readable fights, people with lives) and P and G
(streets finished from every side). **Keep** the art direction (ink
lines, blue hour, lanterns as the only saturated light), the nine
levels that read at a glance, the Throat dive and umbrella, the 22-quest
main line and the dragon's rest windows: the review's top strengths.

## Fix first

Everything here is broken today and comes before new work. Each item
says what is wrong, where a player meets it, and the check that shows
it is fixed.

**Already fixed since the reviewed build, no work needed:** the revive
after a death in the final fight no longer drops the Courier 19 m below
the checkpoint (the final fight's checkpoint now stands inside the
hub's rim), the Dragon Line's level-1 landing is no longer buried, and
loaded games start on open ground, with a no-progress watch and an
Unstuck button in Settings (commits b0f0ff5, dbbad7c, ac07246). None of
the items below is fixed by them; items 2 and 11 were confirmed still
broken in the room's current source.

**1. The waypoint follows walkable ground.** The waypoint is a straight
bearing. It leads off the Coin Well, off the Throat's rim from the
Lantern Market down to the Sump, into the Sump's black water, and
straight at solid shopfronts on the way to the pawnshop and Rat Alley.
The very first waypoint points at the square's centre, not at Sergeant
Lam 30 m behind it. Route it along walkable ground: it points at the
next stair mouth, bridge, lift, dock, dry landing or alley turn, and
names that leg ("Down the Coin Well stair", "Cross the red bridge").
It never points across a well, over water or at a wall. Where an
ordinary path skirts a lethal edge, mark it and rail or block it. The
Leap stays a jump the player chooses, with a marked approach, never
the way the arrow leads. Off the route, it rejoins from where the
Courier stands.
*Check:* on a fresh save in phone portrait, a bot that only follows the
waypoint walks from Nine Dragon Square to each of the first eight
main-quest targets (Lam, the pawnshop, Rat Alley, across the Coin Well
to the Heart Pavilion, the Lantern Market to the Seer, the dry Sump
route to the fort among them) with 0 falls off a level, 0 entries into
water and 0 stalls of 3 s or more against a solid front. The first
waypoint points at Lam. A wrong turn on each of three levels rejoins
the route within 10 s.

**2. A death on the Crown never leaves the dragon healed in phase
two.** When the Courier dies in the final fight, the Dragon of Nine
Coils re-engages the dead Courier and heals 15 % each time, so it
climbs back to full health while it stays in phase two. The player
meets it on every retry. On the Courier's death end the attempt: the
dragon resets health and phase together (full health, phase one) and
the last attempt's adds, hazards and queued attacks are cleared.
*Check:* die once in phase two and once in phase three, stay down
through the death screen, and walk back from the checkpoint. Each
time, the dragon's health bar, phase, opening pose and first add wave
are phase one's. Also fall off the ring once and walk back: the same.

**3. The Rat Alley wall tap is out of the wall.** In "Cut the Taps",
one of the three wire taps sits inside a facade's solid collider, and
no grapple anchor is in view inside the alley, so the step takes a
minute of fumbling or can't be done. Move the tap to the open face of
the wall, with standing room at reach from the ground or a ledge you
can get onto, and give the alley's fire escapes two or three grapple
anchors.
*Check:* each tap's prompt shows from walkable ground. A bot cuts all
three from the alley mouth in under 60 s, each press counts once, and
the last brings out Rat King Lo. From inside the alley at least two
anchors show the grapple marker.

**4. The Fort Breach door owns its interact.** At the Fort Breach the
interact button takes the Dragon Line dock instead of the quest door
and flies the Courier 270 m away. Give the door and the dock their own
standing spots at least 4 m apart and their own prompts; the quest step
wins when both are near; travel needs a dock action and a chosen
destination. "Call the Dragon Line" shows only when the line is awake
and travel will work.
*Check:* walk up to the door from both sides with the line attuned and
press interact: the breach starts on the same level in 10 of 10 tries.
No prompt anywhere names an action that then does nothing or something
else.

**5. Mr. Ho the pawnbroker can be reached.** His nameplate and interact
point sit behind solid frontage on both approaches, while his shop
shows as open. Open his counter to the street or move him to it, and
keep Trade on offer when a quest topic changes his talk.
*Check:* walking only, the Courier reaches his prompt from the square
and from the south in under 40 s each, finishes his quest talk and
makes a trade on the same visit.

**6. Talk starts only when asked, and a turn-in waits for the
choice.** Dialogue pops up mid-walk and blocks movement until
dismissed, and some turn-ins fire before the player reaches the choice.
*Check:* walk past the teahouse and pawnshop counters without pressing
interact: no dialogue opens and movement never stops. At three turn-ins
the reward lands only after the player picks a reply.

**7. The camera never sits inside the city.** In narrow lanes the chase
camera goes inside walls (it hid both the Courier and Rat King Lo in
the elite fight), sits behind poles in dialogue and under the Heart
Pavilion's roof, and a station lamp hides a third of the monorail view.
Enemies in the near fade ghost white over the lower frame. Give the
camera a spring arm: when a solid comes between it and the Courier it
pulls in along the arm and eases back out when the way clears, never
rendering from inside a solid. Thin things that cross the view (poles,
lamps, wires, signboards, awnings) fade to a light ink outline. With an
enemy locked, the camera swings and rises to keep the Courier and the
target in frame; in a lane under 4 m wide it rises over the shoulder
and looks down the lane. An enemy inside the near band dithers cleanly
to its outline, with no white flash or speckles. The dialogue close-up
picks a side with nothing between the camera and the speaker. First-
person aim at a near wall returns cleanly to third person.
*Check:* in a 15-minute portrait run, the Rat King fight, a turn and a
dodge against each Rat Alley wall, a turn under the pavilion roof and
one monorail departure, a frame sampled every second never shows the
camera inside a solid. Courier and locked target are both in frame in
at least 90 % of fight samples. No frame shows a white ghost. In 10
dialogues the speaker's face is never covered. The same holds in
landscape.

**8. No snags on the main lanes, and no enemy stuck behind a wall.** The
Courier catches on low barrels and awnings, a lunge among low awnings
carries the Courier metres off line, and enemies stand idle or stuck in
chase behind walls while in reach. Give walking and lunging room on the
Rat Alley and Lantern Market approaches, and give enemies a path round
a solid front or a clean disengage.
*Check:* a bot walks and lunges the Rat Alley and Lantern Market
approaches with 0 stalls of 1 s or more. In 20 pulls on those
approaches, no enemy stays in chase for more than 5 s without reaching
the Courier or giving up.

**9. One attack budget for every kind of attack.** Ordinary melee is
held to two attackers at once, but gunners, casters, elites and the
dragon's adds skip that budget. The Crown aggroes eight at once (902 HP
to 0 in about 3 s), gunners at the Red Pole Den and casters at the
Storm Temple fire together, and on the Rain Well stair HP fell from 66
to 12 with no attacker on screen. Put every attack through one budget:
at most two enemies winding up or attacking the Courier at a time,
melee, shots, casts, elites and adds alike; the dragon counts as one
while its move is live. Others hold, circle or reposition. Pull no more
than one pack at a time on the Crown's ring.
*Check:* sample 60 s of fights in Rat Alley, on the Rain Well stair, at
the Red Pole Den, at the Storm Temple and on the Crown's ring, once a
second, pulling mixed packs and switching targets. No sample has more
than two attackers in a wind-up or an attack at once.

**10. Kills and XP only for kills the Courier caused.** Kills and XP
tick up while the Courier only climbs or falls: enemies left on a level
below die as falls and still pay. Only a kill the Courier caused pays:
a hit, a throw over a rail, a hazard the Courier set off.
*Check:* climb one stair flight and dive the Throat past live spawns
with no fight: the kill tally, XP, loot and bounty counters don't
change. Knock a foe off a ledge with the guandao or the grapple: that
kill pays exactly once.

**11. Desktop right-click aim is a toggle.** On desktop, aiming the
crossbow lasts only while the right button is held. One click enters
first-person aim and stays; the next click leaves it. Touch is
unchanged.
*Check:* with the crossbow drawn, right-click once and release: aim
stays on (camera blend 1). Click again: back to third person (blend 0).
The same after holstering and redrawing, and after a menu or a death
the aim state is off.

**12. Messages never cover each other.** The level-up banner covered a
loot line, and "The black water bites" stacked three times on screen.
(Borrow 2's single toast slot is the lasting fix.)
*Check:* level up while loot drops during a happening: every line is
readable in turn and none overlaps. Stand in the black water: one
warning per entry.

**Then the whole run.** After the fixes, play a fresh level-1 save
through all 22 main quests with ordinary inputs (no godmode, no warps;
the real grapple, glide, rides and doors), take one death on the Crown,
and beat the dragon to the completion card. Continue from a save
resumes with the earned progress.

## Five borrows

Ranked by how much they lift the weakest categories (P, U, A, then M)
and the W and M scores.

### 1. The Stack drawn: a plan per level, routes in legs, danger on the minimap, and a loading screen worth looking at

**Lifts:** U7 5 → 7, U2 5 → 7; with fix-first items 1 and 8, W10
4 → 6. Holds U6 and U9 at 7 and fixes their main weaknesses.

**Build:** The map today is a list of nine levels. Make it a map you
can plan a route on.

- **One plan per level.** The map opens on the Courier's level as a
  zoomable top-down ink plan: streets, alleys, buildings as blocks,
  the wells as open rings with their rims drawn, stair mouths with up
  and down arrows, lifts, cable-car and monorail stops, Dragon Line
  docks, dry paths and the black water, each drawn so it can't be
  mistaken for another. Keep the strip of nine level tabs (Sump to
  Crown, each with its band) to switch plans in one tap, and add a
  tenth tab, "The Stack": a side cutaway of all nine levels with the
  five wells, the stairs, the lifts and the rides as the links between
  them.
- **Fog, pins and a legend.** Streets not yet walked are fogged.
  Discovered places are named; givers (! and ?), vendors, the bounty
  wall, shrines, docks, found caches and the tracked step have pins;
  a legend explains every pin. Tap a place or a service to pin it, and
  the waypoint routes there.
- **Crossings you can select.** Tapping a stair, lift, cable car or
  monorail stop shows where it leaves and lands, on which levels, and
  what the Courier needs to use it. A locked crossing says so, and the
  route goes round it until it opens.
- **The route as legs.** The tracked step is drawn as a dotted route
  across the plans, and a route card lists it in legs with the level of
  each and a distance by route: "Taiping Ward → down the Coin Well
  stair → Lantern Market · 3 legs · 180 m by route". The quest chip on
  the HUD shows only the current leg, and the waypoint points at that
  leg's end, changing to the next as each is reached.
- **The minimap marks danger.** Well rims and the black water show in a
  warning colour, stair mouths carry an up or down arrow, and the
  current leg is drawn on it. When the target is on another level, the
  rim marker becomes an up or down arrow with that level's number
  instead of a cluster.
- **The loading screen.** On boot, show the Stack cutaway in ink and
  wash, a line of the city's lore that changes each load (a ward
  notice, a teahouse saying, a rumour about the dragon; at least eight
  lines), and three to five load steps named in the city's words
  ("Lighting the Lantern Market", "Filling the Sump", "Waking the
  Dragon Line") over the gold progress line, tied to real readiness.
  The card hands over visibly to the live title when the game is ready.

*Check:* on any level the map opens on that level's plan, and each of
the ten tabs opens in one tap. Every discovered place shows on its
plan, unwalked streets are fogged, and every pin kind is in the legend.
From the map alone, plan a route to the pawnshop and to a quest two
levels away: the route card lists the legs with their levels and a
distance by route, and following them through a stair and a ride
reaches the target. A locked crossing is shown as locked and routed
round, and the route uses it once it opens. At phone size the next
stop reads without zooming the whole map. The minimap shows every well
rim and the black water within its radius. Five boots in a row show the
cutaway, a lore line (no repeat in five) and named steps.

**Source:** Sky Reach R2 above all (U7 8): "an illustrated zone map with
layers (All, Underglow, Road, Heights), fog, altitude bands, route legs
with heights, selectable crossings, moving docks, shrines and a
next-stop card". Its waypoint "names each leg … and points at single
bridges, stairs and vents, never across empty air" (W10 note). Copy the
layers by height (here one tab per level), the selectable crossings,
the leg card and the rule that the arrow never points across air.
Media: `sky-reach-clean-room/docs/media/hud/map-p.jpg`. Signal Dunes R2
(U7 8) adds the distance by route ("318 m by route · Join the marked
Bone Road"), pins and a service list. Its loading screen (U2 8) is the
shape for the last part: "location art behind a lore line, a 'trace the
sand' toy and named tasks ('Finding firm ground')". Skip the toy. For
the railed edges, the catalogue's outside bar for W10: "a railed or
blocked lethal edge wherever a path runs beside it".

### 2. A HUD that rests, and hints once

**Lifts:** U3 4 → 6, U11 5 → 7, U5 6 → 7 (with borrow 3's target
frame and borrow 4's radio window). U4 stays unscored until a real
phone.

**Build:** A HUD that goes quiet when nothing is happening, one slot
per kind of message, and a hint the first time each verb is used.

- **At rest** (no enemy within 20 m, no damage for 4 s): only the
  minimap with the level name, a one-line quest chip under it (the
  current leg and its count) and the thumb buttons. HP, stamina, XP and
  the level badge fade after 4 s and come back on damage, in a fight,
  or while a value changes. A new or changed step opens the full
  tracker card for 4 s, then it shrinks back to the chip. The HUD dims
  in dialogue and on rides.
- **One toast slot.** Loot, XP, cash and system lines share one
  single-line slot for about 2.5 s each. Repeats merge ("Scrap Iron
  ×3", "The black water bites ×2") and never stack; the full history
  goes to a log. Banners (level-up, area, quest) queue and never cover
  the toast or each other.
- **One event slot.** A happening takes over the quest chip's slot with
  one counter and its timer until it ends, then the tracked step comes
  back. Its own job and a quest step that shares it show as one
  counter, not two.
- **Seven thumb buttons at most.** With the crossbow drawn, aim and
  reload replace buttons in place instead of adding new ones, so the
  count stays at seven or fewer, fire included. Stick, attack, dodge
  and jump keep their spots in both phone orientations, inside the safe
  area. The primary button is about 18 % of landscape height; the
  others at least 44 pt.
- **Desktop.** The hotbar shows labelled binds and cooldowns, with a
  row for buffs and charms, and rarely used actions move off the bar.
  The edges hold the target frame, the radio window and the log; the
  middle stays open.
- **Hints once.** The first grapple, umbrella, dive, crossbow aim and
  Dragon Line call each get one short hint in the toast slot, in the
  words of the current device (tap or click), at the place it happens.
  The grapple's hint lights the first anchor (Granny Mei's banyan);
  Rat Alley's hint marks a fire-escape anchor; the umbrella is taught
  at the safe approach to The Leap. Each hint retires after one
  successful use and never shows again on that save, after Continue
  too. The paragraph of touch instructions leaves Settings for these
  hints.

*Check:* walk 30 s in Taiping Ward with no enemy near, in phone
portrait: no HP bar shows, and nothing is drawn between 30 and 70 % of
the width and 22 and 75 % of the height except prompts and the
waypoint. In a fight with loot dropping, never more than one toast
line shows. With the crossbow drawn, count the thumb buttons: seven or
fewer, in portrait and landscape, and rotating while aiming keeps
attack, dodge and jump where they were. Each first-time hint shows once
and not again after a reload. On desktop every hotbar slot has a bind
label and a cooldown.

**Source:** Mossgate R3 for the resting HUD (U3 7, the only room at 7):
"HP and the large tracker fade in quiet legs and HP comes up in combat;
an event can take over the next-step slot". Sky Reach R2 (U3 6) for the
dimming in dialogue and on the ride, and its weakness ("the objective,
the event timer and toasts compete instead of taking turns in one
slot") is why each gets one slot here. Its thumb cluster (U4 note:
"seven thumb buttons in a fight, icons only, with context swaps") is the
shape for the crossbow. Signal Dunes R2 for hints (U11 7): "Hints come
once in the toast slot and teach move, attack and recovery in context";
its own weakness, hints in the wrong device's words, is why the device
rule is spelled out. Its desktop HUD (U5 8) has "a full action bar with
key labels … and a target frame with con level".

### 3. Fights you can read: named wind-ups, a target frame and an off-screen warning

**Lifts:** M7 5 → 7 (with fix-first item 9), A5 6 → 7, W5 7 → 8 (with
fix-first items 2 and 7), U5 (part of 6 → 7 above).

**Build:** With the attack budget fixed, make every attack that hurts
readable before it lands.

- **Named wind-ups.** Every ranged, cast, elite and boss attack, and any
  ordinary attack that can take more than 20 % of the Courier's HP,
  gets its own wind-up pose of at least 0.5 s: a gunner shoulders and
  steadies, a paper bride sways back before the hop, a storm monk
  raises the talisman, the Rat King lifts his pole two-handed. Each
  shows a short caption by the target frame naming the move and its
  side ("Visor gunner takes aim · left", "Rat King's pole sweep ·
  behind"). Captions sit at the top, never mid-screen, and only for
  moves that can hurt.
- **A target frame.** At the top, in a fight: the locked foe's name,
  level and health, and the name of its next move when it starts
  winding up. Elites and rares carry their tag.
- **An off-screen warning.** When an enemy off screen or behind the
  camera winds up an attack on the Courier, a red ink stroke shows at
  that side of the screen at least 0.5 s before the hit.
- **The dragon's tells.** Each of the dragon's attacks (rise, sweep,
  slam, breath) gets its own caption and ground mark at least 0.8 s
  before it lands. A hit on a coil shows a cut (an ink slash, sparks
  off the scale, a short hit-stop), not only a flash.

*Check:* for a Rat King swing, a gunner volley and a monk cast, a
watcher names the attacker and the move from the wind-up alone. In 10
sampled fights across six bands, every hit of more than 20 % HP had a
caption or ground mark at least 0.5 s before, and every hit from off
screen had an edge warning first. Over a 15-minute session the Courier
takes 0 hits from an attacker that gave no tell. A scripted dodge on
the caption's start avoids 9 of 10 Rat King sweeps and dragon attacks.

**Source:** Signal Dunes R2 (M7 6, A5 7; telegraphs "first class"):
"named moves ('TURNING CHARGE', 'HEEL STAMP'), directional captions ('A
jackal gathers to leap · left', '· behind'), ground cones"; each enemy
has "its own anticipation, and the captions agree with the pose". Its
target frame names the next move. Media:
`signal-dunes-clean-room/docs/media/hud/target-frame-p.jpg`. Copy the
caption grammar (move · side) and anticipation per type; don't copy
where it puts captions (its U3 note: they "fill the screen middle every
few seconds"). Cratefall R3 (M7 7, the best): "a red edge arc warns of
off-screen hits" on top of an enforced two-attacker cap. Sky Reach R2
(M7 6) shows the budget measured: "Root Gallery: 53 samples, 12 at two
attackers, none above", the sampling used in fix-first item 9.

### 4. People of the Stack: the ward radio, named people with lives, and leads to finds

**Lifts:** U10 4 → 6, M1 5 → 6, M4 6 → 7 (with fix-first items 5
and 6), A7 5 → 7, A6 5 → 6, W8 5 → 6.

**Build:** The city has crowds but no voice and its named people stand
still. Give it both, in its own fiction.

- **The ward radio.** Givers already call the Courier on the radio.
  Make it the chat: a radio icon by the minimap with an unread badge,
  opening a panel with three tabs. Calls holds messages from named
  people, each with a portrait, the time left to answer and two or
  three one-tap replies that do something ("On my way" pins the place,
  "Show on map", "Not now"). Street holds city chatter: ward-watch
  notices, rumours, happening alerts and the odd joke. Log holds the
  fight and loot history that used to stack on screen. On desktop the
  radio is a small window with the same tabs, closed to one line by
  default. Calls survive a Continue.
- **Shops from the first prompt.** A vendor's interact prompt has a
  Shop button that opens the shop at once, whatever quest talk the
  vendor also has. The shop has Buy, Sell and Buy back, with price,
  quantity and a comparison with what is equipped on one portrait
  screen.
- **Talk gestures.** In the dialogue close-up each line plays its own
  beat, from at least five kinds (a nod, a point toward the place
  named, a bow, arms folded, a hand raised to stop you) plus a change
  of gaze. Granny Mei pours tea as she talks; Sergeant Lam taps his
  ledger; Keeper Tam bows to the shrine before turning to you.
- **Rounds.** At least eight named people walk a loop of two or three
  stops over a few minutes, on the game clock: Lam from the arch to the
  watch post, Clerk Wong pinning a new notice on the bounty wall,
  Little Pearl between the banyan and the teahouse. Markers and plates
  move with them; they stop and turn when the Courier comes to talk,
  and hand-ins work anywhere on the loop.
- **Reactions.** When a fight starts within 15 m, named people and
  street walkers react within 1 s: flinch, back off, duck behind a
  stall, or (the ward watch) shout and point. Priest Shek withdraws
  behind the shrine and returns to the altar when it is over. Walkers
  step aside when the Courier sprints through.
- **One face and one prop each.** Each named person gets brows and eyes
  that read in the close-up and one prop (Mei's teapot, Lam's ledger
  and whistle, Tam's incense, Ho's loupe, Dr Fong's needle case).
- **Leads to finds.** Three street leads on the Square, Rat Alley and
  Lantern Market loop each point to a different existing cache, each
  checked reachable: a scrap of waxed paper by a fire escape, a note
  under a teahouse cup, a strip of red cloth seen from a bridge. Each
  find is a real pickup with a journal entry. One radio call offers a
  lead the player can decline.

*Check:* over the first 15 minutes of a fresh save at least four calls
arrive, at least one reply sets a map pin, and the Street tab gets a
line at least every 2 minutes. Every vendor opens its shop from the
first prompt; buy, sell and buy back one item, and the wallet and bag
match after a Continue. Stand 3 minutes in Nine Dragon Square: at least
six named people change place and each returns to its loop. In each of
10 dialogues at least three distinct gestures play. Start a fight 10 m
from Priest Shek and from a stall keeper: both react within 1 s. In the
close-up every named person shows eyes, brows and a prop. Follow each
of the three leads with no map pin: each ends at its find, without a
warp.

**Source:** Sky Reach R2 for chat (U10 7): "Chat is an icon with a
badge that opens the Reach (Calls, Journey and Battle tabs, mute); the
shop has buy, sell and buy-back tabs". Its call cards carry a portrait,
the time left and three replies. Media:
`sky-reach-clean-room/docs/media/hud/reach-p.jpg`. Its calls list was
empty when the reviewers checked, so the amount here (four calls in 15
minutes) answers that. Signal Dunes R2 (U10 7) for the reply that pays:
"six one-tap replies (one gave a useful gate pin)", and for people (A7
7, the best with Mossgate R3): "Tamsin and the specialists gesture
through dialogue; walkers move between jobs". Media:
`signal-dunes-clean-room/docs/media/features/market-life-d.jpg`. Its
weakness ("reactions to the player were not seen beyond dialogue") is
why reactions are spelled out. Sky Reach R2 (A6 7): the main cast have
"a costume and props that help tell the story in dialogue". Nalati R2
(W8 7): "the horse hints at nearby finds", and following a visible
trail pays; Pine Hollow R2 (W8 8, the best) shows a hint naming a real
place that the journal then records.

### 5. Finish the streets from every angle

**Lifts:** P3 5 → 7, P1 6 → 7, G2 6 → 7, G3 6 → 7; with fix-first
items 5, 7 and 12, P2 5 → 6 and G4 5 → 6.

**Build:** The landmarks hold up; the backs, undersides and side lanes
are boxes. Finish them, then prove it by turning round.

- **A material kit.** Make a small kit in the room's style: inked wet
  masonry with stone courses and drainage, lacquered timber, paper and
  metal fittings (pipes, wires, AC units, shrine niches, laundry,
  signboards). Apply it to every window-textured box back and bare slab
  seen from a main-quest path, on every level, and carry each material
  round its corners and under the walkways the grapple and umbrella
  reach. Named jobs: the plain white wall at the Porcelain Barracks,
  the glowing purple block behind the desktop title, Rat Alley's blank
  walls and fire escapes (bracing and service hardware), Lantern Market
  shutters with a readable open and closed state, and a dry edge of lit
  pilings and damp steps from the Sump landing toward the fort.
- **Seated in the light.** Characters and props get contact shadows,
  and the nearest shopfront or bridge casts a soft shadow on the
  paving. Lantern light falls in separate pools. The white bloom flare
  that blows out lanterns and the top of the frame in some alleys is
  tamed, and enemy silhouettes stay readable under the brightest
  lantern, in drizzle and in the Blackout.
- **A landmark in every approach.** Frame a recognisable landmark (a
  well, a red bridge, a pagoda, a stack) from the Rat Alley, Lantern
  Market and Sump approaches and from each station exit.
- **The six-way pass.** At six spots (Nine Dragon Square, Rat Alley,
  the Heart Pavilion, the red bridge over the Throat, the Fort Gate in
  the Sump, the Crown's ring) turn the camera a full circle in six
  steps at play distance, plus one look straight up and one down.
  Whatever shows a bare slab, a plain wall, a window-box back, a raw
  underside or a black hole gets the kit. Then walk one ordinary lane
  on each of the other levels and do the same.

*Check:* the six spots' 48 frames (six turns and two looks each) show
no bare slab, window-box back or black hole, and neither do six frames
from one ordinary lane on each other level. In a fight under the
brightest lantern and one in the Blackout, every enemy's outline reads.
In 10 frames on the Square and in Rat Alley the Courier and every enemy
in view have a shadow under them. Each named approach shows a landmark
in its first frame.

**Source:** Signal Dunes R2 (P3 7, the best): "Six-way orbits at the
Salt Road gate and in Wormgrave hold, with dunes and mesas on every
side"; copy the orbit as a habit at named spots, here six rather than
two. Its light (G3 8) seats things with soft shadows. Sky Reach R2 (P1
7, G2 7): "the braces under the market, the roots round the keel … and
the underside of the giant sail reward looking back or going low" (P3
note): copy finishing both sides of a structure the player passes
under. The catalogue's outside bar for G4: "from every road and edge a
framed view with a landmark in it … no screenshot cheats: it holds in a
360° orbit".

## Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; every other criterion keeps its review score. No row gains more
than two points.

| Id  | Now | After | Why                                              |
|-----|----:|------:|--------------------------------------------------|
| G2  |   6 |     7 | Material kit on backs and slabs (B5)             |
| G3  |   6 |     7 | Contact shadows, bloom tamed (B5)                |
| G4  |   5 |     6 | Camera out of walls (F7), framed landmarks (B5)  |
| W5  |   7 |     8 | Retry fixed (F2), Rat King in view, tells (B3)   |
| W8  |   5 |     6 | Three leads to checked finds (B4)                |
| W10 |   4 |     6 | Routed waypoint (F1), tap, door, Ho, snags       |
| M1  |   5 |     6 | Ward radio, rounds and reactions (B4)            |
| M4  |   6 |     7 | Chat exists, shop from prompt, talk fixed (F6)   |
| M7  |   5 |     7 | One attack budget (F9), tells, edge warning (B3) |
| M9  |   6 |     7 | Desktop aim toggle (F11)                         |
| A5  |   6 |     7 | Named wind-ups per type (B3)                     |
| A6  |   5 |     6 | A face and a prop each (B4)                      |
| A7  |   5 |     7 | Gestures, rounds, reactions (B4)                 |
| U2  |   5 |     7 | Cutaway, lore lines, named steps (B1)            |
| U3  |   4 |     6 | Resting HUD, one toast, one event slot (B2)      |
| U5  |   6 |     7 | Binds and cooldowns, target frame, radio window  |
| U7  |   5 |     7 | Level plans, fog, pins, legend, legs (B1)        |
| U10 |   4 |     6 | Radio behind an icon, shop with buy back (B4)    |
| U11 |   5 |     7 | Hints once, Settings paragraph gone, prompts     |
| P1  |   6 |     7 | Kit on every slab and box back on the paths (B5) |
| P2  |   5 |     6 | No camera in walls, no ghosts, no overlaps       |
| P3  |   5 |     7 | Six-way pass at six spots and a lane per level   |
| P4  |   4 |     6 | Tap, Ho, camera, snags, fall kills (F3–F10)      |
| P5  |   6 |     7 | Dragon heal and door fixed (F2, F4)              |

U6 and U9 stay 7: their main weaknesses go, but no room yet scores
either above 7. M6 stays 6 (the cash glut is untouched), M12 stays 7
until someone beats the dragon by hand. U4 and P6 stay `?` until the
phone.

| Category | Now  | After | Short of 7 because                          |
|----------|-----:|------:|---------------------------------------------|
| G        | 6.50 |  7.00 |                                             |
| W        | 6.92 |  7.25 |                                             |
| M        | 6.25 |  6.67 | M5 and M6 (economy), M11, M1 at 6           |
| A        | 6.00 |  6.50 | Blocky hero, recoloured enemies (A1, A4, A8)|
| U        | 5.70 |  6.80 | U3, U10 at 6; the shop list on portrait     |
| P        | 5.50 |  6.67 | P2 and P4 at 6                              |
| Overall  | 6.14 |  6.81 |                                             |

G and W clear 7. M needs the economy next, A a model pass, and U and P
are one honest point short each.

## Not this round

- Economy sink and reward spikes (M5 6, M6 6): runs end on 75k to 137k
  文 against about 35k of upgrades. Add costly fittings and finishes
  priced from a fresh run's earnings next.
- The hero, enemy and dragon models: box limbs, a block face,
  recoloured types inside an archetype, a dragon of stacked boxes (A1,
  A4, A8 at 6). A model pass of its own.
- Con colours on nameplates and grey givers by level; the early level
  pace (M2 7).
- Happenings with a real fail branch, a beacon seen from afar and one
  counter for the Blackout (W11 7).
- The quiet 11:00 to 15:00 stretch and the backstreet walk to Rat Alley
  (W9 6), beyond the leads in borrow 4.
- Other adventurers, ghosts or notes from other players (M1 past 6).
- Stair pace: 14 to 22 s per flight (M8 7).
- Music by place, not only by mood (M10 7, unheard).
- Day and night, absent by design (M11 6).
- New districts, dungeon wings, mounts or bosses.
- Phone checks: touch feel, safe areas, frame rate, memory near 560 MB
  in Safari (U4 ?, P6 ?). They wait for a real phone.

## Where the drafts differed

- **The camera.** Opus made it a borrow (with a six-way pass); Codex
  put it in fix-first. Kept in **fix-first** (item 7): the review names
  it as broken (it hid the elite fight, G4, P2, P4, top gap 5), and
  that frees a borrow. The spring-arm, framing and ghost text and the
  check are Opus's; the test spots and the landscape check are Codex's.
- **Streets finished from every angle.** Codex's borrow 1 (material
  kit, shadows, landmark framing) and Opus's six-way pass joined as
  **borrow 5**. Codex's G3 6 → 8 is cut to 7: shadows alone don't reach
  the best rooms' light.
- **Codex's silhouettes borrow (hero, enemies, dragon re-modelled)**:
  dropped to Not this round. A1, A4 and A8 sit at 6, not among the
  weakest rows, and a re-model of the hero, 52 enemy types and the
  dragon is a full art pass; its A1 6 → 8 claimed more than two points.
  Its people parts (routines, gestures, Shek withdrawing in a fight)
  matched Opus's borrow 5 and went into **borrow 4**.
- **Chat.** Both had it: Opus's ward radio (in its HUD borrow), Codex's
  Ward Dispatch (in its leads borrow). Kept Opus's three tabs, amounts
  and check, Codex's lead the player can decline and the buy back, and
  moved chat out of the HUD borrow into **borrow 4** with the people.
- **Codex's economy sinks and fittings (M5)**: dropped to Not this
  round. M5 is 6, and pricing a sink needs a fresh run's real earnings
  after the XP fix. Its **leads to finds (W8 5)** were kept, smaller,
  in borrow 4; Opus had left secrets out.
- **The loading screen.** Opus put it with the map, Codex with the HUD.
  Kept with the **map** (borrow 1): the same Stack cutaway serves both.
- **Desktop HUD and the crossbow's nine buttons.** Codex only: labelled
  binds, cooldowns and a seven-button cap with the crossbow drawn. Kept
  in **borrow 2**; the review names both (U5, U4 notes).
- **Fix-first additions from Codex.** Kept: talk only on interact and
  turn-ins that wait (item 6, review M4), snags and enemies stuck behind
  walls (item 8, review P4, A5, M8), messages that cover each other
  (item 12, review U3), and the closing full run. **Dropped, not in the
  review:** "block hits through solid fronts" (the Rain Well stair hit
  came with no attacker on screen, which the edge warning in borrow 3
  answers) and "the ending card can intercept a bounty-board tap".
  Codex's iPhone check moved to Not this round: only a real phone can
  do it.
- **Projections.** Opus 6.72, Codex 7.11; recomputed for the merged
  five at 6.81. Codex's 7 in every category needed P4, U10 and W10 to
  gain three points each and A1 two from a model pass, more than the
  evidence supports.

```json
{"room": "Nine Dragon Stack", "slug": "nine-dragon", "author": "merged",
 "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "fix_first": ["Waypoint follows walkable ground",
               "Crown death resets the dragon's health and phase together",
               "Rat Alley wall tap out of the wall, anchors in view",
               "Fort Breach door owns its interact over the dock",
               "Mr. Ho reachable, trade on the same visit",
               "Talk only on interact, turn-ins wait for the choice",
               "Camera never inside a solid; fight and talk framing",
               "No snags on main lanes, no enemy stuck behind a wall",
               "One attack budget for every attack kind",
               "Kills and XP only for kills the Courier caused",
               "Desktop right-click aim is a toggle",
               "Messages never cover each other"],
 "borrows": [{"title": "The Stack drawn: level plans, routed legs, danger on the minimap, loading screen",
              "criteria": ["U7", "U2", "W10", "U6", "U9"],
              "source": "Sky Reach R2 (U7, W10); Signal Dunes R2 (U7, U2); outside (W10)"},
             {"title": "A HUD that rests, and hints once",
              "criteria": ["U3", "U11", "U5", "U4"],
              "source": "Mossgate R3 (U3); Sky Reach R2 (U3, U4); Signal Dunes R2 (U11, U5)"},
             {"title": "Fights you can read: named wind-ups, target frame, off-screen warning",
              "criteria": ["M7", "A5", "W5", "U5"],
              "source": "Signal Dunes R2 (M7, A5); Cratefall R3 (M7); Sky Reach R2 (M7)"},
             {"title": "People of the Stack: ward radio, named people with lives, leads to finds",
              "criteria": ["U10", "M1", "M4", "A7", "A6", "W8"],
              "source": "Sky Reach R2 (U10, A6); Signal Dunes R2 (U10, A7); Nalati R2 (W8); Pine Hollow R2 (W8)"},
             {"title": "Finish the streets from every angle",
              "criteria": ["P3", "P1", "P2", "G2", "G3", "G4"],
              "source": "Signal Dunes R2 (P3, G3); Sky Reach R2 (P1, G2); outside (G4)"}],
 "projected": {"G": 7.0, "W": 7.25, "M": 6.67, "A": 6.5, "U": 6.8,
               "P": 6.67}}
```
