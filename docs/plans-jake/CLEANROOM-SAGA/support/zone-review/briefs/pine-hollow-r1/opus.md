# Pine Hollow, round-1 brief (opus draft)

> Written by: Claude (opus brief writer, blind to the other draft)

## Header

- **Room:** Pine Hollow (clean room), slug `pine-hollow`
- **Repo:** `~/projects/game-demos/pine-hollow-clean-room`
- **Review:** `cleanroom-pine-hollow/REVIEW.md`, SHA
  `3602db843b9a5bd51addbb7f8dad2ca7a76cbd60`
- **Author:** opus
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

**Weakest categories:** A (4.25), P (5.33), M (5.42), U (5.50). All six
are under 7. The weakest rows are M1, A6, A7 and P4 at 3, then M7,
M8, A1, A4, A8, W10, G4, U2, U10 and U11 at 4.

**The shape of the problem.** The world, the quests and the menus are
good. What a player does most (fight wolves and men at close range)
is unfair and looks boxy up close, the hub is mannequins, and the
opening is broken by a roof respawn, a porch wolf and a waypoint
into the pond. Fix-first clears the broken half; the five borrows go
at the fights, the people, the creatures, the walk between places
and the missing mount.

## Fix first

Everything below is broken today. No criterion scored 0-2, so this
is the list of broken mechanics, plus the snag, waypoint and camera
faults both players hit. Each is standalone.

### 1. Death respawns the hunter on the lodge roof

**What is wrong:** after a death the hunter comes back on the roof of
Hollow Lodge, about 3.8 m above the ground, while the pack that
killed him waits stuck under the eaves. Neither side can hit the
other, and the only way off is to wriggle; one player lost three
minutes there.

**Where:** any death in the Stillwater band, most often at the dock
and the lodge.

**Fixed when:** ten deaths in ten different places in the levels 1-3
band each respawn the hunter on walkable ground (feet within 0.3 m of
the ground under them), at least 30 m from the nearest hostile, with
no hostile closer than 20 m for the first 5 s. No respawn point is on
a roof, a deck edge or a rock top.

### 2. Wolves hover, stick and pile on slopes

**What is wrong:** wolves hang in the air above the Birch Run bank in
impossible poses, and the mill pack piles onto one raised point.
Shots and bites still land, so it reads as broken, not as a tell.

**Where:** the Birch Run slope and the packs round Alder Watermill;
anywhere steep.

**Fixed when:** a walk past every band 1-3 pack with each one
aggroed shows no enemy whose feet sit more than 0.3 m off the ground
for more than 1 s, and no two enemies inside 0.5 m of each other for
more than 2 s.

### 3. More than two creatures attack at once

**What is wrong:** two melee attackers plus two ranged attackers are
allowed on the hunter at once, so three to five wolves bite in the
same second at the dock, at Howl over Stillwater and at ride exits.

**Where:** every pack fight; worst at Stillwater Dock and Howl.

**Fixed when:** across a full Howl over Stillwater and the dock pack,
no more than two enemies start an attack on the hunter within any
1 s window, melee and ranged counted together. The others circle,
growl or reposition at 6-10 m and are visibly waiting.

### 4. Wolves reach the lodge and break the first conversation

**What is wrong:** hostile wolves stand 13 m off the opening track
and 25 m from the lodge, walk onto Maren's porch and bite the hunter
while she is talking.

**Where:** Hollow Lodge, in the first two minutes.

**Fixed when:** in a 15 minute fresh run no hostile comes within 40 m
of Maren, Aldo or Bess; a chase that heads for the lodge gives up at
40 m and walks home. No level 1-3 pack sits within 40 m of the South
Track's first 150 m, and no level 13-15 creature roams within 150 m
of the lodge.

### 5. Ride exits drop you into a live pack

**What is wrong:** stepping off the Whisper Lift at Whisper Landing
and off the cart at Glimmerdeep puts the hunter inside an aggroed
pack before he can draw.

**Where:** Whisper Landing and the Glimmerdeep cart stop.

**Fixed when:** for 6 s after every ride exit no hostile is within
25 m, and the nearest pack starts idle, not hunting. The first fight
after the reveal starts when the hunter walks into it.

### 6. Snags and a waypoint that walks you into water

**What is wrong:** the quest diamond points straight at its target,
so it leads off the track into the inlet and the pond. The hunter
gets pinned on the dock boulders and in the pond, and has to back
out and go round buildings at the mill and the ranger's cabin.

**Where:** the South Track to Stillwater Dock; the dock boulders; the
mill; the cabin.

**Fixed when:** a walk following only the waypoint from the South
Track to each of the first three main quest targets stays on roads,
bridges and thresholds, enters water only where the step says swim,
and is never stuck for more than 2 s. Every boulder and edge on the
dock and pond shore lets the hunter slide off it.

### 7. The camera ends up inside rocks and walls

**What is wrong:** the camera boom pulls back into whatever is behind
the hunter, so whole frames are the back of a mossy boulder, a log
wall or sky, and on steep tight ground it drops under the hunter.
Boss frames hide the boss behind the hunter.

**Where:** the dock, the mill, the Heartpine roots, the boss arenas.

**Fixed when:** a 360° turn at 20 tight spots (beside boulders,
walls, banks and trunks) never shows the inside or back face of any
mesh; the boom pulls in smoothly (no snap), keeps the hunter's head
in frame, and the camera never drops below the hunter's waist. In a
boss fight the boss's head is on screen at least 80 % of the time.

### 8. Desktop right-click aim is a hold

**What is wrong:** on desktop the right mouse button aims only while
held; it should be a toggle.

**Where:** desktop, any drawn weapon.

**Fixed when:** one right click enters sights and they stay; a second
right click (or holstering) leaves. Hold-to-aim stays as an option
in settings, off by default.

### 9. A keyboard key on touch, and a key list forever on desktop

**What is wrong:** on a phone, the interact prompt shows a keyboard
"E". On desktop, a list of keys sits in the top left for the whole
game.

**Where:** every prompt on touch; the desktop HUD at all times.

**Fixed when:** on touch, prompts show a tap glyph and never a key
letter. On desktop, the key list shows for the first minute (or until
each key is used once), then lives behind a help key.

### 10. Continue is offered on a fresh profile

**What is wrong:** the game writes a level-1 save before it checks
for one, so a first-time player sees Continue.

**Where:** the title screen on a fresh profile.

**Fixed when:** with storage cleared, the title shows only New
Journey; after one minute of play and a reload, it shows Continue
with the right level and place.

## Five borrows

### 1. Fights you lose by misreading them

**Lifts:** M7 4 → 6, W5 6 → 7, A5 5 → 6, A3 6 → 7, G6 6 → 7, M6 5 → 6

**Build:** With the two-attacker cap in place, make every hit readable
and every big fight a set of beats instead of a damage race.

- **A tell before every hit.** Every lunge, charge and bite that can
  take more than 10 % of the hunter's health draws a red shape on the
  ground (a line for a lunge, a cone for a sweep, a ring for a slam)
  for at least 0.5 s before it lands; 0.8 s for legends and bosses.
  Poachers and gunners show a muzzle glint and an aim line 0.6 s
  before they fire.
- **A warning for what you can't see.** Any enemy starting an attack
  from outside the view puts a red chevron at the screen edge, on its
  side, at least 0.5 s before the hit lands.
- **Legends you can learn.** No single legend hit takes more than
  35 % of the health of a hunter at the legend's own level; from full
  health, standing still, a hunter lasts at least 20 s. Each legend
  (Old Whitemuzzle, Sootpaw, Old Greybark, the Thornwarden, Unit
  Seven) has one signature attack with its own tell and its own
  answer (step aside, break line of sight, shoot the glowing part).
  A stagger bar under the legend's plate fills on weak-point hits;
  when full the legend is knocked down for 3 s and takes 50 % more
  damage, with a one-word label over it.
- **Bosses in three named phases.** Garrick Vane, the Taproot Engine
  and the Hollow King each fight in three named phases shown on the
  boss bar. Each phase has one punish window of 2-3 s (for the King,
  his antlers lodge in the crown wood after a slam and the amber
  heart in his chest is open), and the phase change is a short beat
  (a roar, a shed of bark, new adds held to the two-attacker cap).
  A death returns you to the start of the current phase; the boss no
  longer heals back less each time you fall. Pools are cut so a hand
  player at the right level with the chapter's weapon wins in 3-6
  minutes.
- **Weight on contact.** A 40-70 ms hit-stop on a weak-point hit and
  90-120 ms on a kill or a charged Thunderbore shot (never on every
  carbine round); a wolf flinches away from the hit, visible at 10 m.

**How to check:** in the dock fight and Howl, every hit over 10 %
health had a tell on screen at least 0.5 s before it (count them in a
recording). A bot that stands still and holds fire loses to the
Hollow King; one that steps out of the red shapes wins with at most
one death. A fresh hand player at level 5 beats Old Whitemuzzle with
at most one death. Each story boss bar shows three phase names.

**Source:** Cratefall (clean room), the closest to the outside bar
for M7 and best for W5 (8). Its review: "Telegraph rings and cones,
off-screen attacker arrows at the screen edge, a stagger meter with
BROKEN and a finisher"; the Crate Titan "fights in three named phases
(Stacked, Unpacked, Core Exposed) with a planted-fist window". Shape
and amount: `showcase-zone-clean-room/docs/media/combat/README.md`
("A telegraph: red means leave": each attack its own wind-up, the
shortest 0.5 s) and `clips/titan-fist.mp4` (fist planted 2.6 s, a
punish topples it). Outside bar: GW2 fair fight, at most two
attackers, every hit telegraphed, off-screen warnings.

### 2. A lodge that lives, and hunters on the roads

**Lifts:** M1 3 → 5, A7 3 → 5, U10 4 → 6, M4 6 → 7, U5 5 → 6

**Build:** Make the forest floor feel worked and travelled.

- **People at work.** At least 8 ambient folk round Hollow Lodge,
  Barrow Sawmill and Alder Watermill (woodsmen hauling logs, a skinner
  at a drying rack, a cook at the fire, a ferryman at the dock), 4 in
  Silverbough and 4 in Brakkenhold. Each has a routine of two or three
  stops (work, walk, sit or eat) on a loop of 2-5 minutes. Maren,
  Aldo and Bess get a two-stop routine of their own and walk back to
  their post when the hunter comes within 15 m.
- **Talk that shows the speaker.** The talk camera frames the NPC's
  head and shoulders; each named NPC has a talk loop (head, hands)
  while lines play. When a fight comes within 20 m, people flinch,
  shout a line and step back toward a door.
- **Other hunters.** Four to six named hunters with a level and a
  title under the name ("Level 6, Birch Run trapper") walk the roads
  between the lodge, the camps and the mill, fight their own packs
  (never the hunter's fight, never his loot), rest at the lodge, and
  turn up at Howl over Stillwater and the other happenings.
- **Chat, light.** A chat icon with an unread badge by the minimap
  opens a panel with Zone and System tabs and four quick replies (no
  typing). The hunters speak in it about one line per 45-90 s at rest,
  more in a happening: a happening starting, a legend sighted or
  killed, "well shot" when the hunter levels. The badge counts to 5,
  then shows a dot, and clears on open; no chat lines are drawn over
  the play area. On desktop the panel can stay open as a small
  window bottom left.

**How to check:** standing 2 minutes on the lodge porch, at least six
people move between spots. In a fresh 15 minute run the hunter
passes another hunter on a road by minute 3, sees at least one at
Howl, and the chat badge lights inside 2 minutes; a quick reply
posts and gets an answer. A wolf chased to 20 m of the mill makes the
miller step back and call out.

**Source:** Cratefall (clean room), best for M1 (8) and U10 (7), and
closest to the outside bar for A7. Review: "38 town and outpost NPCs,
porters on routes, named simulated adventurers with levels and
titles who fight beside you and gather at the drop, zone/trade/group
chat", and its weakness to avoid, chat "at about seven lines a
minute, too busy" with a badge stuck at "9+". Shape:
`showcase-zone-clean-room/docs/media/clips/town-life.mp4` (9 s,
townsfolk on routes), `features/adventurers.jpg` and
`features/zone-chat.jpg` (tabs, quick replies and emotes, no
typing). Outside bar for A7: a WoW or GW2 hub with routines and an
idle and a talk loop each.

### 3. Creatures and people that hold up at arm's length

**Lifts:** A4 4 → 6, A6 3 → 5, A1 4 → 5, P2 5 → 6

**Build:** The camera is in first person for every fight, so the
wolf's head at 3 m is the most-seen model in the game. Rebuild in
this order, and stop when the first two are done if time is short.

- **Band 1-3 first:** the wolf, the boar and the stag. Each gets a
  tapered muzzle with a jaw, ears, a neck ruff or mane, jointed legs
  ending in paws or hooves, and fur or hide shading along the back,
  with no flat facet edge readable at 3 m. The hollowing (bark plates
  and amber glow) sits on top as growths, not as the body. Rares
  differ by a shape part (a broken antler, a scarred muzzle, a
  heavier ruff, extra bark plates), not only a tint.
- **Then the people you shoot:** the Ashcloak poachers and Garrick
  Vane get hoods, masks, coats and gear, and the Hollow King's head,
  neck and legs read as a living elk grown through with heartwood,
  not carved wood on sticks.
- **The people you talk to:** the ten named NPCs get three body
  builds (tall and lean, broad, short), faces modelled with brows,
  nose and beard as shape, and one kit piece each that reads at 10 m
  (Maren's ranger hat and lantern, Aldo's trophy belt and horn, Bess's
  apron and ledger, the miller's flour sack, and so on). No friendly
  shares the poachers' silhouette or colours.
- **The hunter:** a face under the hood at the talk camera, and the
  gear he carries shows: the stowed long gun on the back, the pistol
  on the hip, the charms on the belt.

**How to check:** a silhouette sheet of all 20 enemy types and the
ten named NPCs, solid black at 30 m: someone who has played 15
minutes names every one. A first-person frame at 3 m of a wolf, a
boar and a stag beside the forest's own logs and rocks shows no
visible box or octagon edge. Swapping the equipped weapon changes
the hunter's back in third person.

**Source:** Cratefall (clean room), best for A4 (8), A6 (7) and A1
(7). Review: "Each robot has its own silhouette and the workshop
palette"; NPCs "each has a hat, colour, prop or job kit"; "The weapon
in hand and on the back changes with the loadout". Its own weakness
to avoid: rares are "mostly a tint or glow, not a new shape". Shape:
`showcase-zone-clean-room/docs/media/combat/README.md`, one still per
enemy type by band (robot-mite through the Titan).

### 4. Signals and finds that pull you off the road

**Lifts:** W8 6 → 7, W9 5 → 6, W11 6 → 7, M5 6 → 7

**Build:** Give the walk between places something to see every half
minute, and make the forest's happenings visible from afar.

- **Happenings seen from afar.** When a happening starts (Howl over
  Stillwater and the other seven), a sign rises that reads from at
  least 150 m and over the trees: a column of red signal smoke on the
  forest floor, the lodge horn sounding, a lantern chain turning red
  in Brakkenhold, a bell in Silverbough. The minimap shows the event
  at its edge, and the tracker offers it over the main quest while
  the hunter is within 100 m.
- **A fail that changes the place.** A failed happening leaves a mark
  for 10 minutes: the place goes hollowed (amber haze, a hollowed
  elite camped there, the nearby service closed: the dock ferry, the
  mill, a vendor), and a short reclaim task clears it. The other
  hunters remark on it in chat.
- **Finds with a hint you can see.** On top of the 24 lore pickups:
  15 caches (5 per realm) marked from 40 m by a hunter's cairn with a
  red rag, a miner's chalk mark or an elven ribbon, each paying 20-60
  silver and materials, one in three a tonic or a charm; 9 vistas (3
  per realm), each a lookout that gives a 3 s camera beat, the place
  name on the map and XP; and 6 secrets (2 per realm) hinted by
  something seen or heard from afar (a glow in a crack of bark, a
  draught from a cave mouth, a song from a hollow trunk), each paying
  a unique charm or weapon variant found nowhere else.
- **A tally.** A Tally page in the journal shows each kind's count per
  realm and one line of hint for the nearest unfound find.

**How to check:** walking any forest-floor road, the gap between
seeing a find, a vista, a signal or a new place is never more than
40 s. A fresh 15 minute run logs at least 22 notices and at least one
cache opened and one vista found. Howl's smoke is visible from the
lodge porch. Failing Howl on purpose leaves the dock hollowed and
its ferry closed until the reclaim task is done.

**Source:** Cratefall (clean room), best for W8 (8) and W11 (8);
outside bar for W9 (GW2: a notice every 20-40 s). Review: "the
Rock's glow is seen from outside, and its squeeze led to Squeeze
Cave (60 XP) and the Climber's Stash (140 XP, 180 scrip). The Tally
Book tracks 52 brass cogs, 19 caches, 9 vistas, 5 secrets"; the
supply drop "has a countdown, a gold beam seen across the zone ...
and a fail branch". Its weakness to avoid: hints "formulaic ... five
times in a row". Shape:
`showcase-zone-clean-room/docs/media/features/tally-book.jpg` (155
finds in twelve kinds, a tile per kind with its count) and
`features/zone-event.jpg`.

### 5. A horse for the forest floor

**Lifts:** M8 4 → 6, A8 4 → 6, W7 6 → 7

**Build:** A horse from the Hollow Lodge stable, earned by a short
side quest from the stable hand at level 3-4 (inside the first 15
minutes of a fresh run).

- **Gaits and speed:** walk about 2.5 m/s, trot about 6 m/s, gallop
  10-11 m/s (about twice the hunter's run). The gallop widens the
  view a little and streams the ferns past. The horse jumps logs and
  fences up to 1 m, swims slowly across shallow water, and balks and
  rears at a drop over 2 m rather than going over.
- **A whistle:** on the forest floor the horse comes from out of
  sight and stands beside the hunter within 5 s. It waits at the
  Whisper Lift and the mine mouths; the lift, the cart, the canoe and
  the zipline stay the ways into the other realms.
- **Fighting from the saddle:** drawing a weapon goes to first person
  from the saddle, the horse holds a trot, and a pack loses interest
  after 40 m at a gallop.
- **The model:** saddle, bridle, mane and tail that move, a distinct
  leg cycle for each gait, the head turning into a turn, the hunter's
  legs in the stirrups, and mount and dismount moves.
- **One ride to do:** a timed trail from the lodge through the Birch
  Run to Elk Meadow under the Heartpine: 10 gates, bronze, silver and
  gold times, a missed gate costs 2 s, the best time kept on a board
  at the stable.

**How to check:** the South Track to the Whisper Lift on horseback is
at least 40 % faster than on foot, with no stop longer than 1 s on
the road. The whistle brings the horse inside 5 s at ten spots on
the forest floor. The trail ride records a time and the board shows
the best one after a reload.

**Source:** Nalati (clean room), M8 7: "the horse has its own gaits,
stamina and speed, comes to a whistle and balks or rears at
brinks"; shape in `nalati-clean-room/docs/media/clips/whistle.mp4`
(7 s, the horse canters in from across the meadow) and
`clips/gallop-the-wolf-road.mp4` (the lens widens with speed).
Cratefall (clean room), A8 7, for the timed course: "the loaner horse
mounted reliably and ran the lakeside course with a live timer";
`showcase-zone-clean-room/docs/media/clips/riding.mp4` (lap timer,
missed ring +2 s).

## Projected scores

After the fix-first list and the five borrows. Criteria not listed
stay where the review put them. U4 and P6 stay `?` until a real
phone.

| Id  | Now | After | Why                                        |
|-----|----:|------:|--------------------------------------------|
| G4  | 4   | 5     | Fix 7: boom never inside rocks or walls    |
| G6  | 6   | 7     | Borrow 1: hit-stop, tells, edge chevrons   |
| W1  | 6   | 7     | Fixes 4, 6: safe lodge, waypoint on roads  |
| W5  | 6   | 7     | Borrow 1: three named phases, no attrition |
| W7  | 6   | 7     | Borrow 5: a timed trail ride on horseback  |
| W8  | 6   | 7     | Borrow 4: caches, vistas, secrets that pay |
| W9  | 5   | 6     | Borrow 4: a find or signal every 40 s      |
| W10 | 4   | 5     | Fixes 1, 5, 6: respawn, ride exits, snags  |
| W11 | 6   | 7     | Borrow 4: smoke from afar, a real fail     |
| M1  | 3   | 5     | Borrow 2: routines, hunters, chat          |
| M4  | 6   | 7     | Borrow 2: chat works as a system           |
| M5  | 6   | 7     | Borrow 4: caches and secrets pay gear      |
| M6  | 5   | 6     | Borrow 1: legends a curve, not a wall      |
| M7  | 4   | 6     | Fix 3 and borrow 1: two attackers, tells   |
| M8  | 4   | 6     | Borrow 5: a horse; fix 6: no snags         |
| M9  | 6   | 7     | Fix 8: right-click aim toggles             |
| M12 | 6   | 7     | The fights no longer turn players away     |
| A1  | 4   | 5     | Borrow 3: a face, gear on the body         |
| A3  | 6   | 7     | Borrow 1: hit-stop and flinch              |
| A4  | 4   | 6     | Borrow 3: wolf, boar, stag, poachers, King |
| A5  | 5   | 6     | Borrow 1 and fix 2: tells, grounded packs  |
| A6  | 3   | 5     | Borrow 3: three builds, faces, a kit each  |
| A7  | 3   | 5     | Borrow 2: routines, talk loop, reactions   |
| A8  | 4   | 6     | Borrow 5: a ridden horse with gaits        |
| U5  | 5   | 6     | Borrow 2: a chat window on desktop         |
| U10 | 4   | 6     | Borrow 2: chat icon, badge, quick replies  |
| U11 | 4   | 5     | Fix 9: no "E" on touch, no key list        |
| P2  | 5   | 6     | Borrow 3: creatures match the forest       |
| P3  | 5   | 6     | Fix 7: no camera inside the world          |
| P4  | 3   | 5     | Fixes 1, 2, 6, 7: respawn, packs, camera   |
| P5  | 6   | 7     | Fixes 1, 6: no geometry soft-locks         |

| Category                  | Now  | After |
|---------------------------|-----:|------:|
| G Graphics                | 5.83 | 6.17  |
| W Zone, content, world    | 6.08 | 6.67  |
| M Good and fun MMO        | 5.42 | 6.33  |
| A Animated and detailed   | 4.25 | 5.63  |
| U UI and HUD              | 5.50 | 5.90  |
| P Polished, no slop       | 5.33 | 6.17  |
| **Overall**               | 5.40 | 6.14  |

A stays the weakest category: A2 (no feet on slopes) and the hunter's
model are only touched lightly. Nothing reaches 7 as a category this
round; W is closest.

## Not this round

- Day and night (M11 5): the fixed sun is the biggest world-system
  gap, but it touches every light and golden frame; next round.
- A detailed loading screen (U2 4): place art, tips and named stages.
- A quieter HUD (U3 5): HP only in combat, one toast slot, no
  permanent objective while travelling.
- Climbing between realms (M8): root and ladder climbs the zone brief
  names; the horse comes first.
- Roads, entrances and heights on the minimap and zone map (U6, U7).
- Feet on slopes for the hunter (A2 5).
- Dark interiors above lantern height: the Market Hall vault, the
  Heartchamber, canopy halls (G3, G2).
- The elven city reads as bare plank decks (W12, G2).
- Tree crowns as flat painterly cards up close (G1).
- Con colours by level gap and greyed "!" givers (M2 6).
- Quest steps with a choice or branch (W3 7, already at the bar).
- Puzzles, races beyond the trail ride, fishing (W7).
- The real-phone pass: thumb aim, safe areas, frame rate and heat (U4,
  P6).

```json
{"room": "Pine Hollow", "slug": "pine-hollow", "author": "opus",
 "review_sha": "3602db843b9a5bd51addbb7f8dad2ca7a76cbd60",
 "fix_first": ["Respawn on the lodge roof",
               "Wolves hover, stick and pile on slopes",
               "More than two attackers at once",
               "Wolves reach the lodge and break Maren's talk",
               "Ride exits drop you into a live pack",
               "Snags and a waypoint into water",
               "Camera inside rocks and walls",
               "Desktop right-click aim is a hold",
               "Keyboard E on touch, key list forever on desktop",
               "Continue offered on a fresh profile"],
 "borrows": [{"title": "Fights you lose by misreading them",
              "criteria": ["M7", "W5", "A5", "A3", "G6", "M6"],
              "source": "Cratefall (clean room); outside bar GW2 fair fight"},
             {"title": "A lodge that lives, and hunters on the roads",
              "criteria": ["M1", "A7", "U10", "M4", "U5"],
              "source": "Cratefall (clean room); outside bar WoW/GW2 hub"},
             {"title": "Creatures and people that hold up at arm's length",
              "criteria": ["A4", "A6", "A1", "P2"],
              "source": "Cratefall (clean room)"},
             {"title": "Signals and finds that pull you off the road",
              "criteria": ["W8", "W9", "W11", "M5"],
              "source": "Cratefall (clean room); outside bar GW2 density"},
             {"title": "A horse for the forest floor",
              "criteria": ["M8", "A8", "W7"],
              "source": "Nalati (clean room); Cratefall (clean room)"}],
 "projected": {"G": 6.17, "W": 6.67, "M": 6.33, "A": 5.63, "U": 5.9,
               "P": 6.17}}
```
