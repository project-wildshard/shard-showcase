# Pine Hollow, round 1 brief (opus draft)

> Written by: Claude (opus brief writer, blind to the other draft)

- **Room:** Pine Hollow (clean room), slug `pine-hollow`
- **Repo:** `~/projects/game-demos/pine-hollow-clean-room`
- **Review SHA:** `3602db843b9a5bd51addbb7f8dad2ca7a76cbd60` (the
  merged review of 2026-12-01; the room's code has not changed since)
- **Scores now:** overall **5.40**; G 5.83, W 6.08, M 5.42, A 4.25,
  U 5.50 (1 `?`), P 5.33 (1 `?`)
- **Weakest categories:** A (4.25), P (5.33), M (5.42); every category
  is under 7
- **Author:** opus
- **Date:** 2026-12-03 (round 1 redone against the catalogue rebuilt
  from each zone's newest review)

The review's verdict in one line: a real zone with a real arc and the
best light of any forest, held below the bar by what you spend the
most time doing (crowded, unreadable fights against boxy creatures,
sponge bosses), a fragile opening, and a hub of mannequins.

## 1. Fix first

No criterion scored 0-2. These are the broken mechanics the review
names and its fix-first list, plus the camera and route faults it
names under physics and traversal. Do all of them before any borrow.

1. **Respawn on the lodge roof.** After a death the hunter wakes on
   the Hollow Lodge roof, about 4 m above the ground, while the pack
   that killed him sits under the eaves where neither side can shoot.
   He has to wriggle off. Fix: respawn on open ground at a fixed,
   authored spot near the lodge door (or the nearest camp fire), with
   no hostile inside 25 m for the first 5 s. Check: die ten times in
   five places (dock, mill, Birch Run, Greyjaw Den, Ashridge); every
   respawn stands within 0.3 m of the ground, can walk in any
   direction at once, and takes no damage in its first 5 s.

2. **Creatures stuck on slopes and piled on one point.** Two wolves
   hang in the air off the Birch Run bank, and the mill pack piles
   onto one raised point. Fix: keep every creature's feet on the
   ground it stands on, and keep a pack spread. Check: over 60 s of a
   roused pack on the Birch Run slope and at the mill, no creature's
   feet are more than 0.3 m off the ground for more than half a
   second, and no two pack members overlap for more than 2 s.

3. **More than two attackers at once.** The game lets two creatures
   bite and two shoot at the same time, so three to five wolves hit
   the hunter together at the dock and at ride landings. Fix: at most
   two attackers at once, melee and ranged counted together; the rest
   circle, growl and wait their turn (a boss's own attacks aside).
   Check: rouse five wolves at Stillwater Dock and log every hit for
   60 s; never more than two different attackers land a hit inside
   any 2 s window.

4. **Wolves at Hollow Lodge, high-band hunters near the hub.** Hostile
   wolves walk onto Maren's porch and bite the hunter during her first
   talk; level 13-15 stalkers roam 76-82 m from the lodge. Fix: a safe
   ring round the lodge that no hostile enters, the first pack set back
   from the opening track, and every band at its own distance from the
   hub. Check: stand on the porch for 3 minutes in each of the first
   two chapters; no hostile comes inside 40 m. No creature more than
   three levels above the starter band is met within 150 m of the
   lodge.

5. **Ride exits into an active pack.** Stepping off the Whisper Lift
   at the landing and off the Glimmerdeep cart drops the hunter into
   a pack that is already attacking. Fix: a clear landing at each ride
   exit with the nearest pack set back and slow to notice, so the
   hunter can step off, look and draw. Check: ride each lift, cart,
   canoe and zipline five times; no damage in the first 5 s after
   stepping off, and no hostile within 20 m of the exit.

6. **Snags at the dock boulders, the pond and buildings.** The hunter
   is pinned between the dock boulders (twice), stuck at the pond edge,
   and has to back out round the mill and the ranger's cabin. Fix: the
   hunter slides along rocks, banks and walls instead of stopping
   dead, and every edge he can step onto he can step off. Check: run
   the opening route (lodge, dock, mill, cabin, Root Door) ten times by
   bot with random sideways nudges; no stop longer than 1 s without a
   player input causing it.

7. **The waypoint leads into the water.** The quest diamond points in
   a straight line, so following it from the lodge to the dock takes
   both players into the inlet and the pond. Fix: the waypoint leads
   along roads, bridges and thresholds, one leg at a time, and only
   points straight when the target is in plain reach. Check: follow
   the diamond from the lodge to every first-chapter target; the
   hunter never enters water unless the step asks for it.

8. **The camera buried in rocks and walls.** In play the camera pulls
   into whatever is behind the hunter, so whole frames fill with the
   back of a mossy boulder or a log wall, and on steep ground it drops
   under him. Fix: the camera pulls in smoothly before it reaches a
   rock, wall or trunk, and never sits inside one. Check: walk the
   dock, the mill, the Heartpine roots and a lodge corner with the
   camera swung behind; no frame where one surface within 1 m of the
   lens covers more than a third of the screen.

9. **Desktop right-click aim is a hold.** Aiming ends the moment the
   button comes up. Fix: right-click toggles aim; a second click (or
   holstering) drops it. Check: press and release right-click; the
   sights stay up; click again; they drop.

10. **A keyboard "E" on the touch prompt.** On a phone the interact
    prompt shows a keyboard letter. Fix: the touch prompt is a tap
    target with an icon. Check: in portrait and landscape, no keyboard
    letter appears anywhere on screen during the first 15 minutes.

11. **Continue offered on a fresh profile.** Boot writes a level-1
    save before it looks for one, so a brand-new player sees Continue.
    Fix: look first, write later. Check: with storage cleared, the
    title shows New Journey only.

## 2. Five borrows, ranked

### Borrow 1: Fights you can read: telegraphed legends and bosses in phases

Lifts **M7 4 → 6, W5 6 → 7, A5 5 → 6, M6 5 → 6**.

**Build.** Every fight in the forest should be lost by a mistake you
saw coming, never by standing still for ten seconds.

- **Tells for every big hit.** Any attack that can take more than a
  quarter of the hunter's health gets a wind-up pose and a ground
  shape drawn before it lands: amber means step aside, red means
  leave. At least 0.8 s for a common's lunge or charge, at least
  1.2 s for a legend's or a boss's big hit. A hit from outside the
  view shows an arc at that screen edge at least 0.6 s before it
  lands (the damage arrow today arrives with the hit, too late).
- **One trick per legend.** Each of the ten legends gets one
  signature mechanic of its own, in the hollowing's fiction: a tell
  you can read with the sound off, an answer that works with any
  ranged weapon, and a fail that hurts but never kills from full
  health. For example, Old Whitemuzzle thickens the mist round
  herself and only her amber eyes show; a shot to the eyes when they
  flare staggers her for 3 s. Old Greybark roots himself and grows a
  bark shell; the amber seams that crack open on his flanks are where
  he can be hurt. Ten legends, ten tricks, no two alike.
- **Three bosses, three phases each.** Garrick Vane, the Taproot
  Engine and the Hollow King each get three named phases shown on the
  boss bar, each phase with one mechanic and one opening: a window of
  2-3 s where a weak point glows and takes heavy damage. Adds come in
  one phase only, and count against the two-attacker cap. For the
  King, say: he plants his antlers into the crown and roots of amber
  light run across the floor (step off them), then the root-knots at
  the antler bases glow and can be shot to topple him. Retune the
  health pools so a player at the band's level with a band weapon
  wins each fight in 3 to 5 minutes with no deaths when they read the
  tells.
- **Drop the heal-back rule** (a boss healing back less each time the
  hunter falls) once the phases are in: the fight is won by reading
  it, not by dying.
- **Keep the boss in frame.** In a boss fight the camera and the
  first-person view keep the boss's head and its current weak point
  on screen; the King must never fill the frame as a brown wall.

How to check it:

- A bot that steps out of shapes and shoots the open weak points
  beats each story boss with 0 deaths in 3-5 minutes at the band's
  level; a bot that stands and shoots does not.
- Every killing blow in a logged fight (commons, legends, bosses) has
  a tell on screen at least 0.8 s before it (1.2 s for legends and
  bosses).
- From full health, no legend kills the hunter in under three of its
  telegraphed hits.
- Each of the ten legends and three bosses has a written tell, answer
  and fail line in the zone's own docs, and a still of the tell.

**Source.** Cratefall R3 (M7 7, W5 8, the catalogue's best). It caps
attackers at two outdoors, draws orange and red ground rings, shows a
red edge arc for off-screen hits, and gives every elite one mechanic
(a brood shell to sweep, a planted fist to punish). Its Titan has three
named phases with an exposed-core window; a competent bot killed it in
221 s with no deaths while a careless bot died five times without
moving it, every killing blow with a 1.4-2.2 s tell. Media:
Cratefall's `docs/media/combat/elites/README.md` ("a tell that reads with
the sound off, an answer ..., and a fail that hurts but never kills
from full health") and `docs/media/clips/titan-fist.mp4` (the fist
stays planted 2.6 s, a full punish topples the boss).

### Borrow 2: A lodge and trails that live: routines, passing hunters, chat as an icon

Lifts **M1 3 → 5, A7 3 → 4, U10 4 → 6, M4 6 → 7, W9 5 → 6**.

**Build.** The forest should feel shared: people at work in the three
realms, other hunters on the trails, and a quiet chat you can open.

- **Routines.** Every named NPC at Hollow Lodge, in Brakkenhold's
  halls and on Silverbough's decks walks a loop of at least three
  stops with a small piece of work at each (Maren walks from the
  porch to the notice post to the fire pit; Bess carries crates in
  from the dock store; Aldo pins fresh notes on the board and scrapes
  a pelt), on a loop of a few minutes, since the forest has no night.
  Add residents who are not quest givers, about eight per realm: a
  woodcutter, a smoker of fish, a dwarf hauling ore, an elf tending a
  lantern. NPCs near a fight react within 2 s: they duck behind a
  post, shout a line, or bar a door.
- **Other hunters.** Eight to twelve named hunters, each with a level
  and a title under the name, walk the trails between the lodges, the
  mill and the lift, fight packs of their own band, rest at camp
  fires, turn up by name at a happening and leave when it ends. They
  never join the player's fight, take a kill or touch loot. Meeting
  one counts as a sighting.
- **Chat as an icon.** A small chat icon with a count badge, closed
  by default. Open, it shows a few tabs (all, zone, system) and four
  quick replies and two emotes; the player cannot type, but the
  hunters and residents answer within a few seconds. Their lines
  follow what is going on (a happening at the dock, a legend sighted
  in the Hush, the player's level-up), and no line repeats inside ten
  minutes. On a phone the open panel takes no more than 45 % of the
  screen height; on desktop it is a small window in a corner.

How to check it:

- Stand at Hollow Lodge for 3 minutes: at least five NPCs change
  place, and at least one resident who gives no quest passes the
  porch.
- In 15 minutes of play from New Journey, meet at least three named
  hunters on the trails, and see at least one at a happening.
- The chat badge rises at least once every 2 minutes; a quick reply
  gets an answer within 10 s; at rest the chat is one icon.
- With a wolf fight inside 15 m of the lodge, every NPC there reacts.

**Source.** Cratefall R3 (M1 7, the only zone at 7): simulated
adventurers chat about what is happening, turn up at the supply drop
by name, answer quick replies, and pass through the square; chat is an
icon with a count badge that opens to tabs, quick replies and emotes
(U10 7). Brasscap R2 adds the routines (A7 6, the best with
Cratefall): townsfolk walk, go in and out of doors and answer a
"News?" request. Media: Cratefall's
`docs/media/features/adventurers-p.jpg` (a named level-4 adventurer
with a title on the field road) and
`docs/media/features/zone-chat-p.jpg` ("The player cannot type: quick
replies and emotes, and the zone's adventurers answer"). Avoid their
two weak points: Brasscap's townsfolk repeat one line, and
Cratefall's chat drawer takes much of portrait height.

### Borrow 3: Creatures that are animals, with the hollowing in their shape

Lifts **A4 4 → 6, A5 → 6 (with borrow 1), P2 5 → 6, G1 6 → 7**.

**Build.** The forest's creatures are what you look at in every fight,
and up close they read as lofted boxes: an octagon head on a cylinder
snout over tube legs. Rebuild them as animals first, and make the
hollowing (Maren's "wolves with bark on their backs") part of the
shape, not a highlight.

- **Animal forms.** Wolf, boar and stag (all of band 1-3) first, then
  the bear, the hounds and the rest of the twenty types: a real skull
  and muzzle, ears, a neck, shoulders and haunches, legs with joints
  and paws or hooves, a fur or hide outline that breaks the
  silhouette instead of a smooth tube. Photoreal in intent, to sit
  beside the forest's photo-textured logs and rocks.
- **The hollowing tells a story by band.** In band 1-3 a patch of bark
  across the shoulders and amber cracks along the spine; by band 7-9
  bark plates and twig growth through the hide; by band 13-15 a beast
  half turned to wood with root-like legs. The amber seams are the
  weak points the guns already reward, so the shape tells you where to
  shoot.
- **Rares by shape, not colour.** Every rare gets one change you can
  see in silhouette (a broken antler grown back as a branch, a mane of
  bark spikes, a missing ear and a scarred muzzle) and one trick of its
  own, and its arrival is called out once.
- **The King and the poachers.** The Hollow King keeps his antlers but
  gets an animal's head, neck and legs under the bark, and the
  poachers lose their block build (they get the new people of borrow
  5, in masks and grey cloaks).

How to check it:

- A still at 3 m of each band 1-3 creature in portrait, beside today's
  still: no straight polygon edge on the outline longer than a tenth
  of the body's length, and paws or hooves visible.
- A row of the five band stills in greyscale: a looker can put them in
  band order by the hollowing alone.
- Every rare tells apart from its common in a greyscale silhouette.

**Source.** Cratefall R3 (A4 8, the catalogue's best): every family
has its own silhouette and story, built from the zone's own idea (a
crate on legs, a tracked pallet jack, a drone; the boss a fifteen-metre
stack of crates), with announced rares that carry one trick each.
Media: Cratefall's `docs/media/combat/README.md` (one still per robot
family, a night variant and a rare, "Named rares carry one trick
each"). The borrow is the idea that the shape carries the zone's
story; the forms themselves are the room's own.

### Borrow 4: A horse from the lodge stable, the first chapter's payoff

Lifts **M8 4 → 6, A8 4 → 6, M6 → 6 (with borrow 1)**.

**Build.** The forest floor has trails worth riding and no mount. Give
the hunter a sturdy forest horse from a stable at Hollow Lodge, as the
payoff that closes the first chapter (inside the first 15 minutes).

- **Call and mount.** A whistle on one button calls the horse from
  anywhere on the forest floor; it arrives at a run within 6 s and the
  hunter swings up in one move. Walk, trot and a gallop of about 12 to
  13 m/s on the trails, slower in brush and shallow water; it steps
  over roots and jumps a fallen log of 1 m.
- **Shoot from the saddle.** Drawing a gun or the bow on horseback goes
  to first person from the saddle, as on foot; holstering returns to
  third person behind the horse.
- **Where it goes.** Everywhere on the forest floor and over the rope
  bridges that can carry it; it waits at the Whisper Lift, the mine
  mouths and the Heartpine's door, and the hunter dismounts there by
  himself.
- **The horse itself.** A head, mane and tail that move, a saddle,
  bridle and saddlebags, a four-beat gallop, breath in the morning
  mist, and an idle when it waits (it shifts its weight, crops grass).

How to check it:

- Whistle to mounted in 6 s or less from ten places on the forest
  floor.
- Lodge to the Greywood edge on horseback takes no more than half the
  time on foot, with no stop longer than 1 s on the waymarked trail
  over three runs.
- Draw on horseback: first person within 0.5 s; holster: back to third.
- A fresh save has the horse by the end of the first chapter.

**Source.** Brasscap R2 (M8 7): the horse comes when called, mounts
cleanly, gallops at 13 m/s and lets you fire in first person from the
saddle; its weak point is that a new save has no horse, which this
borrow avoids by making the horse the first chapter's reward.
Cratefall R3 (A8 7): its horse has a recognisable head, saddle and
tack, an articulated gallop and landing motion over fences. Media:
Brasscap's `docs/media/clips/horse-gallop.mp4` (7 s, a gallop across
open range) and Cratefall's `docs/media/clips/riding.mp4` (8 s,
gallop and jumps).

### Borrow 5: Faces worth talking to: a talk camera and people with their own look

Lifts **A6 3 → 5, A7 → 5 (with borrow 2), W1 6 → 7 (with the fix-first
opening)**.

**Build.** Today the forest's people share one box-limbed build with
painted faces, told apart only by tint and name plate, and the talk
camera never shows the speaker (Maren is off frame through her whole
opening). Make talking a close-up and make every named person their
own.

- **A talk camera on the speaker.** When a talk opens, the camera
  moves within half a second to a head-and-shoulders view of the
  speaker, who turns to the hunter, blinks, and uses at least three
  gestures (a point, an open hand, a nod or a shake) that follow the
  lines; the text types on and a tap finishes it. If anything blocks
  the view, the camera finds another angle rather than showing an
  empty wall.
- **Faces and builds.** Every named NPC (Maren, Aldo, Bess, Willem,
  Agnes, Hamish and the givers in Brakkenhold and Silverbough, about a
  dozen) gets an authored face (eyes with whites, brows, nose, mouth,
  hands with fingers), their own hair, beard or hat, and body
  proportions to suit (a broad sawyer, a wiry old huntmaster, a
  stocky dwarf, a tall elf).
- **A prop that names the job.** Each wears or carries one thing that
  says what they do before the plate does: the warden's ranger badge
  and longbow, the huntmaster's trophy pelt and skinning knife, the
  quartermaster's apron and ledger, the sawyer's crosscut saw.
- **Friend from foe.** The forest's people and the Ashcloak poachers
  no longer share a build: the poachers keep masks and grey cloaks.

How to check it:

- In portrait, the speaker's head fills at least a quarter of the
  frame height in every talk, and talking to each named NPC in their
  usual place never shows an empty frame.
- With the name plates hidden, a looker tells all dozen named NPCs
  apart from one still each; no two share hat, hair and prop.
- A still of Hamish Barrow beside an Ashcloak Trapper reads as friend
  and foe at a glance.

**Source.** Brasscap R2 (A6 7, the best clean room): the close-ups
hold up (the sheriff's face, eyes and brows, star, vest buttons and
buckle; the gunsmith's apron and a rancher's hat and porch posture
name their roles before the plate), and the talk camera pulls in with
turns and hand gestures (A7 6). Media: Brasscap's
`docs/media/hud/talk-p.jpg` (a head-and-shoulders talk with a gesture
and typewriter text). Avoid its weak points: blocky claw hands, and a
talk camera that once showed an empty street.

## 3. Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; every other criterion keeps its score.

| Id  | Now | After | Why                                               |
|-----|----:|------:|---------------------------------------------------|
| G1  |   6 |     7 | Creatures and people stop breaking the style      |
| G4  |   4 |     5 | Camera out of rocks (fix), boss kept in frame     |
| W1  |   6 |     7 | Safe porch, waypoint on the road, Maren on screen |
| W5  |   6 |     7 | Three phased bosses, no attrition rule            |
| W9  |   5 |     6 | Hunters and life on the trails add sightings      |
| W10 |   4 |     5 | Waypoint by road, snags and ride exits fixed      |
| M1  |   3 |     5 | Routines, named hunters, chat                     |
| M4  |   6 |     7 | Chat exists and answers                           |
| M6  |   5 |     6 | Fair curve; the horse closes chapter one          |
| M7  |   4 |     6 | Two attackers, tells, legend tricks, phases       |
| M8  |   4 |     6 | A horse; no snags                                 |
| M9  |   6 |     7 | Right-click toggle                                |
| M12 |   6 |     7 | Fights worth coming back for                      |
| A4  |   4 |     6 | Animal forms, hollowing by band, rares by shape   |
| A5  |   5 |     6 | Wind-ups and tells for every big hit, grounded    |
| A6  |   3 |     5 | Faces, builds and job props                       |
| A7  |   3 |     5 | Routines, fight reactions, talk gestures          |
| A8  |   4 |     6 | The horse                                         |
| U10 |   4 |     6 | Chat as an icon with a badge and quick replies    |
| U11 |   4 |     5 | No keyboard letter on touch                       |
| P2  |   5 |     6 | One style from the wide shot to the creature      |
| P3  |   5 |     6 | Camera never inside rocks or walls                |
| P4  |   3 |     5 | Respawn on the ground, creatures grounded         |
| P5  |   6 |     7 | Roof and boulder soft-locks gone                  |

| Category | Now  | After | `?` |
|----------|-----:|------:|----:|
| G        | 5.83 |  6.17 |   0 |
| W        | 6.08 |  6.42 |   0 |
| M        | 5.42 |  6.25 |   0 |
| A        | 4.25 |  5.38 |   0 |
| U        | 5.50 |  5.80 |   1 |
| P        | 5.33 |  6.17 |   1 |
| Overall  | 5.40 |  6.03 |   2 |

A stays the weakest category: the hunter's own model (A1 4) and motion
(A2 5) are untouched this round.

## 4. Not this round

- **Loading screen (U2 4):** the title card with a thin bar; a detailed
  one with place art, lore and tips is a cheap U lift for next round.
- **Quiet HUD (U3 5, U11):** HP and XP always on, toasts three deep,
  the desktop key list on screen forever; one toast slot and HP only in
  combat would help.
- **Day and night (M11 5):** a fixed morning sun; a day cycle is a big
  change to the zone's best asset, its light, so it waits.
- **Happenings seen from afar (W11 6):** Howl's signal is a text line;
  smoke or a horn over the pond, and a fail that changes the world.
- **Caches that pay gear (W8 6):** lore pays text only; hidden caches
  in the trees and mines.
- **The hunter's own model (A1 4):** faceless, gear never shows.
- **Climbing (M8):** the description's climbs between realms.
- **Hit-stop (G6, A3):** none anywhere; a short beat on heavy hits.
- **Map with roads and entrances (U6 6, U7 6):** a flat grid today.
- **Desktop MMO HUD (U5 5):** no action bar or target frame.
- **Bare halls and decks (G2 5):** Brakkenhold and Silverbough need set
  dressing; borrow 2's residents only start it.
- **Dark interiors (G3):** the Market Hall vault and Heartchamber.
- **Con colours (M2 6):** nameplates by threat, givers greyed by level.
- **Rides with something to do (W7 6):** today they are watches.

```json
{"room": "Pine Hollow", "slug": "pine-hollow", "author": "opus",
 "review_sha": "3602db843b9a5bd51addbb7f8dad2ca7a76cbd60",
 "fix_first": ["Respawn on the lodge roof",
               "Creatures stuck on slopes and piled on one point",
               "More than two attackers at once",
               "Wolves at Hollow Lodge, high-band hunters near the hub",
               "Ride exits into an active pack",
               "Snags at the dock boulders, the pond and buildings",
               "The waypoint leads into the water",
               "The camera buried in rocks and walls",
               "Desktop right-click aim is a hold",
               "A keyboard E on the touch prompt",
               "Continue offered on a fresh profile"],
 "borrows": [{"title": "Fights you can read: telegraphed legends and bosses in phases",
              "criteria": ["M7", "W5", "A5", "M6"],
              "source": "Cratefall R3"},
             {"title": "A lodge and trails that live: routines, passing hunters, chat as an icon",
              "criteria": ["M1", "A7", "U10", "M4", "W9"],
              "source": "Cratefall R3, Brasscap R2"},
             {"title": "Creatures that are animals, with the hollowing in their shape",
              "criteria": ["A4", "A5", "P2", "G1"],
              "source": "Cratefall R3"},
             {"title": "A horse from the lodge stable, the first chapter's payoff",
              "criteria": ["M8", "A8", "M6"],
              "source": "Brasscap R2, Cratefall R3"},
             {"title": "Faces worth talking to: a talk camera and people with their own look",
              "criteria": ["A6", "A7", "W1"],
              "source": "Brasscap R2"}],
 "projected": {"G": 6.17, "W": 6.42, "M": 6.25, "A": 5.38, "U": 5.8,
               "P": 6.17}}
```
