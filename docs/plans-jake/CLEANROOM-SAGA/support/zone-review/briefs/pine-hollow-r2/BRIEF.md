# Round-2 brief: Pine Hollow

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

## 1. Header

| Field      | Value                                                     |
|------------|-----------------------------------------------------------|
| Room       | Pine Hollow (`pine-hollow`), round 2, after the V2 build  |
| Repo       | `~/projects/game-demos/pine-hollow-clean-room`            |
| Review     | `cleanroom-pine-hollow-r2/REVIEW.md` (merged, 2026-12-04) |
| Review SHA | `035c546319348579e0e05c5d80d17a75182313fe`                |
| Author     | merged (from `opus.md` and `codex.md`)                    |
| Date       | 2026-12-05                                                |

| Category                  | Score | `?` |
|---------------------------|------:|----:|
| G  Graphics               |  6.83 |   0 |
| W  Zone, content, world   |  7.00 |   0 |
| M  Good and fun MMO       |  6.92 |   0 |
| A  Animated and detailed  |  5.88 |   0 |
| U  UI and HUD             |  6.40 |   1 |
| P  Polished, no slop      |  5.50 |   1 |
| **Overall**               |  6.42 |   2 |

**Weakest:** P (5.50), then A (5.88), then U (6.40); G and M sit
just under 7. Rows at 5: W10, A6, U3, U5, P1, P2, P3, P4. Rows at 6
this brief aims at: W1, M6, M7, M8, A2, A3, A5, A7, U10, U11, P5,
G6. U4 and P6 stay `?` until a real phone.

The review in one line: a whole MMO zone held back by finish and
fairness, not content. Crowded fights, traversal traps, HUD noise,
and guns, stand-ins and faces that read as blocks.

Best, to keep: the stacked realms (forest, mines, canopy, crown) and
their reveals; the happenings (herald with distance and countdown,
smoke column, answering hunters, real fail branches); the lodge hub
with its board, shop and returns.

## 2. Fix first

No criterion scored 0 to 2. Each item is broken or a stand-in on the
played path; confirm each is still broken, then fix it.

1. **Title and aim lose the mouse.** On desktop, closing Settings on
   the title leaves the pointer locked, so NEW JOURNEY can't be
   clicked until Esc; in play, the first right-click after a panel is
   eaten reacquiring the pointer. *Check:* open and close Settings
   twice, then one click on NEW JOURNEY starts the game; with a gun
   drawn, close a panel, and the first right-click raises the sights
   and the second lowers them.
2. **The wave count is one ahead.** The Reed Turn tracker says "Wave
   2 of 2" while the toast says "Wave 1 of 2"; the Barrow Sawmill
   does the same with 4. *Check:* in both events the tracker, toast
   and banner show the same number at each wave's start, "Wave N of
   N" appears only when the last wave starts, and the count clears
   when the event ends; let the Reed Turn timer run out and the
   replacement wolves still meet you at the crossing.
3. **The south bridge and the river banks trap the hunter.**
   Southbound near the deck's edge the hunter drops into the river
   and sticks against the abutment; at Castor Wood and the Amber
   Shore several headings stall until a sideways jump. *Check:* ten
   crossings each way along each edge at full run, zero falls; from
   the water under the bridge, out within 10 m of swimming on either
   side; Castor Wood and the Amber Shore walked uphill on eight
   headings with plain forward input, no stall over 2 s.
4. **The hunter freezes under attack.** At level 15 with several
   creatures on him he would not move for some seconds. *Check:*
   under any attack, input moves him within 0.3 s, except a named,
   telegraphed knockdown of at most 1 s.
5. **The gate-hall camp can't spawn.** The camp is 20 m across but
   nothing spawns within 26 m of the hunter, so standing in it leaves
   "Clear the crawlers 0/5" with nothing to kill for over four
   minutes. *Check:* from the camp's centre the count reaches 5/5
   within two minutes, crawlers entering from tunnels or ledges out
   of sight; leaving and coming back mid-step keeps the count true
   and the step advances once.
6. **Use prompts pick the wrong target.** The archive bench 1.6 m
   from Caelith takes his prompt, so "Tell Caelith what the moonwell
   showed" opens crafting (a bot loops here); a nearby happening's
   Join took the press meant for Maren's hand-in; in the packed lodge
   the prompt lands on the wrong person. *Check:* a person beats a
   bench and a bench beats an event; among people, the one faced
   wins. The first press near Caelith talks to him, and turning to
   the bench opens crafting; with a Join up, the first press on Maren
   hands in and Join still works on its own prompt; in the lodge
   yard, facing each of the six nearest people from 2 m talks to that
   one; keyboard and touch both.
7. **Willem talks ahead of the story.** He speaks of his mending leg
   before Aldo has sent you. *Check:* visit before, during and after
   the rescue, and reload either side of it: each visit matches the
   step.
8. **Sell ALL sells the tonics.** At Bess's it sold the tonics with
   the junk, and the hunter later died without them. *Check:* the bulk
   button sells pelts and junk only, names what and for how much
   before it sells; tonics, draughts, charms, weapons and quest items
   stay. Portrait and desktop.
9. **Stand-ins on the played path.** The Wounded Carter's wagon is a
   red box with a lantern on a stick, no wheels, horse or carter; the
   Great Forge has a plain red cube; the thane's table is a glowing
   slab; Glimmerdeep's crystals are untextured prisms. *Check:* a
   play-camera frame of each, from two sides, shows a made thing: a
   wagon with wheels, axle, shafts, a load, a hitched horse and a hurt
   carter, escorted to its end; a forge with hearth, bellows, anvil
   and fire; a carved table carrying the thane's things; crystals
   with facets, fractures and inner light.
10. **Two aimed guns are blocks.** Aimed, the lever rifle is a flat
    brass-and-red block and the Thunderbore a flat black one over the
    target; the held gun fills about 40 % of a portrait screen.
    *Check:* aimed, both show a receiver, barrel, lever or drum and a
    rear and front sight lined up, the target clear in the middle; at
    the hip in portrait gun and hands take at most a quarter of the
    height; draw, aim, fire and reload each in portrait, landscape and
    desktop, the hit and the target's reaction visible.
11. **Threats hidden by effects.** The Reed Turn smoke becomes a flat
    sheet at ground level over the approach; the Hollow King's attack
    washes the whole screen green. *Check:* walking into the Reed Turn
    the wolves are visible at 20 m through the smoke's foot, the plume
    still tall from afar; in every King phase the next tell and an
    escape lane stay readable, his blast tinting only its danger area.
12. **Silent dodge and unnamed bag buttons.** The dodge sound waits
    for an event that never fires; some bag controls have no
    accessible name. *Check:* two quick dodges give two cues, each at
    the start; every bag button has a name a screen reader reads.

## 3. Five borrows

Ranked by how much each lifts the categories under 7 (P, A, U, then
M) and the W and M rows.

### Borrow 1: Two at a time, and a warning from behind

**Lifts:** M7 6 → 7, A5 6 → 7; protects W5 7 and M12 7.

**Build:** Creatures take turns. At most two may be winding up or
striking at the hunter at once (one in the Stillwater Woods band,
levels 1 to 3), counted across nearby packs, so luring two packs
together changes nothing; a boss's adds share the King's two slots.
The rest circle at 8 to 12 m, growl, feint and wait; when two
hounds would wind up together, the second waits at least 0.6 s. Each
pack gives up the chase at its own ground, so a retreat works.

When a creature outside the view starts its windup, a red arc glows
at the screen edge on its side at least 0.5 s before the blow lands,
also with the sights raised. The wolf lunge, the hound rush, the
stalker strike and the King's root sweep each get a body tell of
their own and a recovery the hunter can shoot into; animals backing
off on a slope plant their feet.

Legends keep to their haunts: led more than 40 m away, a legend turns
back, and it never joins while another legend's bar is up.

*Check:* a logging bot fights ten encounters per band, the Hush packs
and the King's last phase: never more than two creatures in windup
or strike (one in levels 1 to 3). Every hit from outside the view had
an edge arc at least 0.5 s before. Lead the Amber Hart toward Old
Greybark's haunt and start that fight: the two bars are never up
together. A fresh level-1 hunter standing still in the first camp
loses no more than a third of his health in 20 s.

**Source:** Cratefall R3 (M7 7, the only room at 7): *"the game lets
one band-1 camp robot and at most two outdoor robots attack at once
(bosses aside) … a red edge arc warns of off-screen hits"*
(`cleanroom-cratefall-r3/REVIEW.md`, M7; CATALOGUE M7). The amount is
in `showcase-zone-clean-room/docs/media/clips/README.md`, "Bladestorm
in a crowd", and the tell in `docs/media/combat/README.md`, "A
telegraph: red means leave". The legend rule is the review's own W5
note: two legends fought at once by accident, which W5 rules out.

### Borrow 2: Edges that hold, banks you can climb, a camera that pulls in

**Lifts:** W10 6 → 7 (after fix-first's 5 → 6), M8 6 → 7,
A2 6 → 7, P4 6 (after fix-first's 5 → 6), P3 5 → 6.

**Build:** Every road, trail and route-line walk in the forest
never snags.

- **Edges:** wherever a path or deck runs beside water or a drop over
  1.5 m, a rail, split-log fence, stone kerb or rock lip the hunter
  reads and can't slip past; every bridge railed both sides, full
  length. Where a bank is a wall, rock steps or a trodden ramp climb
  out at least every 30 m.
- **Banks:** any slope a trail or the route line crosses is taken at a
  run; one too steep turns the hunter along it as a slide, never a
  run on the spot.
- **Vault and climb:** logs, rocks and lips from knee height to 1.6 m
  are taken without stopping, a one-hand vault low and a two-hand
  climb high, each its own motion, under a second.
- **Feet match the ground:** stride pace follows real speed; below a
  walk he stands, never running in place.
- **The route line walks:** on the ground and the minimap it follows
  bridges, stairs and ramps, never across a bank, under a bridge or
  into the river; at each fork the next landmark is in view before
  the turn (lodge eaves from the South Track, a lantern at each
  bridge end, a lit threshold into the gate hall, the Whisper Lift's
  landing).
- **Close ground dressed:** where the camera sees river edges and
  steep banks close, packed duff, roots and stone, not stretched
  texture.
- **The camera pulls in:** near trunks, walls, porch posts and
  boughs it draws in before the lens meets a solid, and no near frond
  fills more than a fifth of the frame.

*Check:* a walking bot with no teleport follows the route line for
every main-quest step and every board contract from level 1 to the
crown: zero stalls over 3 s, zero falls into water, the line never
off walkable ground, and the Ashcloak palisade, the Glimmerdeep
ledge, the Silverbough heart tree and the sap ride down all clean. A
frame strip of the hunter pushing a too-steep bank shows a slide, not
a stride; logs of 0.5, 1.0 and 1.5 m crossed in under a second each,
with two different motions. A full camera turn at each of five forks
in portrait never shows the inside of a solid.

**Source:** Outside bar; no room reaches 7 on W10 or P4. CATALOGUE
W10: *"a railed or blocked lethal edge wherever a path runs beside
it, no snag on a waymarked route"*; P4 (after Breath of the Wild):
*"nothing you walk on snags, and the camera pulls in rather than
clipping through"*. The vault and climb are Cratefall R3's (A2 7):
*"the mantle onto the climb deck, the ladder ascent, the
swaying-bridge run … are each distinct motions"*
(`cleanroom-cratefall-r3/REVIEW.md`, A2), seen in
`showcase-zone-clean-room/docs/media/zone/README.md`, "The west: the
climb yard". Closest on edges, Brasscap R2: *"the Longrope deck was
crossed end to end without a fall"*.

### Borrow 3: One HUD, quiet on the phone, a full bar on desktop

**Lifts:** U3 5 → 7, U5 5 → 7, U10 6 → 7, U11 6 → 7; M1 holds 7.

**Build:** One set of slots, two densities.

Phone, portrait and landscape:

- **The Hunters' Horn is an icon with an unread badge** in a fixed
  corner; calls go into its log and it never opens by itself. Tapping
  it opens the log, the quick replies and a Mark button per call. A
  hunter within 25 m speaks his call as a line over his head.
- **One chip under the minimap** holds the tracked step; a happening
  takes it over for its wave and time left, then gives it back.
- **One toast slot:** one line, 2.5 s, queued, never stacked; repeats
  merge ("3 contracts done: claim at the board").
- **No cards in a fight:** a quest, level or contract card waits
  until nothing has struck for 5 s.
- **At rest it thins:** HP shows only in a fight; the place name
  fades after arrival; nothing overlaps the waypoint, and no panel
  covers the landscape stick.
- **Seven thumbs:** drawn, at most seven action buttons in either
  orientation, one big fire button; rarer acts go in a hold-wheel; no
  button moves when the weapon changes.
- **Touch words on touch:** no key letters on a touch layout; each
  first-use hint shows once, ever, in the current input's terms.

Desktop, the full MMO furniture round the same slots:

- **The Horn as a chat window** bottom left: tabs (All, Hunters,
  Lodge, Loot), four lines, faded when idle, replies on number keys.
- **An action bar** along the bottom with a key on every slot: every
  carried gun, the tonic and the whistle; HP above it in a fight, an
  XP bar along it always.
- **A target frame** top centre: name, level, health and state
  (winding up, staggered, weak point).
- **A buff row** by HP: the charm, rested, a draught's timer.
- **A small menu** bottom right with keys: bag, journal, map, hunter,
  settings.

On every layout the middle (30 to 70 % of the width, 22 to 75 % of
the height) holds only prompts, combat numbers, the crosshair and the
waypoint.

*Check:* a 15-minute portrait session from a new game: zero panels
open by themselves, never two toasts at once, no card while a
creature is fighting, the badge counting with the Horn closed and
Mark still working. A drawn fight frame in portrait and in landscape
has at most seven buttons and two text blocks in the play area, and
no key letter. A second session repeats no first-use hint. A desktop
fight frame shows chat, the keyed bar with every carried gun, HP, XP,
a target frame, a buff row and the menu, middle box clear.

**Source:** U3 has no room at 7, so the phone half is the outside
bar, CATALOGUE U3: *"one chip under the minimap that an activity
takes over, one toast slot for 2.5 s, HP only in combat, chat as an
icon with a badge, and right-thumb buttons that never move"*. The
badge and quick replies are Mossgate R2's (U10 7, *"a badge opens a
readable sheet of six quick replies on number keys"*) and Brasscap
R2's; hints once are Cratefall R3's (U11 7, *"each tip … appeared
once, near the action that needed it"*). The desktop half is
Cratefall R3's (U5 8): *"hotbar with keybinds … HP, energy and XP
bars, a chat window with tabs … a micro-menu bottom right"*; the
amount is in `showcase-zone-clean-room/docs/media/hud/fighting-d.jpg`
and chat on a phone in `features/zone-chat-p.jpg`.

### Borrow 4: Faces you know without the nameplate

**Lifts:** A6 5 → 7, A7 6 → 7, P2 5 → 6 (with the fix-first
stand-ins); protects M3 8 and M1 7.

**Build:** The people of the three realms read as people, each their
own.

- **Named people get their own look.** Every person who gives work
  or sells gets a head of their own (face shape, eyes, brows, nose,
  mouth, hair or beard), hands with fingers and one thing that names
  the role from 15 m. The lodge three first: Maren in a rain-dark
  warden's cloak with a braided cord and longbow, Aldo in a short
  split coat with a roll of trail notes, Bess with rolled sleeves, an
  apron and a bandolier of pouches; then the dwarf smith's leather
  and hammer, the elf archivist's scroll case, the lift tender's rope.
- **The crowd varies.** Townsfolk of each people (human, dwarf, elf)
  draw from at least four bodies, four outfits and six heads, so no
  two side by side match.
- **The talk camera comes in.** Talking frames the speaker waist-up,
  head in the upper third, filling 45 to 60 % of a portrait screen's
  height, with name and role over the line ("Maren Holt, Warden").
- **They move while they talk.** At least three gestures per speaker
  cycle with the lines; they blink, and their head follows the hunter
  within 6 m.
- **They work and react.** Each role has a working idle at its post
  (Maren watching the trail, Aldo pinning the board, Bess carrying
  stock to her counter, two yard workers splitting wood or tending
  the stable). A fight within 20 m of the lodge, a camp or a hall
  stops them: they face it and step back or duck within a second,
  then go back to work, and the hand-in and shop still open.

*Check:* a contact sheet of every named person at talk distance,
plates hidden: no two share head, outfit and role prop, and a player
names at least ten of twelve; the lodge three named at 10 m from the
yard. A portrait talk frame has the speaker at 45 to 60 % of its
height. A minute of watching the lodge shows at least four different
idles; a staged fight in the yard gets a reaction from everyone within
20 m inside a second.

**Source:** Brasscap R2 (A6 7): *"Larkin's face, eyes and brows,
star, vest buttons and buckle; Fitch's apron and Kessler's hat and
porch posture name their roles before the plate does, and each named
NPC has a role tag and a look of their own"*
(`cleanroom-brasscap-r2/REVIEW.md`, A6); the framing is
`brasscap-clean-room/docs/media/hud/talk-p.jpg`, against this room's
`docs/media/hud/talking-p.jpg`. A7 has no room at 7, so the motion is
the outside bar, CATALOGUE A7: *"NPCs on routines … an idle and a
talk loop each, and a few ambient townsfolk who aren't quest
givers"*.

### Borrow 5: A first hunt that pays by five minutes

**Lifts:** W1 6 → 7, M6 6 → 7; protects W9 7 and M12 7.

**Build:** Keep Maren's briefing and the wolves coming apart into
amber light; make the hunt short, readable and paid at once.

- **Ground:** from the porch, a short marked trail to one dry glade
  within about 80 m, in sight of the lodge, clear of reeds and the
  shore banks.
- **Amber in the tracks:** one readable line of glowing prints leads
  in; a hit wolf leaks amber, and if it flees it stops at bay within
  the glade, inside 40 m. A hunted wolf never heals or resets while
  the hunter is within 30 m.
- **Four wolves, two at a time**, with room to dodge and for the
  waiting pair to circle.
- **Paid at once:** after the fourth, the root sample shows in view
  and the trail points home; the hand-in gives level 2 and the
  revolver on the spot, a practice stump by the lodge to try it on,
  and Bess next to the hand-in with a tonic the pelts can buy.
- **Something on the way:** one hinted cache or herb patch on the
  walk out, and the first happening's herald inside four minutes.

*Check:* three fresh starts (portrait, plain aiming, no shortcuts):
Maren's quest by 1:30, the first wolf down by 2:30, four of four by
4:30, level 2 and the revolver by 5:00. A logging bot shows no hunted
wolf healing, resetting or fleeing past 40 m.

**Source:** Cratefall R3 (W1 7, M6 7): *"Odell ten metres off with a
yellow '!' … First Day is clear and pays at once (level 2, scrip,
kits); Codex accepted it, broke the five mites, turned it in, bought
a bow and reached the range inside five minutes"*
(`cleanroom-cratefall-r3/REVIEW.md`, W1); its clip "The opening shot"
(`showcase-zone-clean-room/docs/media/clips/README.md`). Brasscap R2
(W1 7): *"Both played openings landed a first fight, a collectible, a
hand-in and level 2 in the first minutes"*.

## 4. Projected scores

After the fix-first list and the five borrows; no row moves more
than two.

| Cat | Now  | After | Rows changed                            |
|-----|-----:|------:|-----------------------------------------|
| G   | 6.83 |  7.00 | G6 6→7                                  |
| W   | 7.00 |  7.25 | W1 6→7, W10 5→7                         |
| M   | 6.92 |  7.17 | M6 6→7, M7 6→7, M8 6→7                  |
| A   | 5.88 |  6.63 | A2, A3, A5 6→7; A6 5→7; A7 6→7          |
| U   | 6.40 |  7.00 | U3 5→7, U5 5→7, U10 6→7, U11 6→7        |
| P   | 5.50 |  6.50 | P1 5→7, P2/P3/P4 5→6, P5 6→7            |
| All | 6.42 |  6.92 |                                         |

Why each row moves:

- **G6 6→7:** fix-first 11 (smoke foot, local green) and 9
  (crystals); small muzzle flashes remain.
- **W1 6→7:** borrow 5, with fix-first 1 (title) and 6 (Maren).
- **W10 5→7:** fix-first 3, 5 and 6 to 6; borrow 2 to 7.
- **M6 6→7:** borrow 5, the first reward at five minutes, not ten.
- **M7 6→7, A5 6→7:** borrow 1 (slots, edge arcs, own tells, planted
  feet); fix-first 4 removes the freeze. Fliers stay stiff.
- **M8 6→7, A2 6→7:** borrow 2 (no stalls, vault and climb, stride
  matches speed) and fix-first 3.
- **A3 6→7:** fix-first 10; the motion already earns it.
- **A6 5→7, A7 6→7:** borrow 4.
- **U3, U10, U11:** borrow 3's phone half. **U5:** its desktop half.
- **P1 5→7:** fix-first 9 and 10 clear every stand-in named.
- **P2 5→6:** fix-first 9, 10 and borrow 4 narrow the gap between
  people and props; plank wings and neon antlers remain.
- **P3 5→6:** borrow 2's dressed banks and pulled-in camera; dark
  galleries and the smeared log remain.
- **P4 5→6:** fix-first 3 and 4, borrow 2.
- **P5 6→7:** fix-first 1, 5 and 6 remove the new-player traps.
- **Held:** G4 stays 6 (borrow 2's camera helps, but far framing is
  untouched); U9 and M4 stay 7 though their bugs are fixed.

**Least sure:** W10, U3 and A7 have no room at 7 yet; if each lands
at 6 the overall is about 6.87. Upside: G4 and P4 to 7 if the camera
work lands.

## 5. Not this round

- **The Hollow King, Duskmantle, the Amber Hart and Whitemuzzle**
  (A4, W5, W12): stump body and neon antlers, plank wings, a blob, a
  bigger wolf. The next round's first borrow.
- **Set pieces with stakes** (W6): an ambushed Carter escort; waves
  that ask to hold, escort or interrupt.
- **Day and night** (M11): the sun is fixed at morning.
- **Level cons** (M2): warn a low hunter off a level-14 bounty; grey
  and yellow "!" by level.
- **A late silver sink** (M5): 2,144 silver by the canopy.
- **Hub draw calls** (P6 `?`): the lodge over the phone ceiling;
  needs a phone.
- **The horse and the birds** (A8); **gear that shows** (A1);
  **hit-stop** (A3); **dark galleries** (P3).

## Where the drafts differed

- **Borrows:** both drafts chose the same five themes. Kept Opus's
  order, which puts the HUD and faces (U, A) ahead of the first hunt.
- **Borrow 1:** Codex added distinct tells, a recovery window and
  planted feet (A5); kept, joined with Opus's numbers (0.6 s stagger,
  8 to 12 m circling) and legend leash. Codex's pack leash ("give up
  the chase at its own ground") kept too.
- **Borrow 2:** Opus built edges, banks, vault and climb (W10, M8,
  A2, P4); Codex built five dressed approaches with landmarks and a
  camera that pulls in (G4, P3). Joined: Opus's frame with Codex's
  landmarks, close dressing and camera. G4 not projected up: the
  review's G4 faults are framing as much as clipping.
- **Borrow 3:** Opus had a desktop half (chat window, keyed bar,
  target frame, buff row, menu); Codex left it to next round. Kept:
  U5 is at 5 and Cratefall R3's U5 8 gives the exact shape. Codex's
  chip under the minimap that a happening takes over was kept.
- **Borrow 4:** Opus covered every named person and the crowd; Codex
  the lodge three in detail and two yard workers. Joined: every named
  person, the lodge three first with Codex's outfits and work idles;
  Opus's crowd amount cut from six/six/eight to four/four/six.
- **Borrow 5:** Opus ended at 5:30 and level 2; Codex at 5:00 and the
  revolver, with a practice stump. Kept 5:00, both rewards, the stump.
- **Fix first:** Codex's "attacks and legend pulls" moved into borrow
  1, not repeated. Codex's touch key hints moved into borrow 3.
  Codex's right-click after a panel (M9 note), wave timeout, smoke and
  green wash (G6, top gap 5), silent dodge (M10) and unnamed bag
  buttons (U8) were kept: each is in the review. Opus's freeze under
  attack (P4, M8) kept as its own item; Codex had folded it into the
  bridge. Opus's guns kept as their own item, with Codex's per-mode
  check. None dropped: every item is in the review.
- **Projected:** recomputed for the merged five: 6.92 (Opus 6.85,
  Codex 6.95).

```json
{"room": "Pine Hollow", "slug": "pine-hollow", "author": "merged",
 "review_sha": "035c546319348579e0e05c5d80d17a75182313fe",
 "fix_first": ["Title and aim lose the mouse", "Wave count one ahead",
               "Bridge and bank traps", "Hunter freezes under attack",
               "Gate-hall camp can't spawn",
               "Use prompts pick the wrong target",
               "Willem ahead of the story", "Sell ALL sells tonics",
               "Stand-ins: wagon, forge, table, crystals",
               "Two aimed guns are blocks",
               "Threats hidden by smoke and green wash",
               "Silent dodge and unnamed bag buttons"],
 "borrows": [
  {"title": "Two at a time, and a warning from behind",
   "criteria": ["M7", "A5", "W5"], "source": "Cratefall R3"},
  {"title": "Edges that hold, banks you can climb, a camera that pulls in",
   "criteria": ["W10", "M8", "A2", "P4", "P3"],
   "source": "outside (W10, P4); Cratefall R3 (A2)"},
  {"title": "One HUD, quiet on the phone, a full bar on desktop",
   "criteria": ["U3", "U5", "U10", "U11"],
   "source": "outside (U3); Cratefall R3 (U5, U11); Mossgate R2 (U10)"},
  {"title": "Faces you know without the nameplate",
   "criteria": ["A6", "A7", "P2"],
   "source": "Brasscap R2 (A6); outside (A7)"},
  {"title": "A first hunt that pays by five minutes",
   "criteria": ["W1", "M6"], "source": "Cratefall R3, Brasscap R2"}],
 "projected": {"G": 7.0, "W": 7.25, "M": 7.17, "A": 6.63, "U": 7.0,
               "P": 6.5}}
```
