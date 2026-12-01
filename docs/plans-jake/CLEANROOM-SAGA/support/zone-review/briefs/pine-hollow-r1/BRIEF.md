# Round-1 brief: Pine Hollow

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

## Header

- **Room:** Pine Hollow (clean room), slug `pine-hollow`
- **Repo:** `~/projects/game-demos/pine-hollow-clean-room`
- **Review:** `cleanroom-pine-hollow/REVIEW.md`, SHA
  `3602db843b9a5bd51addbb7f8dad2ca7a76cbd60`
- **Author:** merged (from `opus.md` and `codex.md`)
- **Date:** 2026-12-01

| Category                  | Now  | `?` |
|---------------------------|-----:|----:|
| G Graphics                | 5.83 | 0   |
| W Zone, content, world    | 6.08 | 0   |
| M Good and fun MMO        | 5.42 | 0   |
| A Animated and detailed   | 4.25 | 0   |
| U UI and HUD              | 5.50 | 1   |
| P Polished, no slop       | 5.33 | 1   |
| **Overall**               | 5.40 | 2   |

**Weakest categories:** A (4.25), P (5.33), M (5.42), U (5.50); all
six are under 7. The weakest rows are M1, A6, A7 and P4 at 3, then
M7, M8, A1, A4, A8, W10, G4, U2, U10 and U11 at 4.

**The shape of the problem.** The world, the quest line and the menus
are good. What a player does most (fight wolves and men at close
range) is unfair and looks boxy up close, the bosses are won by dying,
the hub is mannequins, and the opening is broken by a roof respawn, a
porch wolf and a waypoint into the pond. The fix-first list clears
the broken half; the five borrows go at the fights, the people, the
creatures, the first circuit and its happenings, and the missing
mount.

## Fix first

No criterion scored 0-2, so this is the list of broken mechanics the
review names, plus the snags, camera and objective faults both
players hit. Each is standalone.

### 1. Death respawns the hunter on the lodge roof

**What is wrong:** after a death the hunter comes back on the roof of
Hollow Lodge, about 3.8 m above the ground, while the pack that
killed him waits stuck under the eaves. Neither side can hit the
other, and the only way off is to wriggle; one player lost three
minutes there.

**Where:** any death in the Stillwater band, most often at the dock
and the lodge.

**Fixed when:** ten deaths in ten different places in the levels 1-3
band (one of them with a wolf still chasing at the edge of the lodge)
each respawn the hunter feet-down on walkable ground (feet within
0.3 m of the ground), facing the path, at least 30 m from the nearest
hostile, with none closer than 20 m for the first 5 s. No respawn
point is on a roof, a deck edge or a rock top. The hunter can walk
straight off and resume the tracked objective.

### 2. Wolves hover, stick and pile on slopes

**What is wrong:** wolves hang in the air above the Birch Run bank in
impossible poses, and the mill pack piles onto one raised point.
Shots and bites still land, so it reads as broken, not as a tell.

**Where:** the Birch Run slope and the packs round Alder Watermill;
anywhere steep.

**Fixed when:** across three fresh spawns at each site, with the whole
pack pulled and reset, no enemy's feet sit more than 0.3 m off the
ground for more than 1 s, no two enemies stay inside 0.5 m of each
other for more than 2 s, and shots hit the visible body on the slope
and on the flat alike.

### 3. More than two creatures attack at once, and legends kill unread

**What is wrong:** two melee plus two ranged attackers are allowed on
the hunter at once, so three to five wolves bite in the same second at
the dock, at Howl over Stillwater and at ride exits. Old Whitemuzzle
took a level-4 hunter from full health to dead in about 10 s with
nothing to read, and the damage arrow arrives with the hit, not
before it.

**Where:** every pack fight, worst at Stillwater Dock and Howl; the
legends.

**Fixed when:** one shared limit of two attack slots covers melee,
ranged, happening creatures and boss summons; a slot is held from the
windup to the last damaging part of the move, a shot in flight
included. Across a full Howl overlapped with the dock pack, and a
boss fight with its summons, no more than two enemies are committed
to an attack at once; the rest circle, growl or reposition at 6-10 m
and are visibly waiting. Old Whitemuzzle's lunge and Old Greybark's
heavy hit each show at least 0.8 s of readable windup, and turning
away from either still leaves time to step clear.

### 4. Wolves reach the lodge and break the first conversation

**What is wrong:** hostile wolves stand 13 m off the opening track
and 25 m from the lodge, walk onto Maren's porch and bite the hunter
while she is talking; the talk camera never shows her; and level
13-15 stalkers roam about 80 m from the lodge.

**Where:** Hollow Lodge and the South Track, in the first two minutes.

**Fixed when:** in a fresh 15 minute run no hostile comes within 40 m
of Maren, Aldo or Bess, and a chase that heads for the lodge gives up
at 40 m and walks home. No level 1-3 pack sits within 40 m of the
South Track's first 150 m, and no level 13-15 creature roams within
150 m of the lodge. Talking to Maren frames her face from the front
three-quarter angle in both phone orientations. Pull a wolf toward
the lodge, then finish her dialogue and open Bess's shop: zero hits
taken, no enemy crosses the porch.

### 5. Ride exits drop you into a live pack

**What is wrong:** stepping off the Whisper Lift at Whisper Landing
and off the cart at Glimmerdeep puts the hunter inside an aggroed
pack before he can draw.

**Where:** Whisper Landing and the Glimmerdeep cart stop.

**Fixed when:** each exit is a level landing, railed or walled, with
at least 5 m of clear walking before a visible threshold. For 6 s
after every ride exit no hostile is within 25 m and the nearest pack
starts idle. Three rides per exit on an uncleared save: step off,
turn and draw without taking a hit; walking over the threshold still
pulls the pack.

### 6. A waypoint that walks you into water, and snags on the way

**What is wrong:** the quest diamond points straight at its target,
so it leads off the track into the inlet and the pond. The hunter
gets pinned on the dock boulders and in the pond, and has to back out
and go round buildings at the mill and the ranger's cabin.

**Where:** the South Track to Stillwater Dock; the dock boulders and
pond lip; the mill; the cabin.

**Fixed when:** following only the waypoint, on foot and in each phone
layout, from the South Track to Maren, the dock and each of the first
three main quest targets stays on roads, bridges and thresholds,
enters water only where the step says swim, and is never stuck for
more than 2 s. Every boulder and edge on the dock and pond shore lets
the hunter slide off it, the bank beside the dock has a walkable exit
from the water, and a sprint round the mill and the cabin both ways
never stops.

### 7. The camera ends up inside rocks and walls

**What is wrong:** the camera boom pulls back into whatever is behind
the hunter, so whole frames are the back of a mossy boulder, a log
wall or sky, and on steep tight ground it drops under the hunter.
Boss frames hide the boss behind the hunter.

**Where:** the dock, the mill, the Heartpine roots, the boss arenas.

**Fixed when:** a 360° turn at 20 tight spots (beside boulders,
walls, banks and trunks, the dock rock, the mill wall and the
Heartpine roots among them) never shows the inside or back face of
any mesh; the boom pulls in smoothly before contact (no snap), eases
back after, keeps the hunter's head in frame and never drops below
his waist. In a boss fight the boss's head is on screen at least 80 %
of the time.

### 8. Dock and mill objectives that can't be acted on

**What is wrong:** the dock diamond stays on the rally spot after the
wolves spread, the dock lore page sits underwater behind them, and a
distant boar can tick the mill counter while the marker points
elsewhere.

**Where:** the first dock hunt and the mill hunt.

**Fixed when:** the dock step shows a search area that moves with the
wolves that still count; let them scatter and finish the hunt by
following the marker alone. The page sits on dry footing reachable
from the dock path. The mill counter and its shown hunt area agree:
a boar killed outside the area does not count, one inside does.

### 9. Bosses are won by dying

**What is wrong:** each story boss heals back less every time the
hunter falls, so Garrick Vane, the Taproot Engine and the Hollow King
are won by attrition (3, 3+ and 5-6 deaths), not by play.

**Where:** the lookout's top landing, the deep mine, the Heartpine
crown.

**Fixed when:** every retry starts the boss, his summons and the arena
hazards fresh, and boss health and damage are tuned so a hunter at the
intended level, with the gear and ammunition the quest route gives,
can win from full health. For each boss: force one loss and see a
clean reset; then record a full-health win with no death and see the
next quest step start.

### 10. Desktop right-click aim is a hold

**What is wrong:** on desktop the right mouse button aims only while
held; it should be a toggle.

**Where:** desktop, any drawn weapon.

**Fixed when:** with the bow and with a firearm in turn, one right
click enters sights and they stay; a second right click leaves; and
holstering while aimed returns to third person with aim cleared.
Hold-to-aim stays as a setting, off by default.

### 11. Prompts and hints that don't match the device

**What is wrong:** on a phone the interact prompt shows a keyboard
"E"; in landscape the waypoint diamond covers the tracker text and
stacks over enemy plates; on desktop a list of keys sits top left for
the whole game; and there is no first-use lesson (the bow's hold and
release, for one).

**Where:** every prompt on touch; the landscape HUD in a fight; the
desktop HUD at all times; the first bow draw.

**Fixed when:** at 402 × 874 and 874 × 402, a door, a talk and a ride
prompt each show a tap glyph and a verb, never a key letter; with a
keyboard they show the bound key. In the dock wave in landscape the
tracker, aim point and attack warnings stay readable with nothing
overlapping. On desktop the key list shows for the first minute (or
until each key is used once), then lives behind a help key. The first
bow draw shows how to hold and release for the active input, goes
away after one good shot, and does not come back after a reload.

### 12. Continue is offered on a fresh profile

**What is wrong:** the game writes a level-1 save before it checks for
one, so a first-time player sees Continue; 1-3 s of black follow New
Journey; and one reload of a fresh profile lost its progress.

**Where:** the title screen and the first load.

**Fixed when:** with storage cleared the title shows only New Journey,
and loading feedback stays on screen until the player has control.
Play to one finished quest step and some loot, reload: Continue shows
and restores the same quest step, level, place and pack. New Journey
on that profile starts at level 1. The reload check passes in the
player build and in a local dev session.

## Five borrows

### 1. Fights you lose by misreading them

**Lifts:** M7 4 → 6, W5 6 → 7, G6 6 → 7, A3 6 → 7, A5 5 → 6,
M6 5 → 6 (with fixes 3 and 9)

**Build:** With the two-attacker limit in place and bosses no longer
won by dying, make every hit readable and every big fight a set of
beats instead of a damage race.

- **A tell before every hit.** Every lunge, charge, bite and throw
  that can take more than 10 % of the hunter's health draws a red
  shape on the ground (a line for a lunge, a cone for a sweep, a ring
  for a slam) at least 0.5 s before it lands; 0.8 s for legends and
  bosses. Poachers and gunners show a muzzle glint and an aim line
  0.6 s before they fire.
- **A warning for what you can't see.** Any enemy starting an attack
  from outside the view puts a red chevron at the screen edge, on its
  side, at least 0.5 s before the hit lands.
- **Legends you can learn.** No single legend hit takes more than
  35 % of the health of a hunter at the legend's own level; from full
  health, standing still, a hunter lasts at least 20 s. Each legend
  (Old Whitemuzzle, Sootpaw, Old Greybark, the Thornwarden, Unit
  Seven and the rest) has one signature attack with its own tell and
  its own answer (step aside, break line of sight, shoot the glowing
  part). A stagger bar under the legend's plate fills on weak-point
  hits; when full the legend is knocked down for 3 s and takes 50 %
  more damage, with a one-word label over it.
- **Bosses in named phases with openings.** Each story boss is entered
  by a deliberate step over a marked threshold, with a skippable
  introduction of up to 4 s that shows the boss and where to fight.
  The phase names show on the boss bar, and each phase change is a
  short beat (a roar, a shed of bark, a shutter slamming).
  - *Garrick Vane* (two phases): on the top landing he marks one side
    before firing across it, with 0.9 s to move to the other. Below
    half health he fires three marked bursts from behind a shutter,
    then opens it and shows his upper body for 3 s to reload; there
    is a firing lane to him from each side.
  - *The Taproot Engine* (two phases): its sweep leaves a safe aisle
    and ends with a 4 s shot at the open vent. At half health the
    shell closes and two amber pressure roots show in opposite
    alcoves; breaking both opens the shell for 5 s, they stay broken
    for the attempt, and every later sweep ends in another 5 s
    opening.
  - *The Hollow King* (three phases): he opens with a charge that
    lodges his antlers in the crown wood for a 4 s shot at his side.
    At two-thirds health two summons join and root lanes advance
    along the floor. At one-third he slams out a widening ring with a
    visible gap, then his amber heart is open for 5 s. Distinct poses
    and floor shapes say what is coming before each move, and he and
    his summons share the two-attacker limit.
  Clean wins take about 60-120 s for Vane and the Engine and 90-180 s
  for the King.
- **Weight on contact.** A 40-70 ms hit-stop on a weak-point hit and
  90-120 ms on a kill or a charged Thunderbore shot (never on every
  carbine round); a struck wolf flinches away from the hit, visible
  at 10 m.

**How to check:** in a recording of the dock fight and Howl, every hit
over 10 % health had its tell on screen at least 0.5 s before it, and
every off-screen attack its edge chevron. A fresh hand player at
level 5 beats Old Whitemuzzle with at most one death. For each story
boss, from full health on the gear earned by that chapter, see every
phase name on the bar and land a shot in every opening; a bot that
stands still and holds fire loses to the Hollow King, one that steps
out of the red shapes wins. In portrait, 10 s on the crown from normal
firing distance shows the King's head, the attack shape and the open
target in the same sequence.

**Source:** Cratefall (clean room), the closest room to the outside
bar for M7 and best for W5 (8). Its review: "Telegraph rings and
cones, off-screen attacker arrows at the screen edge, a stagger meter
with BROKEN and a finisher"; the Crate Titan "is entered by a
deliberate portal, assembles from crates in a letterboxed intro and
fights in three named phases ... with a planted-fist window". Shape
and amount: `showcase-zone-clean-room/docs/media/combat/README.md`
("A telegraph: red means leave": each attack its own wind-up, the
shortest 0.5 s) and `docs/media/clips/titan-fist.mp4` (the fist
planted 2.6 s, a full punish topples it). Outside bar for M7: GW2's
fair fight, at most two attackers, every hit telegraphed, a warning
for an attacker off screen.

### 2. A lodge that lives, and hunters on the roads

**Lifts:** M1 3 → 5, A7 3 → 5, U10 4 → 6, M4 6 → 7, U5 5 → 6

**Build:** Make the forest floor feel worked and travelled.

- **People at work.** At least 8 ambient folk round Hollow Lodge,
  Barrow Sawmill and Alder Watermill (woodsmen hauling logs, a skinner
  at a drying rack, a cook at the fire, a ferryman at the dock), 4 in
  Silverbough and 4 in Brakkenhold. Each has a routine of two or three
  stops (work, walk, sit or eat) on a loop of 2-5 minutes, and passing
  folk greet each other.
- **The regulars work.** Maren, Aldo and Bess each get two work beats
  at their post: Maren checks trail stakes and marks her journal, Aldo
  pins and sorts notices on the board, Bess counts stock and packs
  bundles. In talk they turn, gesture and play a talk loop (head and
  hands) while lines play, then go back to work. Every service stays
  usable from its marked spot while they work.
- **Reactions.** When a fight comes within 20 m of a worker, they
  flinch, shout a line and step back toward a door.
- **Other hunters.** Four to six named hunters with a level and a
  title under the name ("Level 6, Birch Run trapper") walk the roads
  between the lodge, the camps, the dock and the mill on staggered
  loops of 90-150 s, fight their own packs (never the hunter's fight,
  never his loot), rest at the lodge, and greet each other when they
  cross. When a happening's signal goes up, one or two divert to it
  and fight beside the hunter, staying clear of his firing lane.
- **Chat, light.** A chat icon with an unread badge by the minimap
  opens a panel with Zone and System tabs and four one-tap replies
  (no typing), each of which gets an answer. The hunters speak in it
  about one line per 45-90 s at rest and never more than two a minute
  in a happening: a happening starting or failing, a legend sighted
  or killed, a cheer when the hunter levels. The badge counts to 5,
  then shows a dot, and clears on open; no chat line is drawn over
  the play area. On desktop the panel can stay open as a small window
  bottom left.

**How to check:** standing 3 minutes on the lodge porch, at least six
people move between spots, all three regulars show both work beats,
two hunters pass and one greeting is heard. Talk to each regular
mid-task and see them go back to it; buy and sell one item and see
stock, pack and purse change once each. In a fresh 15 minute run the
hunter passes another hunter on a road by minute 3, sees at least one
at Howl, and the chat badge lights inside 2 minutes; a quick reply
posts and gets an answer. A wolf chased to within 20 m of the mill
makes the miller step back and call out.

**Source:** Cratefall (clean room), best for M1 (8) and U10 (7), and
the closest room to the outside bar for A7. Review: "38 town and
outpost NPCs, porters on routes, named simulated adventurers with
levels and titles who fight beside you and gather at the drop,
zone/trade/group chat"; and its weakness to avoid, chat "at about
seven lines a minute, too busy" with a badge stuck at "9+". Shape:
`showcase-zone-clean-room/docs/media/clips/town-life.mp4` (9 s,
townsfolk on routes), `docs/media/features/adventurers.jpg` and
`docs/media/features/zone-chat.jpg` (tabs, quick replies, no typing).
Outside bar for A7: a WoW or GW2 hub, NPCs on routines with an idle
and a talk loop each, and ambient townsfolk who give no quests.

### 3. Creatures and people that hold up at arm's length

**Lifts:** A4 4 → 6, A6 3 → 5, A1 4 → 5, P2 5 → 6 (and A5 with
borrow 1)

**Build:** The camera is in first person for every fight, so the
wolf's head at 3 m is the most-seen model in the game. Rebuild in
this order, and if time is short stop after the first two.

- **Band 1-3 first: the wolf, the boar and the stag.** The wolf is
  built round its shoulder blades, a narrow tapered muzzle with a jaw,
  ears, a neck ruff and jointed hocks ending in paws; the boar has a
  low wedge head, a deep chest and bristled withers; the stag a long
  neck, a mane and hooves. Fur or hide shading runs along the back,
  and no flat facet edge reads at 3 m. The hollowing (bark plates and
  amber glow) sits in seams and scars on top of the body, so fur,
  cloth and wood still read as different surfaces. Rares differ by a
  shape part, not only a tint: the Amber-Eyed Wolf has a split ear
  and an uneven ridge of bark across its shoulders; others a broken
  antler, a scarred muzzle or a heavier ruff.
- **Then the ones you shoot at range: the Ashcloak poachers, Garrick
  Vane, the Bough Sentinel and the Hollow King.** Poachers get a
  hunched, load-bearing coat with a hood and mask, defined hands and
  a slung field kit; Vane his own coat and gear; the sentinel curved
  branch limbs jointed round a suspended amber heart; the King a
  weighted neck, branching antlers, load-bearing legs and bark that
  follows the ribcage and joints, so he reads as a living elk grown
  through with heartwood, not carved wood on sticks.
- **Motion for these.** Each of them gets clear idle, travel, windup,
  recovery, hit and fall poses: the wolf shifts its weight back before
  a pounce, the boar stamps into a charge, the poacher braces before
  firing, the sentinel gathers its limbs before a throw. Planted feet
  and paws stay put during weight shifts, a hit visibly interrupts the
  pose, and the body falls before it dissolves.
- **The people you talk to.** The ten named NPCs get three body
  builds (tall and lean, broad, short), faces modelled with brows,
  nose and beard as shape, and one kit piece each that reads at 10 m:
  Maren's ranger hat and field journal, Aldo's trophy belt and horn,
  Bess's apron and divided supply satchel, the miller's flour sack,
  and so on. No friendly shares the poachers' silhouette or colours.
- **The hunter.** A face under the hood at the talk camera, and the
  gear he carries shows: the stowed long gun on the back changes with
  the loadout, the pistol rides on the hip, the charms hang on the
  belt.

**How to check:** a silhouette sheet of every enemy type and the ten
named NPCs, solid black at 30 m: someone who has played 15 minutes
names every one. Portrait views at 2, 8 and 15 m from front, side and
rear tell each rebuilt family and the rare apart with tags and glow
hidden. A first-person frame at 3 m of a wolf, a boar and a stag
beside the forest's own logs and rocks shows no box or octagon edge.
One 10 s fight per family shows windup and recovery, grounded travel
on the Birch Run slope, a visible flinch to one shot and a fall on the
kill. With labels hidden, the three lodge regulars are named at 5 m by
shape and kit. Swapping the equipped long gun changes the hunter's
back in third person.

**Source:** Cratefall (clean room), best for A4 (8), A6 (7) and A1
(7), and among the best for A5 (7). Review: "Each robot has its own
silhouette and the workshop palette"; NPCs "each has a hat, colour,
prop or job kit"; "The weapon in hand and on the back changes with
the loadout"; Mites "coil, lunge and play dead", Jacks "wind up before
a marked charge". Its weakness to avoid: rares that are "mostly a
tint or glow, not a new shape". Shape:
`showcase-zone-clean-room/docs/media/combat/README.md`, one still per
enemy type by band.

### 4. A first circuit that pays, and happenings seen from afar

**Lifts:** W1 6 → 7, W9 5 → 6, W11 6 → 7, W8 6 → 7, M5 6 → 7 (and
M6 with borrow 1)

**Build:** Pace the first circuit so it pays off inside 15 minutes,
give the walk between places something to see every half minute, and
make the forest's happenings visible from afar.

- **The first circuit.** Maren's bark-wolf hook lands within 2
  minutes of New Journey. The first fight is one wolf in a dry
  clearing with at least 8 m of clear sight; then fresh sign leads to
  two more wolves on the dry dock approach, spaced so each is fought
  alone, the third by minute 8. On the dry return path a turnout
  frames the Heartpine's crown above the lake. The lever rifle Maren
  gives moves to the first chapter's hand-in, with two full reloads,
  and a fight at the right level sits within a minute's walk to try
  it.
- **Notices along the way.** 24 first-time notices on the first
  circuit: about four before the lodge, twelve from the lodge to the
  dock and eight on the return, anchored on the bridge, the lodge
  regulars, the first wolf, the dock, the mill view and the Heartpine.
  Each leg adds two signs of the forest going wrong (a bark-scraped
  trunk, a broken deer trail, wet paw marks, amber sap, a fresh split
  rail), set round bends where there is time to see them. On any
  forest-floor road the gap between new things is never more than
  40 s.
- **Happenings seen from afar.** When a happening starts (Howl over
  Stillwater and the other seven), a sign rises that reads from at
  least 150 m and over the trees: a column of red signal smoke on the
  forest floor with the lodge horn sounding, a lantern chain turning
  red in Brakkenhold, a bell in Silverbough. The minimap shows the
  event at its edge, the tracker offers it over the main quest while
  the hunter is within 100 m, and one event clock shows while he takes
  part, then the tracker goes back to the main quest.
- **A fail that changes the place.** Howl threatens the dock lantern
  over three waves; a win ends with a 3 s relight and the payout. A
  fail leaves the lantern out with a split lens beside it, the dock
  dim under amber haze, a hollowed elite camped there and the ferry
  closed for 10 minutes or until a short reclaim task is done. Every
  happening gets a fail mark of the same shape (a service closed, the
  place hollowed), and the other hunters remark on it in chat. The
  chapter hand-in works whether Howl was won, lost or skipped.
- **Finds with a hint you can see.** On top of the 24 lore pickups:
  15 caches (5 per realm) marked from 40 m by a hunter's cairn with a
  red rag, a miner's chalk mark or an elven ribbon, each paying 20-60
  silver and materials, one in three a tonic or a charm; 9 vistas (3
  per realm), each a lookout that gives a 3 s camera beat, the place
  name on the map and XP; and 6 secrets (2 per realm) hinted by
  something seen or heard from afar (a glow in a crack of bark, a
  draught from a cave mouth, a song from a hollow trunk), each paying
  a unique charm or weapon variant found nowhere else. No two hints in
  a row are worded the same way.
- **A tally.** A Tally page in the journal shows each kind's count per
  realm and one line of hint for the nearest unfound find.

**How to check:** walk two fresh 15 minute runs at a normal pace, one
taking Howl and one sticking to the chapter. Both log a new place,
NPC, event, sighting or reveal every 20-40 s on average (at least 22
in 15 minutes), an interaction every 1-2 minutes and a set piece
between minutes 5 and 15; both hand in the chapter and fire the lever
rifle before 15:00, and at least one cache and one vista are found.
Howl's smoke is seen from the lodge porch and from 45 m down the
trail, and the horn is heard at the lodge. Failing Howl on purpose
leaves the dock dim and its ferry closed until the reclaim task or
the next cycle.

**Source:** Cratefall (clean room), best for W1 (8), W8 (8) and W11
(8) and among the best for M6 (7); outside bar for W9 (GW2 §4.4: a
notice every 20-40 s, an interaction every 1-2 minutes, a set piece
every 5-15 minutes). Review: fighting "outside the gate by 2.5 min,
level 2 at 3.5 to 4.3 min"; "the Rock's glow is seen from outside,
and its squeeze led to Squeeze Cave (60 XP) and the Climber's Stash
(140 XP, 180 scrip). The Tally Book tracks 52 brass cogs, 19 caches,
9 vistas, 5 secrets"; the supply drop "has a countdown, a gold beam
seen across the zone ... and a fail branch". Its weakness to avoid:
hints "formulaic ... five times in a row". Shape:
`showcase-zone-clean-room/docs/media/features/tally-book.jpg` (155
finds in twelve kinds, a tile per kind with its count) and
`docs/media/features/zone-event.jpg`.

### 5. A horse for the forest floor

**Lifts:** M8 4 → 6, A8 4 → 6, W7 6 → 7

**Build:** A horse from a new stable at Hollow Lodge, earned by a short
side quest from the stable hand at level 3-4 (inside the first 15
minutes of a fresh run).

- **Gaits and speed:** walk about 2.5 m/s, trot about 6 m/s, gallop
  10-11 m/s (about twice the hunter's run). The gallop widens the
  view a little and streams the ferns past. The horse jumps logs and
  fences up to 1 m, swims slowly across shallow water, and balks and
  rears at a drop over 2 m rather than going over.
- **A whistle:** on the forest floor the horse comes from out of sight
  and stands beside the hunter within 5 s. It waits at the Whisper
  Lift and the mine mouths; the lift, the cart, the canoe and the
  zipline stay the ways into the other realms.
- **Fighting from the saddle:** drawing a weapon goes to first person
  from the saddle, the horse holds a trot, and a pack loses interest
  after 40 m at a gallop.
- **The model:** saddle, bridle, and a mane and tail that move, a
  distinct leg cycle for each gait, the head turning into a turn, the
  hunter's legs in the stirrups, and mount and dismount moves.
- **One ride to do:** a timed trail from the lodge through the Birch
  Run to Elk Meadow under the Heartpine: 10 gates, bronze, silver and
  gold times, a missed gate costs 2 s, and the best time kept on a
  board at the stable.

**How to check:** the South Track to the Whisper Lift on horseback is
at least 40 % faster than on foot, with no stop longer than 1 s on
the road. The whistle brings the horse inside 5 s at ten spots on the
forest floor. The horse refuses a 2 m drop. The trail ride records a
time and the board shows the best one after a reload.

**Source:** Nalati (clean room), M8 7: "the horse has its own gaits,
stamina and speed, comes to a whistle and balks or rears at brinks";
shape in `nalati-clean-room/docs/media/clips/whistle.mp4` (the horse
comes in from across the meadow) and
`docs/media/clips/gallop-the-wolf-road.mp4` (the lens widens with
speed). Cratefall (clean room), A8 7, for the timed course: "the
loaner horse mounted reliably and ran the lakeside course with a live
timer"; `showcase-zone-clean-room/docs/media/clips/riding.mp4` (8 s).

## Projected scores

After the fix-first list and the five borrows. Criteria not listed
stay where the review put them. U4 and P6 stay `?` until a real
phone and are left out of the means.

| Id  | Now | After | Why                                        |
|-----|----:|------:|--------------------------------------------|
| G4  | 4   | 5     | Fix 7: boom never inside rocks or walls    |
| G6  | 6   | 7     | Borrow 1: hit-stop, tells, edge chevrons   |
| W1  | 6   | 7     | Fixes 4, 6; borrow 4: one wolf, safe lodge |
| W5  | 6   | 7     | Fix 9, borrow 1: phases, openings, no      |
|     |     |       | attrition                                  |
| W7  | 6   | 7     | Borrow 5: a timed trail ride on horseback  |
| W8  | 6   | 7     | Borrow 4: caches, vistas, secrets that pay |
| W9  | 5   | 6     | Borrow 4: 24 notices, 40 s max gap         |
| W10 | 4   | 5     | Fixes 1, 5, 6: respawn, ride exits, snags  |
| W11 | 6   | 7     | Borrow 4: smoke from afar, a fail that     |
|     |     |       | marks the place                            |
| M1  | 3   | 5     | Borrow 2: routines, hunters, chat          |
| M4  | 6   | 7     | Borrow 2: chat works as a system           |
| M5  | 6   | 7     | Borrow 4: caches and secrets pay gear      |
| M6  | 5   | 6     | Borrows 1, 4: legends a curve, early rifle |
| M7  | 4   | 6     | Fix 3, borrow 1: two attackers, tells      |
| M8  | 4   | 6     | Borrow 5: a horse; fix 6: no snags         |
| M9  | 6   | 7     | Fix 10: right-click aim toggles            |
| M12 | 6   | 7     | The fights no longer turn players away     |
| A1  | 4   | 5     | Borrow 3: a face, gear on the body         |
| A3  | 6   | 7     | Borrow 1: hit-stop and flinch              |
| A4  | 4   | 6     | Borrow 3: wolf, boar, stag, poachers, King |
| A5  | 5   | 6     | Fix 2, borrows 1 and 3: tells, poses       |
| A6  | 3   | 5     | Borrow 3: three builds, faces, a kit each  |
| A7  | 3   | 5     | Borrow 2: routines, talk loop, reactions   |
| A8  | 4   | 6     | Borrow 5: a ridden horse with gaits        |
| U5  | 5   | 6     | Borrow 2, fix 11: chat window, no key list |
| U10 | 4   | 6     | Borrow 2: chat icon, badge, quick replies  |
| U11 | 4   | 6     | Fix 11: device prompts, a bow lesson once  |
| P2  | 5   | 6     | Borrow 3: creatures match the forest       |
| P3  | 5   | 6     | Fix 7: no camera inside the world          |
| P4  | 3   | 5     | Fixes 1, 2, 6, 7: respawn, packs, camera   |
| P5  | 6   | 7     | Fixes 1, 6, 12: no soft-locks, saves hold  |

| Category                  | Now  | After |
|---------------------------|-----:|------:|
| G Graphics                | 5.83 | 6.17  |
| W Zone, content, world    | 6.08 | 6.67  |
| M Good and fun MMO        | 5.42 | 6.33  |
| A Animated and detailed   | 4.25 | 5.63  |
| U UI and HUD              | 5.50 | 6.00  |
| P Polished, no slop       | 5.33 | 6.17  |
| **Overall**               | 5.40 | 6.16  |

A stays the weakest category: the hunter's feet on slopes (A2) is not
touched, and the hunter's model only lightly. No category reaches 7
this round; W is closest.

## Not this round

- A route on the map across the stacked realms: roads, contours,
  paired ride pins, one line to the next transfer (U6, U7, W10).
- Day and night (M11 5): the biggest world-system gap, but it touches
  every light and golden frame.
- A detailed loading screen (U2 4): place art, tips, named stages.
- A quieter HUD (U3 5): HP only in combat, one toast slot, no
  permanent objective while travelling.
- Climbing between realms (M8): root and ladder climbs; the horse
  comes first.
- Feet on slopes for the hunter (A2 5).
- Dark interiors above lantern height: the Market Hall vault, the
  Heartchamber, the canopy halls (G3, G2).
- The elven city reads as bare plank decks (W12, G2).
- Tree crowns as flat painterly cards up close (G1).
- Con colours by level gap and greyed "!" givers (M2 6).
- More fight shapes than "shoot the pack": an arena, an escort (W6).
- Quest steps with a choice or a branch (W3 7, already at the bar).
- Puzzles, races beyond the trail ride, fishing (W7).
- The real-phone pass: thumb aim, safe areas, frame rate and heat (U4,
  P6).

## Where the drafts differed

- **Horse (opus) kept; route map across the realms (codex) cut.** The
  horse lifts A8 and M8 from 4 in the two weakest categories that
  matter most (A, M); the map lifts U6 and U7 from 6 and W10, in W,
  the strongest category, and fix 6 already takes the waypoint off
  the water. The map is first in "Not this round".
- **Fights and bosses joined.** Opus's fair-fight borrow (tells,
  edge chevrons, learnable legends, stagger, hit-stop) and codex's
  boss-openings borrow are one borrow here; codex's concrete boss
  phases replace opus's generic "three phases each" (two for Vane and
  the Engine, three for the King), and codex's 60-180 s clean-win
  times replace opus's 3-6 minutes.
- **Boss attrition moved to fix first (codex).** Opus had it inside
  the borrow with a death returning to the current phase; codex made
  it a fix with a full reset per retry. The review names it a broken
  way to win (W5, P7), so it is fix 9, with codex's full reset.
- **Legend tells split.** Codex put the legends' 0.8 s windup and the
  off-screen cue in fix 3; the unfair legend death stays there (the
  review's M7 note), and the full tell system and edge chevrons stay
  in borrow 1.
- **Opening circuit and signals joined.** Codex's "pay off the first
  Stillwater circuit" and opus's "signals and finds" both aimed at W9
  and W11 with smoke, a horn and a real fail; they are borrow 4.
  Codex's dim-dock lantern fail and opus's hollowed place with a
  closed service are joined. Opus's caches, vistas, secrets and tally
  are kept against codex's "zone-wide cache pass" in Not this round,
  because the review's gap list asks for caches that pay gear (W8).
- **Codex's bow lesson moved** from its circuit borrow into fix 11,
  with the touch "E" and the desktop key list (U11).
- **Codex-only fixes kept:** dock and mill objectives (fix 8, from the
  review's W3, W8 and U9 notes), the landscape overlap (fix 11, U4
  note), the talk camera on Maren (fix 4, W1 and A7 notes), and the
  black after New Journey and the lost reload (fix 12, U2 and P5).
- **Opus-only fix kept separate:** the camera (fix 7); codex folded it
  into its trail fix.
- **Lodge regulars.** Codex's work beats for Maren, Aldo and Bess are
  in borrow 2; their kit pieces, mixed from both drafts, are with the
  other NPC models in borrow 3. Opus's amounts (8 folk at the lodge,
  4-6 hunters, 4 quick replies) are kept over codex's (3 regulars, 2
  hunters, 2 replies), and opus's slower chat rate is the base with
  codex's two-a-minute cap on top.
- **Creatures joined.** Opus's order (band 1-3 first, then the ones
  you shoot, then NPCs, then the hunter) with codex's anatomy and its
  idle-to-fall poses (A5). Codex's "Canopy Sentinel" is the room's
  Bough Sentinel.
- **Projections not taken:** codex's W9 5 → 7 (no room reaches 7 on
  W9; 6), W6 6 → 7 (the relight is not a new fight shape) and G4
  4 → 6 (boughs still fill frames; 5).

```json
{"room": "Pine Hollow", "slug": "pine-hollow", "author": "merged",
 "review_sha": "3602db843b9a5bd51addbb7f8dad2ca7a76cbd60",
 "fix_first": ["Respawn on the lodge roof",
               "Wolves hover, stick and pile on slopes",
               "More than two attackers; legends kill unread",
               "Wolves at the lodge; talk camera misses Maren",
               "Ride exits drop you into a live pack",
               "Waypoint into water, and snags",
               "Camera inside rocks and walls",
               "Dock and mill objectives can't be acted on",
               "Bosses won by dying",
               "Desktop right-click aim is a hold",
               "Prompts and hints don't match the device",
               "Continue offered on a fresh profile"],
 "borrows": [{"title": "Fights you lose by misreading them",
              "criteria": ["M7", "W5", "G6", "A3", "A5", "M6"],
              "source": "Cratefall (clean room); outside bar GW2 fair fight"},
             {"title": "A lodge that lives, and hunters on the roads",
              "criteria": ["M1", "A7", "U10", "M4", "U5"],
              "source": "Cratefall (clean room); outside bar WoW/GW2 hub"},
             {"title": "Creatures and people that hold up at arm's length",
              "criteria": ["A4", "A6", "A1", "P2", "A5"],
              "source": "Cratefall (clean room)"},
             {"title":
                "A first circuit that pays, and happenings seen from afar",
              "criteria": ["W1", "W9", "W11", "W8", "M5", "M6"],
              "source": "Cratefall (clean room); outside bar GW2 density"},
             {"title": "A horse for the forest floor",
              "criteria": ["M8", "A8", "W7"],
              "source": "Nalati (clean room); Cratefall (clean room)"}],
 "projected": {"G": 6.17, "W": 6.67, "M": 6.33, "A": 5.63, "U": 6.0,
               "P": 6.17}}
```
