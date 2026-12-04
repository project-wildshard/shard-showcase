# Pine Hollow, round 2 brief (opus draft)

> Written by: Claude (Opus 5.5, brief writer, author tag `opus`)

| Field      | Value                                                      |
|------------|------------------------------------------------------------|
| Room       | Pine Hollow (`pine-hollow`), round 2, after the V2 build   |
| Repo       | `~/projects/game-demos/pine-hollow-clean-room`             |
| Review     | `cleanroom-pine-hollow-r2/REVIEW.md` (merged, 2026-12-04)  |
| Review SHA | `035c546` (`035c546319348579e0e05c5d80d17a75182313fe`)     |
| Author     | opus                                                       |
| Date       | 2026-12-04                                                 |

| Category                  | Score | `?` |
|---------------------------|------:|----:|
| G  Graphics               |  6.83 |   0 |
| W  Zone, content, world   |  7.00 |   0 |
| M  Good and fun MMO       |  6.92 |   0 |
| A  Animated and detailed  |  5.88 |   0 |
| U  UI and HUD             |  6.40 |   1 |
| P  Polished, no slop      |  5.50 |   1 |
| **Overall**               |  6.42 |   2 |

**Weakest categories:** P (5.50), then A (5.88), then U (6.40). G
(6.83) and M (6.92) are also under 7; W sits at 7.00 with one row at
5 (W10). The rows under 7 that this brief aims at: W10 5, U3 5, U5 5,
P1 5, P2 5, P4 5, A6 5; and W1, M6, M7, M8, A2, A3, A7, U10, U11, P5
at 6. U4 and P6 stay `?` until a real phone.

The review's verdict in one line: a whole MMO zone held back by finish
and fairness, not content. Crowded fights, traversal traps, HUD noise
and block-like guns, bosses and faces.

## 1. Fix first

No criterion scored 0 to 2. Everything below is broken or a stand-in
on the played path; fix all of it before any borrow.

1. **The wave count is one ahead.** At the Reed Turn defense the
   tracker says "Wave 2 of 2" while the toast says "Wave 1 of 2"; the
   Barrow Sawmill does the same ("Wave 2 of 4" against "Wave 1 of
   4"). *Check:* in every wave event, at the start of each wave, the
   tracker, the toast and the event banner show the same number, and
   "Wave N of N" appears only when the last wave starts.
2. **The south bridge and the river banks trap the hunter.** Running
   south near the bridge's edge, the hunter drops off the deck into
   the river and sticks against the abutment, where forward and jump
   barely move him. At Castor Wood and on the Amber Shore, several
   headings stall until a sideways jump frees him. *Check:* ten
   southbound and ten northbound crossings of the bridge at full run
   along each edge, zero falls; from the water under the bridge, the
   hunter climbs out within 10 m of swimming; Castor Wood and the
   Amber Shore walked uphill on eight headings, no stall over 2 s.
3. **The gate-hall camp can't spawn.** Its camp is 20 m across, but
   nothing spawns within 26 m of the hunter, so a hunter standing in
   the camp for "Clear the crawlers 0/5" waits over four minutes with
   nothing to kill. *Check:* standing at the camp's centre from the
   moment the step starts, the count reaches 5/5 within two minutes;
   crawlers enter from tunnels or ledges inside the camp, out of
   sight, not out of reach.
4. **Use prompts pick the wrong target.** The archive bench 1.6 m
   from Caelith takes his talk prompt, so "Tell Caelith what the
   moonwell showed" opens the crafting table (a bot loops here); a
   nearby happening's Join took the first press meant for Maren's
   hand-in on her porch; in the packed lodge the prompt lands on the
   wrong person. *Check:* a person beats a bench, and a bench beats an
   event; among people, the one the hunter faces wins. From any spot
   within reach of Caelith and the bench, the first press talks to
   Caelith; with a Join up, the first press on Maren hands in; in the
   lodge yard, facing each of the six nearest NPCs from 2 m talks to
   that one.
5. **The title traps the mouse.** On desktop, closing Settings on the
   title leaves the pointer locked, so NEW JOURNEY can't be clicked
   until Esc. *Check:* open Settings, close it, click NEW JOURNEY:
   the game starts on that first click.
6. **Willem talks ahead of the story.** At his camp he speaks of his
   mending leg before Aldo has asked you to find him. *Check:* before
   the rescue step, Willem is hurt and waiting and says so; his
   mending line only plays after the rescue.
7. **Sell ALL sells the tonics.** At Bess's, Sell ALL sold the
   tonics with the junk, and a hunter died later without them.
   *Check:* Sell ALL sells pelts and junk only; tonics, draughts,
   charms, weapons and quest items stay; the button names what it
   will sell and for how much before it does.
8. **The hunter freezes under attack.** At level 15, with several
   creatures on him, the hunter would not move for some seconds.
   *Check:* under any attack, stick or key input moves the hunter
   within 0.3 s, except a named knockdown that is telegraphed and
   lasts at most 1 s.
9. **Stand-ins on the played path.** The Wounded Carter's wagon is a
   plain red box with a lantern on a stick, with no wheels, horse or
   carter. The Great Forge has a plain red cube in it. The thane's
   table is a flat glowing slab. Glimmerdeep's crystals are untextured
   prisms. Aimed, the lever rifle is a flat brass-and-red block and
   the Thunderbore a flat black one, covering the target; the
   held-weapon picture fills about 40 % of a portrait screen.
   *Check:* a play-camera frame of each shows a made thing: a wagon
   with wheels, shafts, a load, a horse and a hurt carter; a forge
   with hearth, bellows, anvil and fire; a carved table with the
   thane's things on it; crystals with facets, inner light and
   flaws. Aimed, both guns show a receiver, barrel, lever or drum,
   and a rear and front sight lined up on the target, with the
   target unblocked in the middle of the frame. At the hip in
   portrait, the gun and hands take at most a quarter of the screen
   height.

## 2. Five borrows

Ranked by how much each lifts the categories under 7 (P, A, U, then
M) and the W and M rows.

### Borrow 1: Two at a time, and a warning from behind

**Lifts:** M7 6 → 7; protects W5 7 (no legend met by accident) and
M12 7.

**Build:** Hollowed creatures take turns. At most two creatures may
be winding up or striking at the hunter at any moment (one in the
Stillwater Woods band, levels 1 to 3); the rest of a pack circles at
8 to 12 m, growls, feints and waits for a slot, so a Hush pack of
four to six still reads as a pack but fights as a pair. When two
hounds would wind up together, the second waits at least 0.6 s. A
boss's summoned adds share the same two slots, so the Hollow King's
late phases never put more than the King and two adds on the hunter
at once.

When a creature outside the view starts its windup, a red arc glows
at the screen edge on its side at least 0.5 s before the blow lands,
growing brighter as it comes; this comes before the hit, beside the
hit-direction ring the hunter already gets after one.

Legends keep to their haunts. A legend that is led more than 40 m
from its haunt turns back; a legend never joins a fight while another
legend's bar is up nearby, and waits at its haunt until that fight
ends. No legend roams onto a road the main quest uses.

*Check:* a bot fights ten encounters in each band, the Hush packs and
the King's last phase, and logs every frame: the count of creatures
in windup or strike never exceeds two (one in levels 1 to 3). Every
hit from a creature outside the view was preceded by an edge arc at
least 0.5 s earlier. Lead the Amber Hart toward Old Greybark's haunt
and start Greybark's fight: the two bars are never up together. A
fresh level-1 hunter who stands still in the first camp loses no more
than a third of his health in 20 s.

**Source:** Cratefall R3 (M7 7, the only room at 7): *"the game lets
one band-1 camp robot and at most two outdoor robots attack at once
(bosses aside) … a red edge arc warns of off-screen hits"*
(`cleanroom-cratefall-r3/REVIEW.md`, M7). The red warnings spreading
across a crowd are in its clip "Bladestorm in a crowd"
(`showcase-zone-clean-room/docs/media/clips/README.md`). The legend
rule is the rubric's own W5 line, *"never fought by accident"*, which
Cratefall and Nalati meet by gating their set pieces.

### Borrow 2: Edges that hold, and banks you can climb

**Lifts:** W10 6 → 7 (after fix-first's 5 → 6), M8 6 → 7, A2 6 → 7,
P4 holds at 6 (after fix-first's 5 → 6).

**Build:** Make every road, trail and route line in the forest a
walk that never snags.

- **Edges:** wherever a road, trail or deck runs beside water or a
  drop of more than 1.5 m, it has an edge the hunter reads and can't
  slip past: a rail on both sides of every bridge for its full length,
  a split-log fence or a stone kerb on banks, a rock lip on ledges.
  Where a river bank is a wall, rock steps or a trodden beaver ramp
  climb out every 30 m or less.
- **Banks:** any slope a trail or the route line crosses can be taken
  at a run. A slope too steep to climb turns the hunter along it, as
  a slide, never a run on the spot.
- **Vault and climb:** logs, rocks and bank lips from knee height to
  about 1.6 m are taken without stopping: a one-hand vault for low
  ones, a two-hand climb for high ones, each its own motion, under a
  second each. Fallen logs on trails become a short hop, not a wall.
- **Feet match the ground:** the stride's pace follows how fast the
  hunter actually moves; below a walking pace the run stops and he
  stands, so a blocked hunter is never seen running in place.
- **The route line walks:** the dotted line on the ground and the
  minimap follows the walkable lane (bridges, stairs, ramps), never
  straight across a bank, under a bridge or into the river.
- **The four known stalls:** the Ashcloak palisade, the Glimmerdeep
  ledge, the Silverbough heart tree and the sap ride down are walked
  clean.

*Check:* a walking bot with no teleport follows the route line for
every main-quest step and every board contract from the lodge, from
level 1 to the crown: zero stalls over 3 s, zero falls from a path
into water, and the route line never leaves walkable ground. Ten
runs at each bridge's edges, zero falls. A frame strip of a hunter
pushing into a too-steep bank shows him sliding along it, never
striding in place; logs of 0.5, 1.0 and 1.5 m are crossed in under a
second each with two different motions.

**Source:** No room does W10 or P4 well (best 6), so this is the
catalogue's outside bar: *"a railed or blocked lethal edge wherever a
path runs beside it, no snag on a waymarked route"* (CATALOGUE, W10),
and *"nothing you walk on snags"* (CATALOGUE, P4, after Breath of the
Wild). The vault and climb shape is Cratefall R3's (A2 7): *"the
mantle onto the climb deck, the ladder ascent, the swaying-bridge run
… are each distinct motions"*, and its W10 note *"the zone's bot
walked every leg asked of it without sticking"*
(`cleanroom-cratefall-r3/REVIEW.md`, A2 and W10). Its climb yard is
`showcase-zone-clean-room/docs/media/zone/README.md`, "The west: the
climb yard". Brasscap R2 is the closest on edges: *"the Longrope deck
was crossed end to end without a fall"*.

### Borrow 3: One HUD: quiet on the phone, a full bar on desktop

**Lifts:** U3 5 → 7, U5 5 → 7, U10 6 → 7, U11 6 → 7; M1 holds at 7.

**Build:** One set of slots, two densities.

On the phone (portrait and landscape):

- **The Hunters' Horn becomes an icon with a count badge** in a
  fixed corner. Calls go into its log and it never opens by itself.
  Tapping it opens the log with the quick replies (Mark it, Thanks,
  and the rest) and a Mark button per call.
- **The woods still talk:** a hunter within about 25 m speaks his
  call as a short line over his head in the world, so the other
  hunters are bodies, not a card.
- **One toast slot:** one line, 2.5 s, queued, never stacked. Repeats
  merge ("3 contracts done: claim at the board"). Only a happening's
  herald, or a call about something within 60 m, may take it.
- **No cards in a fight:** a new quest, level-up or contract card
  waits until no creature has struck for 5 s, then shows.
- **At rest it thins:** with no fight and no change for 10 s, the
  quest block shrinks to one line, and the place name fades after
  arrival; level and HP stay off the top right so nothing overlaps
  the waypoint.
- **Seven thumbs:** drawn, at most seven action buttons in portrait
  and in landscape, one large fire button; rarer acts (whistle,
  crouch, swap set) go into a hold-wheel. No button moves when the
  weapon changes.
- **Touch words on touch:** no key letters ("M", "R to reload",
  "Click to fire") ever show on a touch layout; each first-use hint
  shows once, ever, and says the gesture.

On desktop, the full MMO furniture round the same slots:

- **The Horn as a chat window** docked bottom left: tabs (All,
  Hunters, Lodge, Loot), four lines, faded when idle, quick replies
  on number keys.
- **An action bar** along the bottom with a key on every slot: every
  carried gun (not four of nine), the tonic and the whistle; HP above
  it in combat and an XP bar along it always.
- **A target frame** top centre for the creature in the sights: name,
  level, health and its state (winding up, staggered, weak point).
- **A buff row** by HP: the charm, rested, a draught's timer.
- **A small menu** bottom right with keys: bag, journal, map, hunter,
  settings.

On every layout, the middle of the screen (30 to 70 % of the width,
22 to 75 % of the height) holds only prompts, combat numbers, the
crosshair and the waypoint.

*Check:* a 15-minute portrait session from a new game: zero panels
open by themselves, never more than one toast at once, and no card
appears while a creature is fighting. A fight frame in portrait and
in landscape has at most seven action buttons and at most two text
blocks in the play area. On a touch layout no key letter appears. In
a second session no first-use hint repeats. A desktop fight frame
shows the chat window, the keyed bar with every carried gun, HP, XP,
a target frame, a buff row and the menu, with the middle box clear.

**Source:** U3 has no room at 7 (best 6), so the phone half is the
catalogue's outside bar, Jake's HUD rulings: *"nothing permanent and
busy, one chip under the minimap that an activity takes over, one
toast slot for 2.5 s, HP only in combat, chat as an icon with a
badge, and right-thumb buttons that never move"* (CATALOGUE, U3). The
badge-and-quick-replies chat is Mossgate R2's (U10 7: *"a badge opens
a readable sheet of six quick replies on number keys"*) and Brasscap
R2's (*"Chat is an icon with a '1 for you' badge"*). The desktop half
is Cratefall R3's (U5 8): *"hotbar with keybinds … HP, energy and XP
bars, a chat window with tabs, the tracker on the right, a minimap
with clock and a micro-menu bottom right"*
(`cleanroom-cratefall-r3/REVIEW.md`, U5); see
`showcase-zone-clean-room/docs/media/hud/fighting-d.jpg` for the
amount (five chat tabs, a seven-key bar, a target frame, an
eight-icon menu) and `features/zone-chat-p.jpg` for chat on a phone.

### Borrow 4: Faces you know without the nameplate

**Lifts:** A6 5 → 7, A7 6 → 7; protects M3 8 and M1 7; P2 5 → 6
(with fix-first's stand-ins).

**Build:** The people of the three realms read as people, each one
their own.

- **Named people get their own look.** Every quest giver, vendor,
  tender and keeper (Maren, Aldo, Bess, the stablehand, Willem,
  Lisse, Old Durn, Halvra, the thane, Ilenne, Caelith and the rest
  who give work or sell) gets a head of their own (face shape,
  eyes, brows, nose, mouth, hair or beard), hands with fingers, and
  one thing that names their role from 15 m: a warden's badge and
  longbow, a huntmaster's antler-hung coat, a trader's apron and
  scales, a lift tender's rope coil, a dwarf smith's leather and
  hammer, an elf archivist's scroll case.
- **The crowd varies.** Townsfolk draw from at least six bodies, six
  outfits and eight heads per people (human, dwarf, elf), so no two
  standing side by side match.
- **The talk camera comes in.** Talking frames the speaker from the
  waist up, the head in the upper third, filling 45 to 60 % of a
  portrait screen's height; the name and a role tag ("Maren Holt,
  Warden") sit over the line.
- **They move while they talk.** At least three talk gestures per
  speaker cycle with the lines (a point, an open hand, a shake of the
  head), they blink, and their head turns to follow the hunter within
  6 m.
- **They react.** When a fight comes within 20 m of the lodge, a
  camp or a hall, townsfolk stop, face it and step back or duck within
  a second, then go back to work when it ends. Each role has its own
  idle at its post (sweeping, carrying a load, sitting on a bench,
  splitting wood).

*Check:* a contact sheet of every named person at talk distance with
plates hidden: no two share a head, an outfit and a role prop, and a
reader who has played names at least ten of twelve. A talk frame in
portrait measures the speaker at 45 to 60 % of its height. A staged
fight in the lodge yard: every townsperson within 20 m reacts within
one second. Over a minute of watching the lodge, at least four
different idles play.

**Source:** Brasscap R2 (A6 7): *"The close-ups hold up: Larkin's
face, eyes and brows, star, vest buttons and buckle; Fitch's apron
and Kessler's hat and porch posture name their roles before the
plate does, and each named NPC has a role tag and a look of their
own"* (`cleanroom-brasscap-r2/REVIEW.md`, A6). The framing and the
role tag are `brasscap-clean-room/docs/media/hud/talk-p.jpg` (the
speaker waist-up over half the portrait frame, "ADA LARKIN · SHERIFF"),
against this room's own `docs/media/hud/talking-p.jpg`, where Maren
is a small figure at the far side of the porch. A7 has no room at 7,
so the motion half is the outside bar: *"a WoW or GW2 hub: NPCs on
routines … an idle and a talk loop each, and a few ambient
townsfolk"* (CATALOGUE, A7).

### Borrow 5: A first hunt that pays by five minutes

**Lifts:** W1 6 → 7, M6 6 → 7; protects W9 7 and M12 7.

**Build:** Make Maren's first hunt short, readable and paid at once.

- **Ground:** the first wolves stand on open, dry ground within
  about 80 m of the lodge, clear of reeds and the shoreline banks,
  with the lodge in view behind the hunter.
- **Amber in the tracks:** a hit wolf leaks amber light; if it flees,
  it leaves a trail of glowing amber in its prints that the hunter
  follows, and it stops to stand at bay within 40 m. A wolf being
  hunted never heals and never resets while the hunter is within
  30 m of it.
- **The count is small:** four wolves, met two at a time.
- **Paid at once:** the hand-in gives level 2 and the first new gun
  on the spot, and Bess's shop is next to the hand-in with a tonic
  the hunter can afford from the hunt's pelts.
- **Something to do on the way:** one hinted cache or herb patch sits
  on the walk from the lodge to the wolves, and the first happening's
  herald calls within the first four minutes.

*Check:* a new player with no prior play, from NEW JOURNEY: Maren's
quest taken by 1:30, the first wolf down by 2:30, four of four by
4:30, the hand-in with level 2 and a new gun by 5:30. A logging bot
shows no hunted wolf healing or resetting, and none fleeing more than
40 m. Three fresh hand runs all hit the 5:30 mark.

**Source:** Cratefall R3 (W1 7, M6 7): *"Odell ten metres off with a
yellow '!' … First Day is clear and pays at once (level 2, scrip,
kits); Codex accepted it, broke the five mites, turned it in, bought
a bow and reached the range inside five minutes"*
(`cleanroom-cratefall-r3/REVIEW.md`, W1); its clip "The opening shot"
(`showcase-zone-clean-room/docs/media/clips/README.md`) shows how
close the first giver stands. Brasscap R2 (W1 7): *"Both played
openings landed a first fight, a collectible, a hand-in and level 2
in the first minutes"* (`cleanroom-brasscap-r2/REVIEW.md`, W1).

## 3. Projected scores

After the fix-first list and the five borrows. Each step moves a row
by at most two.

| Cat | Now  | After | Rows changed                           |
|-----|-----:|------:|----------------------------------------|
| G   | 6.83 |  6.83 | none                                   |
| W   | 7.00 |  7.25 | W1 6→7, W10 5→7                        |
| M   | 6.92 |  7.17 | M6 6→7, M7 6→7, M8 6→7                 |
| A   | 5.88 |  6.50 | A2 6→7, A3 6→7, A6 5→7, A7 6→7         |
| U   | 6.40 |  7.00 | U3 5→7, U5 5→7, U10 6→7, U11 6→7       |
| P   | 5.50 |  6.33 | P1 5→7, P2 5→6, P4 5→6, P5 6→7         |
| All | 6.42 |  6.85 |                                        |

Why each row moves:

- **W1 6→7:** borrow 5 (first payoff by 5:30), fix-first 4 (Maren's
  prompt) and 5 (the title click).
- **W10 5→7:** fix-first 2, 3 and 4 take it to 6; borrow 2 to 7.
- **M6 6→7:** borrow 5 (the first reward at five minutes, not ten).
- **M7 6→7:** borrow 1; fix-first 8 removes the freeze.
- **M8 6→7:** borrow 2 (no bank stalls, vault and climb) and
  fix-first 2.
- **A2 6→7:** borrow 2 (stride matches speed, vault and climb poses).
- **A3 6→7:** fix-first 9 (both aimed guns modelled); the motion
  already earns it.
- **A6 5→7, A7 6→7:** borrow 4.
- **U3 5→7, U10 6→7, U11 6→7:** borrow 3, phone half.
- **U5 5→7:** borrow 3, desktop half.
- **P1 5→7:** fix-first 9 clears every stand-in the players named.
- **P2 5→6:** fix-first 9 and borrow 4 narrow the finish gap between
  people and props; plank wings, neon antlers and lumpy near foliage
  remain.
- **P4 5→6:** fix-first 2 and 8, borrow 2.
- **P5 6→7:** fix-first 3, 4 and 5 remove the traps a new player
  meets.
- **Held:** G stays 6.83 (the King, Duskmantle and the near-camera
  foliage are untouched); U9 and M4 stay 7 though their bugs are
  fixed; W5, W9, M1, M3 and M12 are protected, not raised.

**Least sure:** W10, U3 and A7 are rows where no room reaches 7 yet;
if each lands at 6 instead, the overall is about 6.80.

## 4. Not this round

- **The Hollow King, Duskmantle, the Amber Hart and Whitemuzzle**
  (A4, W5, W12): stump body and neon antlers, plank wings, a blob
  body, a bigger wolf. The next round's first borrow.
- **Day and night** (M11 6): the sun is fixed at morning; a clock
  means re-lighting four realms and a phone cost no one has measured.
- **Set pieces with stakes** (W6): the Wounded Carter as an ambushed
  escort, and wave events that ask to hold, escort or interrupt.
- **The Reed Turn smoke and the King's green wash** (G6, W11): thin
  the smoke at its foot; tint the King's blast instead of flooding
  the screen.
- **The camera in foliage** (G4): pale near slabs and a camera in
  branches; the room's camera work is unfinished on its own list.
- **Level cons on the board** (M2): warn a low hunter off a level-14
  bounty; grey and yellow "!" by level.
- **A late silver sink** (M5): 2,144 silver by the canopy with
  nothing to buy.
- **Hub draw calls** (P6 `?`): the lodge and the Market Hall are over
  the phone ceiling; needs a phone to judge.
- **The horse and the birds** (A8): a blocky horse, flat birds.
- **Hit-stop** (A3): no hit-stop was seen; small, after the guns.
- **Dark galleries and smeared logs** (P3).
- **Gear that shows** (A1): a charm that changes the hunter's look.
- **The dodge sound** (M10): it waits for an event that never fires.

```json
{"room": "Pine Hollow", "slug": "pine-hollow", "author": "opus",
 "review_sha": "035c546319348579e0e05c5d80d17a75182313fe",
 "fix_first": ["Wave count one ahead", "Bridge and bank traps",
               "Gate-hall camp can't spawn",
               "Use prompts pick the wrong target",
               "Title pointer lock after Settings",
               "Willem ahead of the story", "Sell ALL sells tonics",
               "Hunter freezes under attack",
               "Stand-ins: wagon, forge, table, crystals, aimed guns"],
 "borrows": [
  {"title": "Two at a time, and a warning from behind",
   "criteria": ["M7", "W5", "M12"], "source": "Cratefall R3"},
  {"title": "Edges that hold, and banks you can climb",
   "criteria": ["W10", "M8", "A2", "P4"],
   "source": "outside (W10, P4); Cratefall R3 (A2)"},
  {"title": "One HUD: quiet on the phone, a full bar on desktop",
   "criteria": ["U3", "U5", "U10", "U11"],
   "source": "outside (U3); Cratefall R3 (U5); Mossgate R2, Brasscap R2 (U10)"},
  {"title": "Faces you know without the nameplate",
   "criteria": ["A6", "A7", "P2"],
   "source": "Brasscap R2 (A6); outside (A7)"},
  {"title": "A first hunt that pays by five minutes",
   "criteria": ["W1", "M6"], "source": "Cratefall R3, Brasscap R2"}],
 "projected": {"G": 6.83, "W": 7.25, "M": 7.17, "A": 6.5, "U": 7.0,
               "P": 6.33}}
```
