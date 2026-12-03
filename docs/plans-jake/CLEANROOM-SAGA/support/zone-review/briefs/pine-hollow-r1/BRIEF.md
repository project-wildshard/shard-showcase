# Round-1 brief: Pine Hollow

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Pine Hollow (clean room), slug `pine-hollow`
- **Repo:** `~/projects/game-demos/pine-hollow-clean-room`
- **Review SHA:** `3602db843b9a5bd51addbb7f8dad2ca7a76cbd60` (merged
  review of 2026-12-01; the room has not changed since)
- **Scores now:** overall **5.40**; G 5.83, W 6.08, M 5.42, A 4.25,
  U 5.50 (U4 `?`), P 5.33 (P6 `?`)
- **Weakest categories:** A (4.25), P (5.33), M (5.42); all six are
  under 7
- **Author:** merged, from `opus.md` and `codex.md`
- **Date:** 2026-12-03 (round 1 redone against the catalogue rebuilt
  from each zone's newest review)

The review in one line: a real zone with a real arc and the best
forest light of any room, held down by what you spend most time doing
(crowded, unreadable fights against boxy creatures, sponge bosses), a
fragile opening and a hub of mannequins. Keep the light, the
Heartpine with its stacked realms and rides, and the quest content and
menus; those are its best.

## 1. Fix first

No criterion scored 0-2. These are the review's fix-first list and the
broken mechanics it names under fights, traversal, camera and the HUD.
Do all of them before any borrow, and confirm each is still broken
first.

1. **Respawn on the lodge roof.** After a death the hunter wakes on the
   Hollow Lodge roof, about 4 m above the ground, with the pack that
   killed him stuck under the eaves where neither side can shoot. Fix:
   respawn on open, walkable ground in the lodge yard, bag and quest
   progress kept. Check: die at Stillwater Dock, in Birch Run, at the
   mill and outside the lodge; every respawn stands on the ground, can
   walk out through the gate at once and takes no damage in its first
   5 s.

2. **Creatures off the ground and piled on one point.** Two wolves hang
   in the air off the Birch Run bank and the mill pack piles onto one
   raised point. Fix: keep every creature's feet on the ground it
   stands on, its hit volume where its body is, and a pack spread.
   Check: watch a full chase and retreat at Birch Run and at the mill;
   no creature's feet are more than 0.3 m off the ground for more than
   half a second, no two overlap for more than 2 s, and each takes a
   hit where its body appears.

3. **Snags at the dock boulders, the pond, the mill and the cabin.**
   The hunter is pinned between the dock boulders, trapped at the pond
   bank, and has to back out round the mill and the ranger's cabin; a
   lore page by the dock sits underwater. Fix: the hunter slides along
   rocks, banks and walls instead of stopping dead, every edge he can
   step onto he can step off, and the page sits where he can pick it
   up on foot. Check: run the opening route (lodge, dock, mill, cabin,
   Root Door) both ways ten times by bot with random sideways nudges;
   no stop longer than 1 s that no input caused, and the hunter swims
   out by the waymarked bank.

4. **More than two attackers, and hits with no warning.** Two biters
   and two shooters may attack at once, so three to five wolves hit
   the hunter together at the dock and at ride landings; the damage
   arrow for an off-screen hit arrives with the hit. Fix: at most two
   committed attackers at once, bites, shots and a boss's adds counted
   together, the rest circling and waiting their turn; an arc at the
   screen edge at least 0.6 s before an off-screen hit lands. Check:
   rouse five wolves at the dock and a mixed ranged pack and log every
   hit for 60 s; never more than two different attackers land inside
   any 2 s window, and every off-screen hit has its edge cue first.

5. **Wolves at the lodge, high-band hunters near the hub.** Wolves walk
   onto Maren's porch and bite the hunter during her first talk, and
   level 13-15 stalkers roam 76-82 m from the lodge. Fix: a safe ring
   round the lodge that no hostile enters, the first pack set back from
   the opening track, and each band at its own distance from the hub.
   Check: stand on the porch for 3 minutes in each of the first two
   chapters with no hostile inside 40 m; lure a wolf toward the porch
   and it turns back; nothing more than three levels above the starter
   band is met within 150 m of the lodge.

6. **Ride exits into an active pack.** Stepping off the Whisper Lift at
   its landing and off the Glimmerdeep cart drops the hunter into a
   pack that is already attacking. Fix: a clear landing at each ride
   exit with room to turn and draw, and a visible threshold before the
   nearest pack notices. Check: ride each lift, cart, canoe and zipline
   both ways with a pack alive; no hostile within 20 m of the exit and
   no damage in the first 5 s after stepping off.

7. **A waypoint that leads into the water.** The quest diamond points in
   a straight line, so from the lodge to the dock it walks the hunter
   into the inlet and the pond; the dock hunt keeps pointing at an empty
   rally point after the wolves spread, and the mill counter ticks on a
   distant boar. Fix: the waypoint leads along roads, bridges and
   thresholds one leg at a time, to the lift, stair or door on the
   hunter's own level when the target is above or below; a hunt marker
   follows its live targets, and a kill outside the marked hunt area
   leaves its counter alone. Check: follow the diamond from the lodge
   to every first-chapter target and one route each to the mines and
   the crowns; the hunter never enters water unless the step asks for
   it, and the last dock wolf is findable inside the marked area.

8. **The camera buried in rocks and walls.** The camera pulls into
   whatever is behind the hunter, so whole frames fill with the back of
   a boulder or a log wall, and on steep ground it drops almost under
   him. Fix: the camera pulls in smoothly before it reaches a rock,
   wall or trunk and never sits inside one. Check: orbit at the dock,
   the mill, the Heartpine roots and a lodge corner, then walk the dock
   and cart approaches with the camera swung to the tight side; no
   frame where one surface within 1 m of the lens covers more than a
   third of the screen.

9. **Desktop right-click aim is a hold.** Aiming ends the moment the
   button comes up. Fix: right-click toggles aim; a second click or a
   holster drops it. Check: draw, press and release right-click, the
   sights stay up; click again, they drop; holster, back to third
   person.

10. **Keyboard letters on touch, a cluttered landscape view.** On a
    phone the interact prompt shows a keyboard "E", and in landscape
    the waypoint diamond overlaps the tracker text and enemy plates
    stack mid-screen. Fix: touch prompts are tap targets with an icon;
    the diamond and plates keep clear of the tracker and of each other.
    Check: open talk, loot and boarding prompts in portrait and
    landscape and use them by touch; no keyboard letter appears in the
    first 15 minutes on touch; in a landscape dock fight the objective
    reads and the target's plate is clear.

11. **Continue on a fresh profile, and a fragile save.** Boot writes a
    level-1 save before it looks for one, so a new player is offered
    Continue; New Journey over a save costs a second load with a black
    gap; a reload of a fresh profile can lose the save; a geometry
    warning repeats on every load. Fix: look first, write later; one
    visible transition into a new journey. Check: with storage cleared
    the title shows New Journey only; accept Maren's quest, pick up an
    item and reload, and Continue returns with both; starting over
    takes one transition; the load shows no repeating warning.

## 2. Five borrows, ranked

### Borrow 1: Fights you can read: tells, a trick per legend, bosses in phases

Lifts **M7 4 → 6, W5 6 → 7, M12 6 → 7, A5 5 → 6 (with borrow 4)**.

**Build.** Every fight in the forest should be lost by a mistake the
hunter saw coming, never by standing still for ten seconds, and every
boss won by reading it, never by dying until it heals back too little.

- **Tells for every big hit.** Any attack that can take more than a
  quarter of the hunter's health gets a wind-up pose and a ground shape
  drawn before it lands: amber means step aside, red means leave. At
  least 0.8 s for a common's lunge or charge, 1.4-2.2 s for a legend's
  or a boss's big hit.
- **One trick per legend.** Each legend gets one mechanic of its own in
  the hollowing's fiction: a tell you can read with the sound off, an
  answer that works with any ranged weapon, and a fail that hurts but
  never kills from full health. For example, Old Whitemuzzle thickens
  the mist round herself until only her amber eyes show, and a shot to
  the eyes when they flare staggers her for 3 s; Old Greybark grows a
  bark shell and the amber seams that crack on his flanks are where he
  can be hurt. Start with the legends nearest the lodge; no two tricks
  alike.
- **The Hollow King in three phases.** The hunter enters the crown by
  choosing to cross its threshold. Phase one: bait an antler sweep and
  step clear to expose a split in his bark. Phase two: he draws strength
  through the roots; trace the glow to two exposed root knots and shoot
  them from clear lanes. Phase three: a pulse runs through the crown in
  marked bands; step into the visible gap and shoot the open heart. Each
  punish window lasts long enough for a full bow draw and shot (about
  2.5 s). Name the phases on the boss bar, give a short wide view at
  each change so the King and the next safe lane are in frame, and let
  the Heartpine visibly settle on the win before the walk back to
  Maren. Adds come in one phase only and count against the two-attacker
  cap.
- **Vane and the Taproot Engine.** Each gets one opening of its own
  (a weak point that glows for 2-3 s after a readable attack) and a
  health pool sized so the fight lasts 3-5 minutes when the opening is
  used.
- **No heal-back.** Drop the rule that a boss heals back less after each
  death; a retry starts with the same health and rules as the first
  attempt, from the boss's own checkpoint.

How to check it:

- With the gear earned by that chapter, a bot that steps out of the
  shapes and shoots the openings beats Vane, the Engine and the King
  each in one life in 3-5 minutes (the King in about 4); a bot that
  stands and shoots does not.
- Every killing blow in a logged fight has a tell on screen at least
  0.8 s before it (1.4 s for legends and bosses).
- From full health no legend kills the hunter in fewer than three of its
  telegraphed hits.
- A deliberate death in a boss fight restarts with the same boss health
  as the first attempt.
- Check the tells, safe lanes and weak points in live portrait play
  with the bow drawn.

**Source.** Cratefall R3 (M7 7, W5 8, the catalogue's best). It caps
outdoor attackers at two, draws orange and red ground rings, shows a red
edge arc for off-screen hits, and gives named elites one mechanic each.
Its Titan is taken through a portal, has three named phases and an
exposed-core window; a competent bot killed it in 221 s with no deaths
while a careless bot died five times without moving it, every killing
blow with a 1.4-2.2 s tell. Media: Cratefall's
`docs/media/clips/titan-fist.mp4` (the fist stays planted 2.6 s) and
`docs/media/combat/elites/README.md` (tell, answer, a fail that never
kills from full health).

### Borrow 2: A first fifteen minutes that pays

Lifts **W1 6 → 7, W9 5 → 6, M6 5 → 7, U11 4 → 6** (with the fix-first
opening).

**Build.** A new hunter should meet a fight, a payoff and a set piece
in the first fifteen minutes, on safe ground, with each control taught
once.

- **A first hunt that lands.** The hunter reaches Maren on foot inside
  90 s. The talk camera shows her (borrow 5) holding a strip of shed
  bark, and she sends him to track one hollowed wolf on dry, open
  ground at Birch Run. After that first wolf, the rest of the hunt is
  short encounters on reachable ground, closing with a hand-in at the
  lodge, level 2 and one reward he can use at once.
- **A loaned weapon, tried safely.** Bess loans a lever rifle; the
  hunter tries it on a stump target behind the lodge, then uses it on
  the boars on the way to the mill.
- **Finds on the walk.** Put the trail finds that teach the forest
  (pages, tracks, a hollowed stump) where this walk passes them, show
  the stopped wheel as a problem the hunter can act on, and frame the
  Heartpine through the last turn of the trail as a quiet set piece.
- **Hints once.** Teach bow hold-and-release once, at the first draw,
  and weapon switching once, at the first switch. Move the always-on
  desktop key list into Help. On touch, hints name touch controls,
  never keys.

How to check it, from New Journey, timed by the game clock:

- The first fight lands by minute 2, the hunt is handed in and the
  loaner used by minute 15, with the first chapter's payoff in hand.
- In 15 minutes, 23-45 new sights or sounds (one every 20-40 s), 8-15
  meaningful actions and at least two set pieces, with no stretch over
  90 s without something new.
- A second run that takes the first board job too reaches the same
  payoff.
- The second use of each taught action shows no hint; no key list sits
  on screen in desktop play.

**Source.** Brasscap R2 (W1 7, W9 7, M6 7, U11 7). A quick town lead
and a cinematic close-up give the first job a purpose; both played
openings landed a first fight, a collectible, a hand-in and level 2 in
the first minutes; a borrowed gun is tried on a fence before the
shooters; coach hints show once when they matter. Its 15-minute sample
logged 29 notices, 21 interactions and three set pieces. Media:
Brasscap's `docs/media/features/bottles-p.jpg`.

### Borrow 3: Hunters on the trails, a Howl you can see, chat as an icon

Lifts **M1 3 → 5, W11 6 → 7, U10 4 → 6, M4 6 → 7, W9 (with borrow 2)**.

**Build.** The forest should feel shared: other hunters on the trails,
a happening you can see from afar that they answer too, and a quiet
chat you can open.

- **Other hunters.** Six to ten named hunters, each with a level and a
  title under the name, walk the trails between the lodges, the mill and
  the lift, fight packs of their own band and rest at camp fires. They
  never join the player's fight, take a kill or touch loot.
- **Howl over Stillwater, seen and answered.** When Howl starts, a ward
  horn sounds and smoke rises over the dock lantern, visible from the
  trail approaches, with a clear way in from shore. Two of the named
  hunters head there under their own steam and call out what they see;
  one scouts the approach, one tends the lantern. Keep the three waves
  and the 150 s clock. A win leaves the lantern lit and pays once; a
  timeout puts the lantern out, the hunters fall back, and the dark
  lantern stays visible at the dock until the next cycle.
- **Chat as an icon.** A small chat icon with an unread badge, closed by
  default. Open, it has a few tabs (all, zone, system), four quick
  replies (where to go, what's happening, thanks, on my way) and two
  emotes; the player cannot type, and the hunters answer within a few
  seconds with something useful about the approach or the live event.
  Lines follow what is going on (Howl, a legend sighted, the player's
  level-up), and none repeats inside ten minutes. On a phone the open
  panel takes no more than 45 % of the screen height.

How to check it:

- In 15 minutes from New Journey, meet at least three named hunters on
  the trails.
- Watch one Howl success and one timeout, starting from the lodge: the
  smoke is visible from two trail approaches before arrival, both
  hunters arrive on their own, and the dark lantern stays after the
  timeout. Howl also starts and ends while the hunter is elsewhere, and
  the defence never completes itself.
- The badge rises at least once every 2 minutes; each quick reply gets
  an answer within 10 s; at rest the chat is one icon.

**Source.** Cratefall R3 (M1 7, W11 8, U10 7, the catalogue's best):
named adventurers chat about what is happening, turn up at the supply
drop by name and answer quick replies; the drop shows a light beam
across the zone, a countdown and a fail when it expires; chat is an
icon with a count badge that opens to tabs, quick replies and emotes.
Brasscap R2 adds a "News?" reply and overheard lines. Media:
Cratefall's `docs/media/features/adventurers-p.jpg` (a named level-4
adventurer with a title on the field road) and
`docs/media/features/zone-chat-p.jpg`. Avoid its weak point: its chat
drawer takes much of portrait height.

### Borrow 4: Creatures that are animals, with the hollowing in their shape

Lifts **A4 4 → 6, A5 5 → 6, G1 6 → 7, P2 5 → 6**.

**Build.** The creatures are what the hunter looks at in every fight,
and up close they read as lofted boxes. Rebuild six of them as animals
and people first, with the hollowing ("wolves with bark on their
backs") as part of the shape, not a highlight.

- **Six first: the wolf, the boar, the Ashcloak trapper, the Glimmerdeep
  crawler, the Canopy Sentinel and the Hollow King**, one from each
  band and the finale. Animals get a real skull and muzzle, ears, neck,
  shoulders and haunches, jointed legs and paws or hooves, and a fur or
  hide outline that breaks the silhouette; the trapper a cloaked,
  masked build that never reads as one of the lodge's people; the King
  an animal's head, neck and legs under the bark. Surfaces hold up
  beside the forest's photo-textured logs and rocks.
- **The hollowing by band.** In the first band a patch of bark across
  the shoulders and amber cracks along the spine; later, bark plates
  and twigs through the hide; at the top, a beast half turned to wood.
  The amber seams are the weak points, so the shape says where to shoot.
- **Bodies that tell.** A wolf gathers on its haunches, a boar digs in
  before a charge, a trapper braces, a crawler plants before a lunge, a
  sentinel winds back before a throw, the King's weight moves through
  his antlers and shoulders. Each action ends in a recovery with planted
  feet, a readable hit reaction and a finished fall, not a fade.
- **Rares by shape.** The rare wolf gets one change you can see in
  silhouette (a broken antler regrown as a branch, a mane of bark
  spikes) before its glow shows.

How to check it:

- In each creature's own habitat, identify all six at about 20 m with
  plates hidden; at about 4 m in portrait, watch a side turn and one
  full windup, attack, recovery and death.
- A still at 3 m of each, beside today's: no straight polygon edge on
  the outline longer than a tenth of the body, and paws or hooves
  visible.
- The common and rare wolf side by side in greyscale tell apart.

**Source.** Cratefall R3 (A4 8, A5 7, the catalogue's best): six
families built around separate silhouettes and ways of moving, each
from the zone's own idea (a crate on legs, a tracked pallet jack, a
drone; the boss a fifteen-metre stack of crates); the mite gathers and
leaps, the drone hovers and dives; rares are announced and carry one
trick. Media: Cratefall's `docs/media/combat/README.md` and
`docs/media/combat/robot-pallet-p.jpg`. The borrow is that the shape
carries the zone's story, at six families; the forms are the room's
own.

### Borrow 5: The lodge's people: their own look, work rounds, a talk camera

Lifts **A6 3 → 5, A7 3 → 5, W1 (with borrow 2)**.

**Build.** Today the forest's people share one box-limbed build with
painted faces, stand on one spot, and the talk camera never shows the
speaker (Maren is off frame through her whole opening). Make talking a
close-up, make each named person their own, and put the lodge to work.

- **A talk camera on the speaker.** When a talk opens the camera moves
  within half a second to a head-and-shoulders view of the speaker, who
  turns to the hunter, blinks and uses at least three gestures (a point,
  an open hand, a nod or shake) tied to the lines. If anything blocks
  the view it finds another angle, never an empty wall.
- **Faces and builds.** Every named person (Maren, Aldo, Bess, Willem,
  Agnes, Hamish and the givers in Brakkenhold and Silverbough, about a
  dozen) gets an authored face with eyes, brows, nose and mouth, hands
  with fingers, their own hair, beard or hat, and a build to suit (a
  broad sawyer, a wiry huntmaster, a stocky dwarf, a tall elf), plus one
  prop that names the job before the plate does (the warden's badge and
  longbow, the huntmaster's pelt and knife, the quartermaster's apron
  and ledger).
- **Work rounds at the lodge.** Maren walks a gate-to-porch inspection,
  Bess a shelf-to-counter restock, Aldo a round of the board with fresh
  notes; each has one work motion, one idle and one talk gesture, and
  they acknowledge one another when their rounds meet. A wood carrier
  and one other worker who give no quests go about their jobs in the
  yard. Each service stays usable along its round; talking pauses the
  round, leaving resumes it. If a fight comes near, people duck, shout
  or bar a door within 2 s.

How to check it:

- Watch two minutes from the lodge gate: all three staff do their jobs
  and both workers cross the yard unprompted; talk to each mid-round,
  use the shop and the board, walk off and see them resume.
- In portrait, the speaker's head fills at least a quarter of the frame
  height in every talk, and no talk shows an empty frame.
- With plates hidden, a looker tells the dozen named people apart from
  one still each, and a lodge person beside an Ashcloak trapper reads as
  friend and foe at a glance.

**Source.** Brasscap R2 (A6 7, A7 6, the best clean room): close-ups
hold up (the sheriff's face, eyes, brows, star and buckle; an apron and
a hat and porch posture name roles before the plate), townsfolk walk on
routines, and the talk camera pulls in with turns and hand gestures
over typewriter text. For routines the catalogue's outside bar applies
(no room does A7 well): a WoW or GW2 hub with NPCs on rounds, an idle
and a talk loop each, and ambient workers with jobs of their own.
Media: Brasscap's `docs/media/hud/talk-p.jpg`. Avoid its weak points:
blocky claw hands, and a talk camera that once showed an empty street.

## 3. Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; every other criterion keeps its score.

| Id  | Now | After | Why                                              |
|-----|----:|------:|--------------------------------------------------|
| G1  |   6 |     7 | Creatures and people stop breaking the style     |
| G4  |   4 |     5 | Camera clears rocks; boss kept in frame          |
| W1  |   6 |     7 | Safe porch, first hunt pays, Maren on screen     |
| W5  |   6 |     7 | King in phases, openings, no heal-back           |
| W9  |   5 |     6 | Finds on the walk, hunters, two set pieces       |
| W10 |   4 |     6 | Route waypoint, snags, roof, ride exits fixed    |
| W11 |   6 |     7 | Smoke and horn from afar, a fail you can see     |
| M1  |   3 |     5 | Named hunters, chat, people at work              |
| M4  |   6 |     7 | Chat exists and answers                          |
| M6  |   5 |     7 | First chapter pays in 15 min; no legend wall     |
| M7  |   4 |     6 | Two attackers, tells, legend tricks, phases      |
| M9  |   6 |     7 | Right-click toggle                               |
| M12 |   6 |     7 | Fights worth coming back for                     |
| A4  |   4 |     6 | Six animals and builds, hollowing by band        |
| A5  |   5 |     6 | Windups, recoveries, grounded packs              |
| A6  |   3 |     5 | Faces, builds and job props                      |
| A7  |   3 |     5 | Rounds, talk gestures, fight reactions           |
| U10 |   4 |     6 | Chat as an icon with badge and quick replies     |
| U11 |   4 |     6 | Hints once, no key list, no keys on touch        |
| P2  |   5 |     6 | One style from the wide shot to the creature     |
| P3  |   5 |     6 | Camera never inside rocks or walls               |
| P4  |   3 |     5 | Respawn on the ground, creatures grounded        |
| P5  |   6 |     7 | Roof and boulder soft-locks, save fixed          |

| Category | Now  | After | `?` |
|----------|-----:|------:|----:|
| G        | 5.83 |  6.17 |   0 |
| W        | 6.08 |  6.58 |   0 |
| M        | 5.42 |  6.17 |   0 |
| A        | 4.25 |  5.13 |   0 |
| U        | 5.50 |  5.90 |   1 |
| P        | 5.33 |  6.17 |   1 |
| Overall  | 5.40 |  6.02 |   2 |

A stays the weakest: the hunter's own model (A1 4) and motion (A2 5)
and the missing mount (A8 4) are untouched this round. U4 and P6 stay
`?` until a real phone is used.

## 4. Not this round

- **A horse (M8 4, A8 4):** a stable horse as the first chapter's payoff
  is the next M and A lift; the fights, the opening and the people come
  first.
- **The hunter's own model (A1 4):** faceless, and gear never shows.
- **Loading screen (U2 4):** a title card with a thin bar; place art,
  lore and tips are a cheap lift.
- **Quiet HUD (U3 5):** HP and XP always on, toasts three deep.
- **Day and night (M11 5):** a big change to the zone's best asset, its
  light.
- **Caches that pay gear (W8 6):** lore pays text only.
- **Climbing (M8):** the climbs between realms the description promises.
- **Hit-stop (G6, A3):** none anywhere; a short beat on heavy hits.
- **Map with roads and entrances (U6 6, U7 6):** a flat grid today.
- **Desktop MMO HUD (U5 5):** no action bar or target frame.
- **Bare halls and decks, dark interiors (G2 5, G3):** Brakkenhold,
  Silverbough, the Market Hall vault and the Heartchamber.
- **Con colours (M2 6):** plates by threat, givers greyed by level.
- **Rides with something to do (W7 6):** today they are watches.
- **The other fourteen creature types (A4):** after the six prove out.

## 5. Where the drafts differed

| Item                          | Opus | Codex | Kept                     |
|-------------------------------|------|-------|--------------------------|
| Fights, tells, boss phases    | B1   | B1+F7 | Joined (B1, F4)          |
| Hunters, chat, living world   | B2   | B3    | Joined (B3)              |
| Creatures rebuilt             | B3   | B4    | Joined (B4)              |
| Horse from the lodge stable   | B4   | -     | Dropped to Not this round|
| Faces and talk camera         | B5   | -     | Kept, joined into B5     |
| Lodge staff on work rounds    | in B2| B5    | Joined into B5           |
| First fifteen minutes         | -    | B2    | Kept (B2)                |
| Boss wins on one life (fix)   | in B1| F8    | Moved into B1            |
| Title and save recovery       | F11  | F10   | Joined (F11)             |
| Touch prompt, landscape view  | F10  | F9    | Joined (F10)             |

- **Fights (both).** Both led with readable fights. Opus asked for
  three phases on all three bosses and a trick for every legend; Codex
  gave only the King phases and put tells and the boss tuning in its
  fix-first list. Kept the King's three phases in Codex's clearer
  words, Opus's legend tricks and tell colours, and a lighter ask for
  Vane and the Engine (one opening each, a fair pool), since the review
  names the King as the brown wall and Cratefall's amount is one phased
  boss and a mechanic per named elite. Codex's "Boss wins on one life"
  is a design change, not a broken mechanic, so it moved into the
  borrow; its tells-and-cap fix split, with the cap and off-screen
  warning kept in fix first (the review's own list names the cap).
- **Living world (both).** Opus wanted eight to twelve passing hunters,
  routines and chat; Codex two hunters who answer Howl, with a smoke
  signal and a visible fail. Joined: six to ten hunters, two of whom
  answer a Howl you can see from afar, so the borrow also lifts W11,
  which the review names (no signal from afar, a quiet fail). Routines
  moved to borrow 5.
- **Creatures (both).** Codex's six families across the bands match
  Cratefall's amount and include the poachers the review calls block
  men; Opus's hollowing by band, amber seams as weak points and rares
  by shape were added.
- **Horse (Opus only), dropped.** It lifts M8 and A8 from 4, but the
  review ranks a mount tenth of ten gaps and the safe, paying opening
  second; with the fights and opening still broken, the opening's
  W1, W9, M6 and U11 gains are worth more.
- **Faces (Opus only), kept.** A6 3 and A7 3 are the two lowest rows in
  the weakest category, and the talk camera fixes W1's "Maren never on
  screen". Joined with Codex's lodge work rounds into one people
  borrow.
- **First fifteen minutes (Codex only), kept.** The review's second gap
  (W1, M6, W9) and its U11 notes (bow hold-and-release, the key list);
  Brasscap R2 is the source at 7 on all four.
- **Fix-first.** The union of both lists, eleven items. Codex's bank
  item brought the underwater lore page and the swim-out bank; its
  marker item the dock rally point and the mill counter; its save item
  the second load, the lost save and the load warning; its touch item
  the landscape overlap. All are in the review. Nothing was dropped as
  unsupported.
- **Projection.** Recomputed for this five: 6.02 (Opus 6.03 with the
  horse and no opening borrow, Codex 5.88 without faces).

```json
{"room": "Pine Hollow", "slug": "pine-hollow", "author": "merged",
 "review_sha": "3602db843b9a5bd51addbb7f8dad2ca7a76cbd60",
 "fix_first": ["Respawn on the lodge roof",
               "Creatures off the ground and piled on one point",
               "Snags at the dock boulders, the pond, the mill and the cabin",
               "More than two attackers, and hits with no warning",
               "Wolves at the lodge, high-band hunters near the hub",
               "Ride exits into an active pack",
               "A waypoint that leads into the water",
               "The camera buried in rocks and walls",
               "Desktop right-click aim is a hold",
               "Keyboard letters on touch, a cluttered landscape view",
               "Continue on a fresh profile, and a fragile save"],
 "borrows": [{"title": "Fights you can read: tells, a trick per legend, bosses in phases",
              "criteria": ["M7", "W5", "M12", "A5"],
              "source": "Cratefall R3"},
             {"title": "A first fifteen minutes that pays",
              "criteria": ["W1", "W9", "M6", "U11"],
              "source": "Brasscap R2"},
             {"title": "Hunters on the trails, a Howl you can see, chat as an icon",
              "criteria": ["M1", "W11", "U10", "M4", "W9"],
              "source": "Cratefall R3, Brasscap R2"},
             {"title": "Creatures that are animals, with the hollowing in their shape",
              "criteria": ["A4", "A5", "G1", "P2"],
              "source": "Cratefall R3"},
             {"title": "The lodge's people: their own look, work rounds, a talk camera",
              "criteria": ["A6", "A7", "W1"],
              "source": "Brasscap R2, outside"}],
 "projected": {"G": 6.17, "W": 6.58, "M": 6.17, "A": 5.13, "U": 5.9,
               "P": 6.17}}
```
