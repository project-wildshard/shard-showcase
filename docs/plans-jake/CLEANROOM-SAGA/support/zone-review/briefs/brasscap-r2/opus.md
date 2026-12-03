# Brasscap Mesa, round 2 brief (opus draft)

> Written by: Claude (opus writer, blind to the other draft)

- **Room:** Brasscap Mesa (`brasscap`), repo
  `~/projects/game-demos/brasscap-clean-room`
- **Round:** R2, after the paused remaster; a fresh review
- **Review SHA:** `55cc2189f87db6da5b45f922bcb9060b8368cd9a`
- **Author:** opus
- **Date:** 2026-12-03

| Category                    | Score | Rows under 7             |
|-----------------------------|------:|--------------------------|
| G Graphics                  |  7.00 | G4 6, G6 6               |
| W Zone, content, world      |  7.42 | W10 6                    |
| M Good and fun MMO          |  6.83 | M1 6, M5 6, M7 6, M11 6  |
| A Animated, detailed        |  6.62 | A2 6, A7 6, A8 6         |
| U UI and HUD                |  6.70 | U2 6, U3 5, U5 6         |
| P Polished, no slop         |  6.33 | P2 6, P3 6, P4 5         |
| **Overall**                 |  6.82 | U4 and P6 are `?`        |

**Weakest categories:** P (6.33), A (6.62), U (6.70) and M (6.83).
G and W are at 7 or more, but each has rows under 7 that the borrows
below reach on the way (G4, W10).

The room is already the second-best zone. What holds it down is how it
feels moment to moment: the camera inside the scenery, the drifter and
the horse stopping dead on fences and porches, fights with more
attackers than tells, a crowded phone fight HUD, and the Deacon as a
wall mid-campaign. The fix-first list and borrows 1 to 3 go at those;
4 and 5 go at the two thin rows a player meets in the first minute (a
lonely road, a plain loading still).

## 1. Fix first

No criterion scored 0 to 2. These are the broken or misleading
mechanics, each with where a player meets it and the check that shows
it is fixed.

1. **The talk close-up misses its speaker.** Talking to Fitch at an
   ordinary range framed an empty street and a post, with no Fitch in
   it (Wen in her cage fails the same way). Where: the second job's
   giver, minutes into a fresh save. Check: talk to every named NPC
   from where a player naturally stops (2 to 6 m, any side, including
   through a shop counter); in every close-up the speaker's head is in
   the middle third of the frame. A sweep of all of them logs zero
   misses.
2. **The phone shop eats taps.** In portrait the sell quantity stepper
   does not answer taps, a tap made while the item sheet slides in is
   swallowed, the sheet needs its own dismiss and hides the list, and
   after a purchase the shop button can read "Not enough money" while
   the wallet can pay. Where: the gunsmith and the mercantile, the
   first time a player sells pelts. Check: in portrait, by taps only,
   sell 3 of 5 pelts with the stepper, buy a tonic straight after, and
   buy a second; every tap lands, the button always matches the wallet,
   and the list stays visible beside or above the item card.
3. **The interaction prompt draws under the reload button.** With guns
   out next to anything usable, the prompt pill sits beneath reload in
   both phone layouts. Where: the shooting gallery, the bottle fence,
   any door with a gun drawn. Check: in portrait and landscape, with a
   gun drawn beside a prompt, no prompt box overlaps any button box.
4. **The Deacon is a wall.** The first boss, at levels 6 to 8, stands
   in his bell tower above the nave; a player who shoots and rolls from
   the floor barely marks him in 100 s, and one who stands still is
   dead in about 15 s. Where: the mission dungeon, the main quest's
   middle. Check: give the fight a way up (a stair or ladder to a
   gallery level with him, or a phase where the bell's fall brings him
   down to the nave) so a level-7 drifter in quest-reward gear can hit
   him from where he can be hit back; a shoot-and-roll player with no
   damage help wins in 2 to 4 minutes in at least 3 of 5 tries, and
   loses at least 1 of 5 standing still.
5. **Dust wyrms erupt inside buildings.** In Perdition, wyrms surface
   from under the shacks and killed a geared level-8 drifter in 12 s
   with nothing to read first. Where: the ghost town, on the main route
   through the canyon. Check: no wyrm surfaces within 3 m of a wall or
   under a roof; every eruption is preceded by at least 1.2 s of
   ground swell, dust and sound; a geared level-8 drifter standing
   still near two wyrms lives at least 20 s.
6. **The story stalls twice.** Rosa's hand-in and Wen's first offer
   did not come up until the save was reloaded. Where: the later main
   quest chapters. Check: the full story run from chapter 1 to the
   final hand-in completes with no reload, and by hand both steps come
   up the first time the drifter walks up to the giver.
7. **The level-4 gate points nowhere.** After chapter two the tracker
   names a level gate while the daily that pays the last of that level
   sits behind the board's "Nothing new on the board" line. Where: the
   board in Brasscap at level 3, about 10 minutes in. Check: with a
   payable daily, the board's first line names it and its pay, and the
   level gate's tracker line names the board with a waypoint on it.
8. **The opening hunts point poorly.** The first hunt's marker sits
   between two separate packs, and a quest counter (0/6) and a board
   contract (1/8) count the same coyotes as two lines. Where: the first
   five minutes. Check: the marker sits on the nearer pack until it is
   clear, then moves to the next; a kill that counts for two jobs shows
   as one tracker line with both counts on it.
9. **Touch players read keyboard words.** Hints follow the last input
   device, so a phone can read "H drinks a tonic" or "click to
   continue". Where: the first fight and the first conversation on a
   phone. Check: on a touch build, every hint and dialogue line names
   the on-screen button or says "tap", over a full first session.
10. **An open drop at the mission door.** The ground outside the
    Deacon's door has an unrailed edge about 5 m away; a blind roll
    falls about 34 m. Check: roll blind from the forecourt in eight
    directions; no fall of more than 4 m.
11. **Small breaks.** A conversation stays open while the camera spins
    if the stick is pushed during it (lock the camera or close the
    talk); Perdition floods the console with one crowd warning; the
    New Game button shows the browser's blue focus ring. Check: the
    console stays quiet over a 15-minute session through Perdition,
    and the title shows no focus ring on touch.
12. **Developer side, not player facing.** The dev server on an
    unbaked tree stalls the loader on a parse error; a debug teleport
    point inside rock falls forever. Check: the dev server bakes the
    world when stale (or says so on screen), and a debug teleport
    snaps to the ground or refuses.

## 2. Five borrows

### Borrow 1: A lens that stays out of the scenery, a body that slides

Lifts P4 5 → 7, G4 6 → 7, W10 6 → 7, and helps M7 and P3.

**Build:** The camera and the drifter's body should never fight the
town and the canyon.

- *The lens.* Give the over-the-shoulder camera a spring arm: when a
  wall, porch roof, tent side, shack or rock comes between lens and
  drifter, the arm shortens toward him at once and eases back out
  over about 0.3 s once clear. Thin things (posts, cactus, rails,
  bushes, townsfolk, wagon wheels) fade to a ghost instead of pushing
  the lens. Under a porch roof the lens drops and shortens rather than
  tucking under the boards. The lens is never inside a tent, a porch
  or a shack wall.
- *Fight framing.* With a foe targeted, the arm swings to the shoulder
  that shows both the drifter and the foe, from the side, both inside
  the middle 70 % of the frame. The auto-turn toward a melee target is
  gentle (no faster than about 120 degrees a second) and never runs
  while the player is turning the view, so the heading is not lost.
- *The body.* Walls, fences, porch edges, tent sides and the ranch
  bank slide the drifter along them instead of stopping him dead,
  for any approach more than about 30 degrees off head-on; a step or
  kerb under knee height steps up without a jump. The mare does the
  same along a fence line and keeps at least half her speed. The
  drifter never stands inside a person at talk range: he stops a
  half-step short.
- *Edges.* Wherever a road, path or forecourt runs within 3 m of a
  drop of more than 4 m, put a rail, fence, low wall or lip that a
  blind roll cannot clear, in the town's own timber and stone.

How to check:

- Record a scripted 10-minute walk and fight route (Main Street's
  porches, the tent camp by the stage road, Perdition's shacks, the
  Pruitt yard, the Longrope approach) on desktop and phone: zero
  frames with the lens inside a solid, and fewer than 1 frame in 100
  with anything but a faded prop between lens and drifter (today it
  is about 1 in 25).
- Of 24 fight frames on desktop, the target is on screen and not
  behind the drifter in at least 21 (today 14).
- Run straight at 20 fences, walls and porch edges at 30 and 45
  degrees, on foot and at a gallop: the drifter keeps moving in all
  40 runs, and the mare keeps at least half her speed.
- Roll blind in eight directions from every railed edge: no fall over
  4 m.

**Source:** the outside bar (no zone does camera and body collision
well; best is 6). The catalogue's P4 bar: *"a camera spring arm that
never ends up inside rock ... nothing you walk on snags, and the
camera pulls in rather than clipping through"* (Breath of the Wild);
its G4 bar: *"the play camera never sits inside a wall, porch or
tent; a fight keeps the foe and the hero in frame"*; its W10 bar: *"a
railed or blocked lethal edge wherever a path runs beside it, no snag
on a waymarked route"*. The room's own review shows the gap:
`opus/cap/p-22-tostage.png` (tent wall fills the screen),
`opus/cap/p-77.png`, `opus/cap/d-04-wyrm-grid.jpg`, and the room's
critic count of foes behind the hero in 10 of 24 desktop fight frames
(its `NEXT.md`, play round 3).

### Borrow 2: Fights you can read: two guns on you, a tell before every blow

Lifts M7 6 → 7, W5 7 → 8 (with the Deacon fix), and helps M12.

**Build:** Keep the fights hard but fair, so every death can be
blamed on a choice.

- *Two at a time.* At most two foes are in an attack at the drifter
  at once anywhere outdoors, counting gunmen, riders, cutthroats,
  wyrms and anything a happening brings, together; in the levels 1
  to 3 country, at most one. The rest hold back in character:
  reloading behind a wagon, circling on horseback, calling out
  ("Your turn's coming, stranger"). Bosses and dungeons may break the
  rule only in a named phase.
- *Happenings own their fight.* While a happening runs (the stranded
  stage, the wanted man), a camp within 40 m holds its fire until the
  drifter shoots at it, and the happening's featured foe takes the
  first of the two slots, with his light pillar staying over him into
  the fight.
- *A tell before every heavy blow.* Any blow that can take more than a
  quarter of the drifter's health shows a tell at least 1.2 s before
  it lands (1.5 to 2 s for elites and bosses): a gunman's raised
  barrel with a glint, a rider's lasso circling overhead, a wyrm's
  ground swell and dust ring, a bruiser's wind-up with the tin arm
  back. A tell from off screen shows as an edge warning on the side it
  comes from. The tell is the brightest thing about the foe; hit
  glyphs and plates are dimmer than the creature they mark.
- *Each elite asks one question.* Every named elite gets one move the
  player must answer, shown the first time it is used: for example
  Lariat Lou ropes the drifter off his feet unless the rope is shot or
  the roll comes on the circling tell; Iron Voss's hammered-tin front
  rings off bullets until dynamite or a flank shot knocks a plate
  loose. More health alone is not an elite.

How to check:

- A bot run through one camp in every band and both early happenings
  logs the number of foes in an active attack every frame: never more
  than two, and never more than one in the levels 1 to 3 country.
- A damage log for the same run: every hit above 25 % of max health
  had its tell on screen (or its edge warning) at least 1.2 s before.
- Against each elite, a bot that uses the answer wins in under half
  the time of one that ignores it, or the one that ignores it loses.
- The wanted man is the first foe to engage in 5 of 5 tries with his
  camp neighbour nearby.

**Source:** Cratefall R3 (M7 7, W5 8, the best in any zone). It lets
one band-1 camp robot and at most two outdoor robots attack at once,
draws orange and red ground rings before attacks and a red edge arc
for off-screen hits, and its elites each ask for one answer (sweep the
brood, overload the pylon, strike the planted fist); every killing
blow at its boss was on screen with a 1.4 to 2.2 s tell.
`ZR/cleanroom-cratefall-r3/REVIEW.md` (M7 and W5 notes); its
`docs/media/combat/elites/README.md` holds 13 mechanic sheets, one per
elite's answer.

### Borrow 3: A quiet phone fight HUD, a full desktop HUD

Lifts U3 5 → 7, U5 6 → 7, and helps M9 and the phone HUD.

**Build:** One HUD system over three layouts, where the middle of the
screen belongs to the game.

- *Phone, guns out: seven buttons.* With a gun drawn, at most seven
  thumb buttons, one large fire button (about 18 % of a landscape
  phone's height) and every other at least 44 pt, icons only. Pick the
  seven by how often a fight needs them (fire, aim, reload, roll, jump
  and two more); the rest (weapon swap, melee, lariat, dynamite,
  tonic if it is not one of the seven, whistle, emote) go into one
  wheel opened from the weapon chip. Nothing locked is drawn.
- *The middle is clear.* Between 30 and 70 % of the width and 22 and
  75 % of the height, draw only prompts, combat text, the crosshair
  and the waypoint. The happening card moves up into the one chip
  under the minimap, which shows its name and its clock; the tracker
  hides while that chip is taken. Toasts use one slot, one line at a
  time, gone after 2.5 s; loot and pelt lines go only to the ledger.
- *Health only in a fight,* not whenever a gun is out. The arrival
  banner never sits on the tracker.
- *The guns stay clear.* In first person, no thumb button covers the
  revolvers' grip, barrel or sight; move the guns or the buttons
  until they never meet.
- *Desktop: a full frontier HUD.* A hotbar with key caps; health,
  grit (or energy) and experience bars; a row of effect icons with
  timers (tonic, bleeding, dust-blind, well-fed); a small Talk window
  bottom left with tabs (All, Town, Posse, Ledger) that collapses to
  its icon; the tracker on the right; the minimap with the place name;
  a micro-menu with its keys. Menus open as large windows (at least
  60 % of the screen) with body type at least 15 px, no empty panes.

How to check:

- Count buttons in a gun fight in portrait and landscape at level 20:
  seven or fewer.
- In 20 fight frames per phone layout, nothing but prompts, combat
  text, the crosshair and the waypoint inside the middle rectangle.
- Raise a level-up, a toast, a loot line and a happening at once: one
  line shows, the happening sits in the chip, and the toast is gone
  in 2.5 s.
- At 1440x900: the bars, the effect row, the Talk tabs and the hotbar
  keys are all on screen, and every panel's body type measures at
  least 15 px.

**Source:** two parts. The phone half is the outside bar (no zone's
fight HUD is quiet; best is 6): the HUD rulings in
`ZR/WHAT-GOOD-LOOKS-LIKE.md` and the rubric's U3 to U5 anchors (one
chip under the minimap, one toast slot for 2.5 s, HP only in combat,
an action budget of seven, the middle kept for the game). Cratefall
R3 shows the amount: "The cluster at its peak: seven buttons" and a
quick wheel for rare actions, and "The notice lane shows one thing at
a time" (its `docs/media/hud/README.md`). The desktop half is
Cratefall R3 (U5 8): *"hotbar with keybinds, HP, energy and XP bars, a
chat window with tabs, the tracker on the right, a minimap with clock
and a micro-menu"* (`ZR/cleanroom-cratefall-r3/REVIEW.md`, U5).

### Borrow 4: Other drifters on the mesa, townsfolk with their own day

Lifts M1 6 → 7, A7 6 → 7.

**Build:** The mesa should feel like other people are working it too.

- *Named drifters.* Eight to twelve other drifters, each with a name,
  a title under it ("Twice Hanged", "Owes the Bank") and a level in a
  band: bounty hunters, prospectors, a travelling tooth-puller, a
  railroad detective who may not be one. They ride the roads between
  places, fight in the camps of their own band (their own fights;
  they never take the drifter's kills, loot or quest credit), rest
  at the saloon and the hitching posts, and one or two arrive by name
  at a happening within a minute of it starting.
- *They talk.* In the Talk panel they call out what is going on ("Red
  Wyrm up by the Needles!", "Stage is stuck on the east road, anyone
  near?"), mark the drifter's level-ups and big kills, complain about
  the dust, and answer the quick replies (Howdy, News?, Tip hat) and
  emotes when they are near. Every line is tied to something that
  happened in this session or this place.
- *Townsfolk with a day.* Each named giver walks a loop of at least
  three stops over about ten minutes (Fitch opens his shutters and
  tests a rifle out back; the barkeep sweeps the porch; the sheriff
  walks the street and sits on the jail porch), and their marker
  follows them; when the drifter has a hand-in, the giver waits at
  their post. No two townsfolk say the same line on one visit, and
  each giver's summons is their own.
- *Talk and reaction.* In close-up each named NPC has at least four
  gestures (point, hat tip, lean on the counter, arms crossed) picked
  by the mood of the line. During a raid on town, townsfolk duck into
  doorways and come out after; they cheer the drifter past when it is
  won.

How to check:

- In a fresh 15-minute session: at least six sightings of named
  drifters, at least one at a happening, and at least ten Talk lines
  about something that happened in that session.
- Over the same session, no line repeated by two townsfolk.
- Each named giver is seen at two or more places in ten minutes, and
  their marker is on them every time the map is opened.
- A talk sweep shows four or more distinct gestures per named NPC.

**Source:** Cratefall R3 (M1 7, the only zone at 7): *"Simulated
adventurers chat about what is happening, turn up at the supply drop by
name ... and answer quick replies; Kestrel reacted to a level-up"*
(`ZR/cleanroom-cratefall-r3/REVIEW.md`, M1). Its
`docs/media/features/README.md` shows the shape: a named level-4
adventurer with a title on the field road, who *"fight[s], travel[s]
and chat[s] in the open world as ambient life; they never join the
player's party or touch their fights or loot"*, and zone chat with
tabs, quick replies and emotes that adventurers answer. For the
townsfolk, the A7 outside bar (no zone does NPC animation well; best
6): *"NPCs on routines (open the shop, walk to the well ...), an idle
and a talk loop each, and a few ambient townsfolk"*.

### Borrow 5: A loading screen worth the wait

Lifts U2 6 → 8, and helps U1.

**Build:** Replace the still of Main Street with a loading screen a
player would watch.

- *A toy.* A small thing to play while it loads, in the room's own
  fiction: tin cans tossed up off a fence rail to tap before they
  land, with a count and a best kept between loads. It answers a tap
  at once and needs no instructions beyond one line.
- *Lore and tips.* A rotating front page of the town paper (a
  headline and two lines: the Tin Hand, the Silver Queen sightings,
  the railroad's boasts) and a rotating practical tip (the roll's
  safe window, calling the horse, the board's dailies), each changing
  about every six seconds.
- *A different view.* Behind it, one of at least four landmarks the
  title does not show (the Longrope over the drop, the train on the
  trestle, the Hollow's lanterns, the Mother Lode's silver), so the
  title's drift down Main Street becomes the reveal, not a repeat.
- *Progress in words.* Keep the stage words ("Laying track",
  "Lighting the lamps"), one per part as it loads, with no file sizes
  or counts on screen.

How to check:

- Across five loads, at least four different backdrops and five
  different tips.
- The can toy responds to a tap within a frame and keeps a best.
- No number, size or file name is on the loading screen.
- On a cached fast load, the screen holds at least 3 s, or until the
  player taps, so one tip can be read.

**Source:** Cratefall R3 (U2 8, the best in any zone): *"a
crate-stacking mini-game, zone lore, rotating practical tips, a
landmark from the opening behind it, and per-part progress"*
(`ZR/cleanroom-cratefall-r3/REVIEW.md`, U2), seen in its
`docs/media/features/README.md`, "Install and loading". Its weakness
(a developer's parts list with sizes, a toy too small and gone in 4 s)
is why this build keeps the progress in words and holds the screen.

## 3. Projected scores

After the fix-first list and the five borrows. Rows not listed stay
as they are.

| Id  | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   6 |     7 | Lens out of walls, fights framed (B1)       |
| W5  |   7 |     8 | Deacon reachable (fix 4), elite answers (B2)|
| W10 |   6 |     7 | Slide-along, railed edges (B1, fix 10)      |
| M1  |   6 |     7 | Named drifters and their talk (B4)          |
| M7  |   6 |     7 | Two-attacker cap, tells, wyrm fix (B2, B1)  |
| M12 |   7 |     8 | Its three named wear points fixed           |
| A7  |   6 |     7 | Routines, own lines, gestures, talk camera  |
| U2  |   6 |     8 | Toy, lore, tips, landmarks (B5)             |
| U3  |   5 |     7 | Seven buttons, clear middle, one slot (B3)  |
| U5  |   6 |     7 | Bars, effects, Talk tabs, big panels (B3)   |
| P4  |   5 |     7 | Spring arm, slide-along, no wyrms in walls  |
| P5  |   7 |     8 | Story stalls, camera spin, console flood    |

| Category                    |  Now | After |
|-----------------------------|-----:|------:|
| G Graphics                  | 7.00 |  7.17 |
| W Zone, content, world      | 7.42 |  7.58 |
| M Good and fun MMO          | 6.83 |  7.08 |
| A Animated, detailed        | 6.62 |  6.75 |
| U UI and HUD                | 6.70 |  7.20 |
| P Polished, no slop         | 6.33 |  6.83 |
| **Overall**                 | 6.82 |  7.10 |

Held back on purpose: P3 stays 6 (the lens no longer shows the backs
of things, but the empty plain and box mesas remain); P2 stays 6 (the
rock stencil and the first-person gun models are untouched); U9 stays
7 although fix 8 cleans the opening's tracker; A stays the weakest
category because no borrow touches the drifter's feet or the horse.

## 4. Not this round

- The far country: empty plain, one cactus, box mesas and ruled haze
  (G1, G2, P3); the room's paused remaster already lists them.
- Effects with weight: small hit sparks, the river's drawn strokes,
  the storm's one muddy value (G6).
- First-person guns: splayed off the aim mark, slab arms, a cut
  instead of a smooth swap (A1, M9, P2).
- The drifter's feet: slip on turns and landings, no contact shadow
  on the phone (A2, G3).
- The horse's light feet and abrupt turns, and the Queen as pale
  boxes up close (A8, A4).
- The Queen's dead tunnel stretches: give the roof player a job while
  she is out of reach (W5, W12).
- A late-game sink: shops stop at level 17 and loot is sell fodder
  (M5); a tiered shop to level 20 with mount tack is the next borrow.
- More weather and return clocks inside the one long sunset (M11).
- Hinted finds: clues to caches before their prompt (W8).
- Danger flagged from the road, a grey "!" for jobs too high (W2, M2).
- The rider sheet's flat paper doll and generic item icons (U8).
- A new save with no horse until later (M8).
- An unassisted run from level 1 to the Queen (P7), and the real
  iPhone for touch feel and frame rate (U4, P6).

```json
{"room": "Brasscap Mesa", "slug": "brasscap", "author": "opus",
 "review_sha": "55cc2189f87db6da5b45f922bcb9060b8368cd9a",
 "fix_first": ["Talk close-up misses its speaker",
               "Phone shop eats taps",
               "Prompt under the reload button",
               "The Deacon is a wall",
               "Dust wyrms erupt inside buildings",
               "Story stalls at Rosa and Wen",
               "Level-4 gate points nowhere",
               "Opening hunts point poorly",
               "Touch players read keyboard words",
               "Open drop at the mission door",
               "Small breaks: talk spin, console flood, focus ring",
               "Dev side: unbaked loader, debug teleport fall"],
 "borrows": [
  {"title": "A lens that stays out of the scenery, a body that slides",
   "criteria": ["P4", "G4", "W10"], "source": "outside"},
  {"title": "Fights you can read: two guns on you, a tell before every blow",
   "criteria": ["M7", "W5"], "source": "Cratefall R3"},
  {"title": "A quiet phone fight HUD, a full desktop HUD",
   "criteria": ["U3", "U5"], "source": "outside; Cratefall R3"},
  {"title": "Other drifters on the mesa, townsfolk with their own day",
   "criteria": ["M1", "A7"], "source": "Cratefall R3; outside"},
  {"title": "A loading screen worth the wait",
   "criteria": ["U2"], "source": "Cratefall R3"}],
 "projected": {"G": 7.17, "W": 7.58, "M": 7.08, "A": 6.75, "U": 7.2,
               "P": 6.83}}
```
