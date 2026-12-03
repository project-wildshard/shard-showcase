# Round-2 brief: Brasscap

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Brasscap Mesa (`brasscap`), repo
  `~/projects/game-demos/brasscap-clean-room`
- **Round:** 2, after the remaster; a fresh review
- **Review SHA:** `55cc2189f87db6da5b45f922bcb9060b8368cd9a`
  (`ZR/cleanroom-brasscap-r2/REVIEW.md`)
- **Author:** merged
- **Date:** 2026-12-03

| Category                    | Score | Rows under 7               |
|-----------------------------|------:|----------------------------|
| G Graphics                  |  7.00 | G4 6, G6 6                 |
| W Zone, content, world      |  7.42 | W10 6                      |
| M Good and fun MMO          |  6.83 | M1 6, M5 6, M7 6, M11 6    |
| A Animated, detailed        |  6.62 | A2 6, A7 6, A8 6           |
| U UI and HUD                |  6.70 | U2 6, U3 5, U5 6           |
| P Polished, no slop         |  6.33 | P2 6, P3 6, P4 5           |
| **Overall**                 |  6.82 | U4 and P6 are `?`          |

**Weakest:** P (6.33) and A (6.62), then U (6.70) and M (6.83). G and
W already clear 7, but G4 and W10 are under it and the first borrow
reaches them on the way.

The room is the second-best zone. What holds it down is moment to
moment feel: the lens inside the scenery, the drifter and the mare
stopping dead on fences and porches, fights with more attackers than
tells, a crowded phone fight HUD, the Deacon as a wall mid-campaign,
and stiff feet and hooves. The five borrows are picked so that every
category reaches 7.

## 1. Fix first

No criterion scored 0 to 2. These are the broken or misleading
mechanics the review names. Words only; each says where a player meets
it and the check that shows it is fixed.

1. **The talk shot misses its speaker.** Talking to Fitch at ordinary
   range framed an empty street; Wen's cage blocks her close-up; the
   drifter stands inside Hester at talk range; pushing the stick during
   a line spins the camera with the talk still open. Where: the second
   job's giver, minutes in. Check: open every named NPC's talk from 2
   to 6 m on any side (through a shop counter too): the speaker's head
   is in the middle third of every close-up, or a wider shot shows them
   if the close-up is blocked; the drifter stops a half-step short;
   moving the stick mid-line neither spins the view nor leaves the talk
   open without control.
2. **The phone shop eats taps.** In portrait the sell stepper ignores
   taps, a tap during the item sheet's slide is swallowed, and after a
   buy the button can read "Not enough money" while the wallet can pay.
   Where: the gunsmith and mercantile, the first pelt sale. Check: by
   taps only, open an item and tap during the slide, sell 3 of 5 pelts,
   buy a tonic, then a second; every tap lands, the quantity, wallet
   and bag match after each, and the list stays visible beside or above
   the item card.
3. **The prompt under reload, the guns off the aim mark.** With a gun
   drawn beside anything usable, the interact pill draws under the
   reload button in both phone layouts; the first-person revolvers
   splay off the aim mark. Where: the shooting gallery, the bottle
   fence. Check: in portrait and landscape, interact and reload each
   take their own tap in the same scene, no prompt box overlaps a
   button box, and an aimed gallery shot lands under the reticle.
4. **The Deacon is a wall.** The first boss stands in his bell tower
   above the nave; a shoot-and-roll player barely marks him in 100 s.
   Where: the mission dungeon, mid main quest. Check: give a way to
   reach him (a stair to his level, or a phase that brings him down)
   with a tell and a repeatable opening seen from marked floor cover;
   a level-7 drifter in quest-reward gear, by gun or by blade, wins in
   2 to 4 minutes in at least 3 of 5 tries, and one who stands still
   still loses.
5. **Happening fights and wyrms with no read.** Three or four foes hit
   at once at the Stranded Stage, the Wanted Man got lost in a
   neighbouring camp, and dust wyrms erupt from under Perdition's
   shacks and killed a geared level-8 drifter in 12 s. Check: reproduce
   all three; the stage never has more than two attackers (shots in
   flight count), the wanted man stays the marked target through the
   camp pull, no wyrm surfaces within 3 m of a wall or under a roof,
   every eruption shows at least 1.2 s of swell, dust and sound, and a
   geared level-8 drifter standing near two wyrms lives at least 20 s.
   The crowd warning that floods the console in Perdition is gone.
6. **The story stalls twice.** Rosa's hand-in and Wen's first offer
   each stopped the campaign until the save was reloaded. Check: run
   from chapter 1 to the final hand-in with no reload; by hand, both
   steps come up the first time the drifter walks up, and an
   interrupted conversation keeps the reward and the next step.
7. **The opening points poorly.** The first hunt's marker sits between
   two packs; a quest and a board contract count the same coyotes as
   two lines; after chapter two the level-4 gate does not point at the
   payable daily behind "Nothing new on the board". Check: from a fresh
   save the marker sits on the nearer pack, then moves on; a kill that
   counts twice shows as one tracker line with both counts; at level 3
   the board's first line names the payable daily and its pay, and the
   gate's tracker line points to the board.
8. **Touch players read keyboard words.** Hints follow the last input
   device, so a phone reads "H drinks a tonic" or "click to continue",
   and the travel prompt assumes a horse before one is owned. Check: on
   touch, switch input and back; every hint and dialogue line names the
   on-screen button or says "tap", and travel before owning a horse
   says how the trip is made.
9. **Snags and an open drop.** Porch edges catch boots, a gallop stops
   dead at the fence by the Longrope, the bottle post needs a jump over
   the yard fence, the Lazy K bank stops the drifter with no way back,
   and a blind roll north of the Deacon's door falls about 34 m. Check:
   reach the bottle post through an open gate, turn back from the ranch
   bank, ride the Longrope approach without a stop, and roll blind in
   eight directions from the mission forecourt with no fall over 4 m.
10. **The Queen's roof, confirm.** The Queen bot fell off the train
    twice (the game's part is unclear), and from the tail car in first
    person her next strike is lost in rails and glare. Check: walk,
    swing and roll on each roof through both portals and the trestle
    without losing contact; from the tail car the next strike reads;
    the hitching-post return lets the player retry.
11. **Small breaks.** The chest by the western coyotes gave nothing on
    the first try during a fight; the portrait map clips objective text
    at its edge; New Game shows the browser's blue focus ring. Check:
    the chest awards once or says why not; a tracked objective's full
    label reads at the map's edge; no focus ring on touch.
12. **Developer side, not player facing.** The dev server on an
    unbaked tree stalls the loader with a parse error; a debug start
    point inside the Pump House rock falls forever. Check: the dev
    server bakes when stale or stops with a message, a debug start
    snaps to ground or refuses, and a normal New Game still reaches
    Main Street.

## 2. Five borrows

### Borrow 1: A lens that stays out of the scenery, a body that slides

Lifts P4 5 → 7, G4 6 → 7, W10 6 → 7; helps M7, M8 and M12.

**Build:** The camera and the drifter's body never fight the town and
the canyon, and the roads read at a gallop.

- *The lens.* A spring arm: when a wall, porch roof, tent side, shack
  or rock comes between lens and drifter, the arm shortens at once and
  eases back over about 0.3 s once clear. Thin things (posts, cactus,
  rails, bushes, townsfolk, wagon wheels) fade to a ghost instead of
  pushing the lens. The lens is never inside a tent, porch or wall.
- *Fight framing.* With a foe targeted, the arm takes the shoulder that
  shows both drifter and foe, both inside the middle 70 % of the frame.
  The auto-turn toward a melee target is no faster than about 120
  degrees a second and never runs while the player is turning the view.
- *The body.* Walls, fences, porch edges, tent sides and banks slide the
  drifter along them for any approach more than about 30 degrees off
  head-on; a step under knee height steps up without a jump. The mare
  slides along a fence line keeping at least half her speed.
- *Roads that read.* On the town road to Pruitt's gate, the Longrope
  approach to the Lazy K lane and the Coach Bridge approach to Boot
  Hill, every fork shows its next landmark ahead (a windpump, bridge
  pennants, the bell tower). Where a road crosses into a higher band
  (the rim, the Coach Bridge), a marker sits before aggro range with a
  turnout wide enough to turn a horse. Any road within 3 m of a drop of
  more than 4 m gets a rail, fence or lip in the town's timber and
  stone.

How to check:

- A scripted 10-minute walk and fight route (Main Street's porches, the
  stage-road tents, Perdition's shacks, the Pruitt yard, the Longrope)
  on desktop and phone: zero frames with the lens inside a solid, fewer
  than 1 in 100 with anything but a faded prop between lens and drifter
  (today about 1 in 25).
- Of 24 desktop fight frames, the target is on screen and not behind
  the drifter in at least 21 (today 14).
- Run at 20 fences, walls and porch edges at 30 and 45 degrees, on foot
  and at a gallop: the drifter moves on in all 40 runs.
- Each of the three routes out and back from a fresh save with no
  waypoint: the next landmark is in view at every fork, and a level-1
  drifter reads each danger marker and turns back without drawing the
  higher pack.

**Source:** the outside bar; no zone does camera and body collision
well (best 6). The catalogue's P4 bar (Breath of the Wild: *"a camera
spring arm that never ends up inside rock ... nothing you walk on
snags"*), its G4 bar (*"the play camera never sits inside a wall, porch
or tent; a fight keeps the foe and the hero in frame"*) and its W10
bar (Wind Waker's landmark in view, *"a railed or blocked lethal edge
wherever a path runs beside it"*). The gap in the room's review:
`opus/cap/p-22-tostage.png`, `opus/cap/d-04-wyrm-grid.jpg`,
`codex/fence-post.png`, `codex/lazy-k-anvil.png`.

### Borrow 2: Fights you can read: two guns on you, a tell before every blow

Lifts M7 6 → 7, W5 7 → 8 (with fix 4); helps W6 and W11.

**Build:** Keep fights hard but fair, so every death is blamed on a
choice.

- *Two at a time.* Outdoors, at most two foes are in an attack at once,
  counting gunmen, riders, cutthroats, wyrms, anything a happening
  brings, and shots or eruptions already under way; in the first coyote
  hunts and the levels 1 to 3 country, one. The rest hold back in
  character: reloading behind a wagon, circling on horseback, calling
  out. Bosses and dungeons break the rule only in a named phase.
- *Happenings own their fight.* While a happening runs, a camp within
  40 m holds its fire until shot at, and the happening's featured foe
  takes the first slot, his light pillar staying over him into the
  fight.
- *A tell before every heavy blow.* Any blow that can take more than a
  quarter of the drifter's health shows a tell at least 1.2 s before it
  lands (1.5 to 2 s for elites and bosses): a raised barrel with a
  glint, a lasso circling overhead, a wyrm's swell and dust ring, a
  bruiser's wind-up. An off-screen tell shows as an edge warning on its
  side. The tell is the brightest thing about the foe.
- *Each elite asks one question.* Every named elite gets one move the
  player must answer, with a counter window of about 2 s after it:
  Lariat Lou's rope wind-up is sidestepped or shot, then he is open
  while he reels it in; a Perdition rare's moving dust seam is stepped
  clear of, then its exposed flank takes a knife or a gun. More health
  alone is not an elite.

How to check:

- A bot through one camp per band, the first hunt, the Stranded Stage
  and the Wanted Man with a camp pulled logs foes in an active attack
  every frame: never more than two, never more than one in the first
  hunt or levels 1 to 3.
- The same run's damage log: every hit above 25 % of max health had its
  tell or edge warning on screen at least 1.2 s before.
- Against each named elite, with sound off, by gun and by blade: read
  the tell, avoid the blow, land the counter; a bot that uses the answer
  wins in under half the time of one that ignores it.
- The wanted man is the first foe to engage in 5 of 5 tries.

**Source:** Cratefall R3 (M7 7, W5 8, the best in any zone): one
band-1 camp robot and at most two outdoor robots attack at once
(measured), orange and red ground rings and a red edge arc for
off-screen hits, and each elite asks for one answer with a short
opening (the ram's 2.2 s counter).
`ZR/cleanroom-cratefall-r3/REVIEW.md` (M7, W5); its
`docs/media/combat/elites/README.md` (one mechanic sheet per elite).

### Borrow 3: Townsfolk and drifters on the station bell

Lifts M1 6 → 7, A7 6 → 7, M11 6 → 7.

**Build:** The mesa runs without the player, inside its one long
sunset.

- *The station bell.* The depot bell changes the shift about every six
  minutes, and a station notice shows when it next rings. Each named
  giver and two or more townsfolk work a loop of at least three posts
  across the two shifts (Fitch opens his shutters and tests a rifle out
  back; a rail hand checks the trestle, then walks to the depot; a
  wrangler brushes a horse at the livery, then works the hitching rail),
  each with a work gesture; their map marker follows them, and a giver
  with a hand-in waiting stays at their post. A dust front sends
  workers to shelter and back out when it clears.
- *Talk and gesture.* In close-up each named NPC has at least four
  gestures picked by the line's mood (point, hat tip, lean on the
  counter, arms crossed). No two townsfolk say the same line on one
  visit; every giver has their own summons; a greeting mentions what
  they were just doing.
- *Named drifters.* Eight to twelve other drifters with a name, a title
  under it ("Twice Hanged", "Owes the Bank") and a level in a band ride
  the roads, fight in camps of their own band (never taking the
  player's kills, loot or credit) and rest at the saloon; one or two
  arrive by name at a happening within a minute of it starting. In
  Talk they call out what is live ("Stage is stuck on the east road"),
  mark the player's level-ups and answer the quick replies and emotes.
- *Reasons to come back.* The station notice also shows when the board
  contracts refresh, the player's best on the rim course to beat, and,
  after the final hand-in, the lead to the post-credits boss.

How to check:

- Let one bell pass without taking a quest: each named giver is seen at
  two or more posts, and their marker is on them every time the map
  opens.
- A fresh 15-minute session: at least six sightings of named drifters,
  one at a happening, ten or more Talk lines about something that
  happened in that session, and no line said by two townsfolk.
- A talk sweep shows four or more distinct gestures per named NPC.
- Across a daily reset on one save: the fresh contract claims once, and
  the endgame lead runs its first step on a completion save.

**Source:** Cratefall R3 (M1 7, M11 8): *"Simulated adventurers chat
about what is happening, turn up at the supply drop by name ... and
answer quick replies"*, and a world clock with a shift change about
eleven minutes in and several return loops
(`ZR/cleanroom-cratefall-r3/REVIEW.md`, M1 and M11; its
`docs/media/features/adventurers-p.jpg` and
`docs/media/clips/night-shift.mp4`).
For the townsfolk, the A7 outside bar: *"NPCs on routines (open the
shop, walk to the well ...), an idle and a talk loop each"*.

### Borrow 4: A quiet phone fight HUD, a full desktop HUD

Lifts U3 5 → 7, U5 6 → 7; helps M9, W11 and the phone HUD.

**Build:** One HUD over three layouts, where the middle of the screen
belongs to the game.

- *Phone, guns out: seven buttons.* At most seven thumb buttons in a
  fight, each in a fixed safe-area slot that never moves within an
  orientation: one large fire button (about 18 % of a landscape phone's
  height), every other at least 44 pt, icons only, and one context slot
  that offers the useful action for the stance. Weapon swap, melee,
  lariat, dynamite, whistle and emote go into one wheel opened from the
  weapon chip. Nothing locked is drawn, and no button covers the
  first-person guns' grip, barrel or sight.
- *The middle is clear.* Between 30 and 70 % of the width and 22 and
  75 % of the height, draw only prompts, combat text, the crosshair and
  the waypoint. A happening takes over the one chip under the minimap
  (name, clock, distance) and the tracked job returns when it clears.
  One toast at a time, gone after 2.5 s; loot lines go to the ledger;
  chat stays behind its badge.
- *Health only in a fight,* fading after it even with the gun still
  drawn. The arrival banner never sits on the tracker.
- *Desktop: a full frontier HUD.* A hotbar with key caps; health, grit
  and experience bars; a row of effect icons with timers; a Talk window
  bottom left with tabs that collapses to its icon; the tracker on the
  right; the minimap with the place name; a micro-menu. Menus open at
  60 % of the screen or more, body type at least 15 px, no empty panes.

How to check:

- In portrait, landscape and a short phone layout, at level 20 in a gun
  fight: seven buttons or fewer, each in the same place through walk,
  talk, mount, draw, reload and a timed happening.
- In 20 fight frames per phone layout: nothing but prompts, combat text,
  the crosshair and the waypoint inside the middle rectangle.
- Raise a level-up, a toast, a loot line and a happening at once: one
  line shows, the happening sits in the chip, the toast is gone in
  2.5 s, and the prompt still takes a tap.
- At 1440x900: bars, effect row, Talk tabs and hotbar keys on screen,
  every panel's body type at least 15 px.

**Source:** the phone half is the outside bar (no zone's fight HUD is
quiet; best 6): Jake's HUD rulings in `ZR/WHAT-GOOD-LOOKS-LIKE.md` and
the catalogue's U3 bar (one chip under the minimap, one toast slot for
2.5 s, HP only in combat, right-thumb buttons that never move; Genshin
and Where Winds Meet for how little shows at rest). The desktop half is
Cratefall R3 (U5 8): *"hotbar with keybinds, HP, energy and XP bars, a
chat window with tabs, the tracker on the right, a minimap with clock
and a micro-menu"* (`ZR/cleanroom-cratefall-r3/REVIEW.md`, U5).

### Borrow 5: Weight on boots and hooves

Lifts A2 6 → 7, A8 6 → 7.

**Build:** The drifter and the mare carry their weight into the ground.

- *Boots.* Planted steps for a start, a stop and a turn sharper than 90
  degrees, with no visible foot slide (under about 5 cm while a foot is
  planted); a landing from a fence jump or a drop takes the weight for
  about 0.2 s before the run resumes; a ledge mantle has its own pull
  and step-up; the duster follows the body. Feet settle on slopes and
  never hang for a beat after an interrupted swing.
- *Hooves.* At the livery the mare shifts weight while standing. On a
  jump she gathers, pushes off, lands and picks up her gait from the
  landing. A tight turn reads as a series of hoof steps, not a spin on
  the spot; slow-to-fast blends take about 0.3 s, not one frame. Saddle,
  reins and rider stay seated through all of it.

How to check:

- One continuous third-person pass on the Lazy K bank: stop, reverse,
  jump the Pruitt fence, climb a ledge; at normal speed the feet meet
  the ground and each landing visibly takes weight.
- One lap with the mare, walk through gallop, over a fence and into a
  tight return turn: no slide, no pop between gaits, rider seated.
- Repeat both from a low side angle in the phone view, where slip and
  float are easiest to see.

**Source:** Cratefall R3 (A2 7, A8 7): *"Starts and stops show
acceleration, turns read cleanly in third person ... the mantle onto
the climb deck ... each distinct"* and a riding lap that *"showed
acceleration, cornering and jump recovery"*
(`ZR/cleanroom-cratefall-r3/REVIEW.md`, A2 and A8); its
`docs/media/clips/riding.mp4`.

## 3. Projected scores

After the fix-first list and the five borrows. Rows not listed stay.

| Id  | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   6 |     7 | Lens out of walls, fights framed (B1)       |
| W5  |   7 |     8 | Deacon reachable (fix 4), elite answers (B2)|
| W10 |   6 |     7 | Slide-along, landmarks, rails (B1, fix 9)   |
| M1  |   6 |     7 | Named drifters, their talk (B3)             |
| M7  |   6 |     7 | Two-attacker cap, tells, wyrm fix (B2, B1)  |
| M11 |   6 |     7 | Station bell, return notice (B3)            |
| M12 |   7 |     8 | Its wear points: lens, snags, tells, Deacon |
| A2  |   6 |     7 | Planted feet, landings, mantle (B5)         |
| A7  |   6 |     7 | Routines, own lines, gestures, talk shot    |
| A8  |   6 |     7 | Mare's weight, jumps, turns (B5)            |
| U3  |   5 |     7 | Seven buttons, clear middle, one slot (B4)  |
| U5  |   6 |     7 | Bars, effects, Talk tabs, big panels (B4)   |
| P2  |   6 |     7 | Talk shot, prompt, guns, Hester, counters   |
| P4  |   5 |     7 | Spring arm, slide-along, no wyrms in walls  |
| P5  |   7 |     8 | Story stalls, talk spin, console flood      |

| Category                    |  Now | After |
|-----------------------------|-----:|------:|
| G Graphics                  | 7.00 |  7.17 |
| W Zone, content, world      | 7.42 |  7.58 |
| M Good and fun MMO          | 6.83 |  7.17 |
| A Animated, detailed        | 6.62 |  7.00 |
| U UI and HUD                | 6.70 |  7.00 |
| P Polished, no slop         | 6.33 |  7.00 |
| **Overall**                 | 6.82 |  7.15 |

Held back: P3 stays 6 (the empty plain and box mesas remain); U2 stays
6 (the loading still is untouched); A8 reaches 7 on the mare alone,
with the Queen still pale boxes up close, so it is the softest gain. U4
and P6 stay `?` until a real phone is used. A, U and P land on 7.00
exactly, so any borrow left partial leaves its category under 7.

## 4. Not this round

- The far country: empty plain, one cactus, box mesas, ruled haze (G1,
  G2, P3).
- Effects with weight: small hit sparks, drawn river strokes, the
  storm's one muddy value (G6).
- A loading screen worth the wait: a toy, lore, tips and landmarks the
  title does not show (U2).
- The first-person gun swap as a smooth move, and slab arms (A1, M9).
- The Queen as pale boxes up close, and her dead tunnel stretches
  (A8, W5, W12).
- A late-game sink: shops stop at level 17, loot is sell fodder (M5).
- More weather beyond the one storm (M11).
- Hinted finds: clues to caches before their prompt (W8).
- The rider sheet's flat paper doll and generic item icons (U8).
- A new save with no horse until later (M8).
- An unassisted run from level 1 to the Queen (P7), and a real phone
  for touch feel and frame rate (U4, P6).

## Where the drafts differed

- **Borrow 5.** Opus chose a loading screen (U2 6 → 8); Codex chose
  weight on boots and hooves (A2, A8). Kept Codex's: A is the
  second-weakest category and only this borrow brings it to 7, while U
  reaches 7 through the HUD borrow's desktop half. The loading screen
  goes to "Not this round". Numbers were added to its Build (foot
  slide, landing time, blend time) so a bot can check it.
- **Lens and roads.** Opus made the lens, slide-along and rails a
  borrow and listed only the mission drop as a fix; Codex made the lens
  a fix and the roads (landmarks at forks, danger markers with
  turnouts) the borrow. Joined: the lens, body and roads are one
  borrow, and the named snag spots and the drop are fix 9.
- **Alive.** Opus's named drifters and townsfolk routines and Codex's
  shift bell with a return notice are joined in borrow 3; the bell
  keeps the room's one long sunset and adds M11, which Opus's version
  did not reach.
- **HUD.** Both had the phone half; Codex put the desktop MMO panels in
  "Not this round". Kept Opus's desktop half, since U only reaches 7
  with U5, and added Codex's fixed thumb slots and context slot.
- **Combat.** Both had the attack cap and tells; joined Opus's numbers
  (1.2 s, 25 %, 40 m) with Codex's counter window of about 2 s and
  shots in flight counting toward the cap.
- **Fixes only Codex had:** the Queen's roof (kept as a confirm item;
  the review calls the game's part unclear), splayed guns (kept, P2
  and M9 name it), travel copy assuming a horse, the chest by the
  western coyotes and the clipped map label (kept, the review names
  each). Dropped, as the review does not support them: the Mother
  Lode's blocked back door, Rosa's hand-in with full bags, and a
  repeat-death check (the review says deaths woke cleanly with state
  kept).
- **Fixes only Opus had:** the New Game focus ring and the sheet that
  hides the shop list (kept, folded into fixes 11 and 2).
- **Projections.** Recomputed: P2 rises to 7 because the fix list now
  clears five of its eight named faults, and M12 to 8 because all four
  of its named wear points are addressed.

```json
{"room": "Brasscap", "slug": "brasscap", "author": "merged",
 "review_sha": "55cc2189f87db6da5b45f922bcb9060b8368cd9a",
 "fix_first": ["Talk shot misses its speaker",
               "Phone shop eats taps",
               "Prompt under reload, guns off the aim mark",
               "The Deacon is a wall",
               "Happening fights and wyrms with no read",
               "Story stalls at Rosa and Wen",
               "Opening hunts and the level-4 gate point poorly",
               "Touch players read keyboard words",
               "Snags and the mission-door drop",
               "Queen roof falls and tail-car read, confirm",
               "Small breaks: chest, map label, focus ring",
               "Dev side: unbaked loader, debug start in rock"],
 "borrows": [
  {"title": "A lens that stays out of the scenery, a body that slides",
   "criteria": ["P4", "G4", "W10"], "source": "outside"},
  {"title": "Fights you can read: two guns on you, a tell before every blow",
   "criteria": ["M7", "W5"], "source": "Cratefall R3"},
  {"title": "Townsfolk and drifters on the station bell",
   "criteria": ["M1", "A7", "M11"], "source": "Cratefall R3; outside"},
  {"title": "A quiet phone fight HUD, a full desktop HUD",
   "criteria": ["U3", "U5"], "source": "outside; Cratefall R3"},
  {"title": "Weight on boots and hooves",
   "criteria": ["A2", "A8"], "source": "Cratefall R3"}],
 "projected": {"G": 7.17, "W": 7.58, "M": 7.17, "A": 7.0, "U": 7.0,
               "P": 7.0}}
```
