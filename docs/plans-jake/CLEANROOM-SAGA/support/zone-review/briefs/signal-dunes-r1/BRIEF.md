# Round-1 brief: Signal Dunes

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

| Field      | Value                                              |
|------------|----------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                      |
| Review     | `cleanroom-signal-dunes/REVIEW.md`                 |
| Review SHA | `5c253924807a27d7f932311493db604990b2aacf`         |
| Overall    | 5.94 (2 `?`: U4, P6)                               |
| G          | 6.00                                               |
| W          | 6.92                                               |
| M          | 6.25                                               |
| A          | 5.50                                               |
| U          | 5.50                                               |
| P          | 5.50                                               |
| Weakest    | A, U and P (5.50), then G (6.00) and M (6.25)      |
| Author     | merged                                             |
| Date       | 2026-12-08                                         |

Every category is under 7. The review's verdict sets the order: fights
that are unfair before you are taught to fight, and a camera that hides
the hero, lift W and M the most. The borrows aim at those two first,
then at the HUD (U), the missing social life (M, U) and the town's
still people (A). The review pin predates only save-file fixes, so
every finding still holds; confirm each before fixing it.

Keep what works: the ten-chapter main line with real writing that ends
on the skyline mountain waking, walking and being climbed; the whip,
camel, slide and Singer as one desert traversal system; and biomes that
read at a glance.

## 1. Fix first

Each item is broken today. Fix all of them before any borrow.

1. **No loading screen.** From the first tap the player sees a flat
   dark brown page for 4 to 8 s, with no art, progress or words. Show,
   from the first painted frame: a still of the Salt Road at dawn with
   Lastwater and the Sleeper on the skyline, one or two lines of the
   zone's lore, one rotating practical tip, a progress bar with four to
   six named steps in the zone's own voice ("Laying the Salt Road",
   "Raising the dunes", "Lighting the lanterns of Lastwater", "The
   Sleeper settles") that tick as each part is really ready, and one
   small toy to play while it loads (crack a lash at a lip, or keep a
   paper kite aloft). On a warm load hand over as soon as the title is
   ready. **Check:** a throttled cold load in portrait and landscape
   shows the still, a tip, the toy and every named step ticking; no
   frame between the first paint and the title is a flat colour.
2. **The start is not safe.** On New Game, Skitterers walk onto the
   wreck and kill an idle level-1 hero in about 40 s, before any
   control is taught; past First Sight a pack of four level-3 jackals
   and the rare Pale Howler on the required road killed the hero again at
   2:04. Give the wreck a safe pocket round Imra, make the first fight
   one Skitterer the player walks up to, and move the higher pack and
   the rare off the required road to Lastwater. **Check:** a fresh save
   left idle for 120 s takes no damage; a fresh level-1 run reaches the
   first Lastwater hand-in without dying.
3. **A rare finback kills you inside the Singer ride,** which the main
   quest makes you take. No hostile may target the rider through the
   hook, climb, first steer and landing; ordinary fights resume after
   the landing. **Check:** ten forced rides of the required step with a
   Gilt Finback nearby end with no damage taken.
4. **Elites arrive by accident and vanish after a win.** Captain Rusk
   joins a neighbouring Redwall camp fight before the player seeks him
   out; Old Clatter kills a level-6 hero from full in about 10 s and is
   then gone from the world. Give Rusk a visible boundary he does not
   leave; give Old Clatter's heavy blow a clear wind-up of 1 s or more;
   put him back at his lair after the hero dies to him. **Check:** clear
   Rusk's neighbouring camp without him joining; die to Old Clatter,
   respawn, walk back, and he is there, ready.
5. **Uzur-Tor is safe at range, and silent.** A standing archer breaks
   all four leg cores and both heart cores taking no damage; the rear
   cores and the crown route can't be read close to a leg; the roar
   asks for a sound the game does not have, twice, and warns in the
   console. Give steady bow fire a dodgeable answer in both phases,
   drawn before it reaches bow range; show the rear-core angle and the
   first lash hold from the ground when each opens; make the roar play
   at the wake and at the phase change. **Check:** a standing archer
   takes damage in both phases and a moving one can dodge and resume
   fire; the crown is reached in one fight by following the holds; both
   roars play and the console is clean.
6. **Scripted shots end inside meshes.** The finale's last camera ends
   inside the mountain, and the saddle banner can fire facing a side
   wall. **Check:** trigger both shots from opposing headings; the
   finale frames the hero and the falling mountain from outside, and
   the saddle shot faces the open route.
7. **Town approaches snag.** The gold pin to Old Nettle points across
   the well into the back of his stall (four tries to find the way
   round), his shop prompt hides "Talk to Old Nettle" which the main
   quest needs, the bounty board answers only when faced square, and
   the line out of Patience's pen points at the rails. Route the pin
   round the well to the counter opening and the pen line to the gate;
   when a quest step waits on a person, Talk wins and the shop is a
   choice inside the talk; make the board usable across its whole front.
   **Check:** from both plaza approaches a player who follows the pin
   reaches Nettle and leaves the pen first try; with the lash step
   active the first prompt at his stall is Talk; a bounty is taken from
   either side of the board's front.
8. **Patience stalls, throws you and trots slower than a run.** On open
   dunes she drops to 0 to 0.5 m/s for 4 to 10 s (five times on one race
   leg) and throws the rider; her trot (5.5 m/s) loses to running
   (6.4 m/s). She must never stall on a slope a person can walk up,
   never throw the rider except from a hit, and trot at 7.5 m/s or more
   on firm sand. **Check:** five laps of the Dry Run route, crest and
   tight turn included, with no stall over 1 s and no throw; the trot
   times at 7.5 m/s or more over 50 m with a rolling start.
9. **The Dry Run is offered too early and restarts on foot.** Hask
   says "You rode Patience to the Erg and back" as soon as the camel
   unlocks, before any ride; after a death the race restarts with "Go!"
   while the hero stands on foot at the respawn pool. Offer it after
   the first real ride; on a death end the attempt and restart it at the
   start line, mounted, with a countdown. **Check:** unlocking alone
   leaves the offer hidden; the first ride opens it; a forced death
   mid-race puts the hero mounted at the line before the next "Go!".
10. **Desktop right-click aim is a hold.** On a mouse it must toggle,
    as a phone already does. **Check:** right-click once and release;
    the bow stays drawn in first person until the second right-click,
    and holstering returns to third person.
11. **Tracking and the Chart misbehave.** The journal's "Stop tracking"
    on the main quest does nothing; two quests on one target overprint
    two distance labels; the desktop Chart can open clipped at the zone
    edge. **Check:** untrack the main quest and it leaves the tracker,
    then track it back; two quests on one person show one readable
    distance; the desktop Chart opens centred from all four roads with
    the player marker and controls inside the panel.
12. **Speakers talk with their backs turned.** Imra talked to the hero
    with her back to the hero at the wreck. Every speaker turns to the hero
    before the first line. **Check:** talk to Imra from both sides; her
    face is to the camera each time.
13. **Landings, ledges and the cape.** Feet float on slopes, the lash
    mantle snaps the pelvis over Lastwater Rock's lip before the legs
    plant, the cape clips through the body, and a 25 m drop off the Rock
    costs nothing. Plant the feet, ease the mantle, keep the cape out of
    the body on turns, and give a fall from that height a hard landing
    (a stagger and some damage) while the marked way down stays free.
    **Check:** walk an Erg slope, lash onto the watch post and turn,
    then compare the marked descent with the straight drop.

## 2. Five borrows, ranked

### Borrow 1: A first fight that is taught, and fights that stay fair

Lifts M7 5 → 7, W1 6 → 7 (with fix 2), U11 6 → 7, M12 6 → 7 (with
borrow 2).

**Build:** The desert should be deadly by its size and its storms,
never by five jackals at once on the first road.

- At most two enemies attack the hero at once outside boss fights, and
  one at a time in the first fight at the wreck. Count every foe that
  is winding up or dealing damage, across neighbouring packs. The rest
  of a pack circles at 6 to 8 m, feints, hisses and waits for a slot;
  when one dies or flees, the next steps in. Skitterers, the jackal
  packs, the raiders at the Rib Walk and Rusk's men all obey it.
- The level of a road's packs rises with distance from Lastwater: no
  pack more than one level above the quest that sends you there, and no
  pack of more than three on the level 1 to 3 roads, rares included.
- Every attack draws its tell for at least 0.6 s before it lands, and
  one that comes from off screen shows the red edge warning before the
  hit, not with it. Elites' big blows have a tell of 1 s or more; no
  elite combo takes more than 40 % of a hero of the elite's own level
  from full.
- The wreck teaches the fight once each, in one line, at the moment it
  matters: move (the first second), attack (the first Skitterer in
  reach), dodge (the first tell drawn on the sand), drink (health under
  half), lock on (the second foe). The whip step says how to spot a
  usable lip. Each tip shows once per save and never again.

**Check:** a level-1 attack-only bot from New Game to Lastwater never
logs more than two attackers at once (one at the wreck) and keeps its
lowest health over 40 %; the cap holds at the Rib Walk and at Rusk's
camp; a 15-minute fresh run logs each of the five fight tips exactly
once; a level-6 hero fighting Old Clatter loses no more than 40 % to
one combo.

**Source:** Cratefall R3 (M7 7, the only room at 7): "the game lets one
band-1 camp robot and at most two outdoor robots attack at once (bosses
aside), and this merge measured never more than one attacker at level
1"; orange and red ground rings and a red edge arc for off-screen hits.
Its U11 7: "Each tip (Getting around, Fighting, Skills, Night shift,
Two weapons, Ranged weapons) appeared once, near the action that needed
it". Road bands from the catalogue's W10 outside bar: "the level band
rising with distance from the hub, never a 7–9 pack beside a 1–3
quest" (`cleanroom-cratefall-r3/REVIEW.md`, M7 and U11).

### Borrow 2: A camera that never hides the hero

Lifts G4 5 → 6, P3 5 → 6, P4 5 → 6, M12 (with borrow 1).

**Build:** A spring-arm camera that pulls in rather than passing
through anything, and that keeps the fight in frame.

- When a wall, awning, cart, palm or rock comes between the camera and
  the hero, fade that piece to about a quarter opacity within 0.15 s;
  if the camera itself would end inside geometry, shorten the arm
  smoothly (never a snap) and ease it back out over about 0.4 s when
  the way clears.
- In a fight, turn the camera so the hero and the locked target both
  stay inside the middle 70 % of the frame's width; a large foe (a
  golem, Old Clatter, a leg of the mountain) pushes the camera back and
  up rather than filling the frame.
- Check every scripted shot (the saddle banner, the wake, the finale,
  the pull up Lastwater Rock, the Undercroft hall) against the meshes
  it stands in, and turn it to face open space, not a side wall.

**Check:** a 12-heading orbit at five places (Old Nettle's awning, the
wreck's cart in the first fight, the lip of Lastwater Rock during the
pull, the Undercroft wall, the boss finale) never puts the camera
inside a mesh, in portrait and landscape; in a 60 s recorded fight at
the wreck and one against a Glassling at the Glass Flats the hero is
unblocked in at least 95 % of frames and the locked foe is on screen in
at least 90 %.

**Source:** outside bar; no room reaches 7 on G4 or P4. The catalogue's
P4 bar is the PS5-feel order: "a camera spring arm that never ends up
inside rock … the camera pulls in rather than clipping through" (Breath
of the Wild). Its G4 bar: "the play camera never sits inside a wall,
porch or tent; a fight keeps the foe and the hero in frame … it holds
in a 360° orbit". Closest in a room: Driftwood R2 M9 8, "fight framing
keeps the foe in view" (`CATALOGUE.md`, G4 and P4).

### Borrow 3: A HUD that rests

Lifts U3 4 → 6, U5 6 → 7 (with borrow 4); U4's measured action budget
(ten thumb buttons to seven) moves toward its bar.

**Build:** At rest the screen belongs to the desert.

- At rest only these show: the menu glyph, the compass minimap, one
  next-step line with its waypoint, and the thumb controls on a touch
  screen. Health comes up in a fight and fades 4 s after the last hit;
  marks and water show briefly when they change.
- A fight shows at most seven thumb buttons: the primary and six more.
  Locked skills are hidden until learned (no padlocks). Riding shows the
  riding set only (gallop, dismount, the lash), aiming the aiming set
  only, and each remaining button keeps its place when the set changes.
  Secondary buttons are at least 44 pt and inside the safe area; the
  primary stays near 18 % of landscape height.
- One toast slot, one line, 2.5 s, queued and never stacked, the same
  over play and open panels. Level-ups, discoveries and chapter titles
  go to a band at the top edge, never into the middle of the screen (30
  to 70 % of the width, 22 to 75 % of the height), and wait while a
  boss bar or a fight is on. The middle is kept for prompts, combat
  text, the waypoint and the crosshair.
- A happening (the caravan under attack), a race or a hunt takes over
  the next-step line with its timer and state instead of adding lines
  under it; the quest step comes back when it ends.
- On desktop keep the keyed hotbar, and put target level, health and
  the aim state at the edges when they are needed.

**Check:** a still at rest in Lastwater shows no more than the four
things above; health is hidden 5 s after the last hit; in a 15-minute
run no frame has two toasts at once and no banner's box crosses the
middle box; a discovery, a quest update and a reward triggered while
aiming leave the crosshair clear; the fight cluster counts seven
buttons or fewer in portrait and landscape, and the next step returns
when the caravan event ends.

**Source:** Mossgate R3 (U3 7, the only room at 7): "At rest only the
book, tracker, minimap and thumbs; HP and the large tracker fade in
quiet legs and HP comes up in combat; an event can take over the
next-step slot". Its media `hud/README.md`, "Walking into the Hollow"
(`exploring-p.jpg`, `-l`, `-d`), shows the rest HUD round the edges
(`mossgate-clean-room`). The action budget and the middle box are the
rubric's U3 to U5 anchors (`cleanroom-mossgate-r3/REVIEW.md`, U3).

### Borrow 4: Other desert-folk, and a zone chat

Lifts M1 5 → 7 (with borrow 5), M4 6 → 7, U10 5 → 7, U5 6 → 7 (with
borrow 3).

**Build:** Lastwater is the last well, so everyone who crosses the
dunes stops there. Let the player see them and hear them.

- Eight to ten named wanderers, each with a level and a calling in the
  zone's own words (a caravan guard, a salt prospector, a signal-hunter,
  a lash-dancer), for example "Sefa Orrin, 7, Lashwright". Each carries
  one shape that reads at riding distance (a surveyor's pole bundle, a
  water rig, broad salt panniers). They walk between Lastwater, the
  Erg, the Wormgrave and the spires, fight Skitterers and jackals at the
  roadsides, rest and drink at the Well-Pool, and ride camels in off the
  Salt Road. They never join the player's fight or take the player's
  loot.
- A "Nearby" list of up to four names with what each is doing ("hunting
  jackals by the wreck", "heading for the Red Gate").
- Zone chat: on a phone an icon with an unread badge; on desktop a
  small panel with zone, trade and system tabs. Lines come about every
  45 to 90 s, never repeat within 10 minutes, and react to what is
  really happening: the player's level-up, smoke on the Salt Road when
  the caravan is attacked, the sandstorm front coming, a Singer breach,
  a rare seen, the Sleeper stirring in the late chapters. One event
  gets one report, not a string of them.
- Six quick replies and emotes (a greeting, thanks, "on my way",
  "where?", "road clear?", "storm?") that the wanderers answer by name
  within a few seconds; "where?" gets a bearing and a distance to the
  newest real sighting.

**Check:** in 15 minutes from a fresh save the player meets at least
three named wanderers in person doing different work; the chat logs at
least eight lines and at least four of them name a real event that
happened; every quick reply is answered within 5 s; opening chat clears
the badge; Buy, Sell and Buy Back still work after chat has been open;
list and badge checked in portrait and on desktop.

**Source:** Driftwood R2 (M1 8, the best): "A 'Crew nearby' list of
named sailors with levels and classes ('Kala Reef', 'Sunny Pell, 8
Gunner') doing things … Zone chat says grats on your level, warns of
storms, points out a shiny jelly and jokes"; its U10 7: "an icon with an
unread badge in touch mode, with six quick replies that get answered".
Cratefall R3 media `features/README.md`, "Simulated adventurers" and
"Zone chat" (`showcase-zone-clean-room`). Mossgate R3 M1: "Asking 'where
was it?' in zone chat got a named reply with a bearing and a distance"
(`cleanroom-driftwood-r2/REVIEW.md`, M1 and U10).

### Borrow 5: Lastwater at work

Lifts A7 4 → 6, A6 5 → 6, M1 (with borrow 4).

**Build:** The town's people should look and move like their jobs.

- Each named NPC works while you watch: Fenn pours water and hands a cup
  across, Hask leads a camel round the pen and brushes it, the smith
  hammers at the anvil, Old Nettle plaits a lash, Per turns a tablet
  under a lens, Tamsin walks the wall and looks out. Four to six porters
  and townsfolk walk loops between the market, the well and the gates,
  carry jars and bundles, and queue at the stalls.
- At talk, the speaker turns to face the hero within 0.5 s and the talk
  shot frames the speaker's face above the text box from the first
  frame. Each named speaker has two or three talk gestures and one
  reaction at a hand-in (a nod, a raised cup, a clap on the shoulder).
- Each named NPC gets one shape that reads at talk distance without the
  nameplate: Hask's drover's crook, Per's scroll case and lens, Fenn's
  yoke of water jars, Nettle's coils of lash, beside Tamsin's helmet and
  Imra's turban that already read.

**Check:** in 60 s in the plaza at least four people each move 5 m or
more; in every main-quest talk the speaker faces the camera; each named
NPC can be named from a still with the nameplates off; a hand-in plays
its reaction.

**Source:** Mossgate R3 (A7 7, the only room at 7): "Travellers walk
through the yard and queue at shops, the talk shot reframes the speaker,
Wren and Teasel change expression and pose at hand-ins"; its media
`hud/README.md`, "Talking with Wren Tallow": the camera "frames the
speaker above the box from the first frame" (`mossgate-clean-room`).
Mossgate's own weakness is "no routine walk or job action", so the
jobs come from Driftwood R2 A7 6 ("Juno at her easel, folk at the fire,
Nana and Pip moving on their rounds") and its A6 7 (givers "each have
their own outline, role and dress") (`cleanroom-mossgate-r3/REVIEW.md`,
A7; `cleanroom-driftwood-r2/REVIEW.md`, A6 and A7).

## 3. Projected scores

After the fix-first list and the five borrows. Unchanged criteria keep
the review's score; U4 and P6 stay `?` until a real phone.

| Id  | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   5 |     6 | Camera pulls in, fades, frames (B2, fix 6)  |
| W1  |   6 |     7 | Safe start (fix 2), taught first fight (B1) |
| W10 |   5 |     6 | Pins round walls, Talk first, camel (fixes) |
| M1  |   5 |     7 | Wanderers and chat (B4), town at work (B5)  |
| M4  |   6 |     7 | Chat exists; Stop tracking works            |
| M7  |   5 |     7 | Two attackers, tells, bands, elites, boss   |
| M8  |   6 |     7 | Trot beats a run, no stalls (fix 8)         |
| M9  |   6 |     7 | Desktop aim toggles (fix 10)                |
| M12 |   6 |     7 | The verdict's terms: fair fights, camera    |
| A2  |   5 |     6 | Planted feet, eased mantle, cape (fix 13)   |
| A6  |   5 |     6 | One readable shape per named NPC (B5)       |
| A7  |   4 |     6 | Jobs, loops, facing, reactions (B5, fix 12) |
| U2  |   0 |     7 | Loading screen with a toy (fix 1)           |
| U3  |   4 |     6 | Resting HUD (B3)                            |
| U5  |   6 |     7 | Desktop chat panel, quieter HUD (B3, B4)    |
| U10 |   5 |     7 | Chat icon, badge, replies (B4)              |
| U11 |   6 |     7 | Five fight tips once each (B1)              |
| P3  |   5 |     6 | No camera inside meshes (B2, fix 6)         |
| P4  |   5 |     6 | Camera pulls in; camel holds; hard landing  |
| P5  |   6 |     7 | The six named bugs fixed                    |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.00 |  6.17 |
| W        | 6.92 |  7.08 |
| M        | 6.25 |  6.92 |
| A        | 5.50 |  6.00 |
| U        | 5.50 |  6.80 |
| P        | 5.50 |  6.00 |
| Overall  | 5.94 |  6.49 |

Held on purpose: W5 stays 7 (the Cantor room is still a flat mural),
A5 stays 6 (longer tells are timing, not animation), P7 stays 5 (no
fresh level-1 run and no end card this round). A and P stay the
weakest; P7's end card and a model pass are the next levers.

## 4. Not this round

- A "zone complete" card after the epilogue, plus one fresh level-1
  run to the boss with ordinary inputs (P7 5); first in line next.
- A short repeatable defence at a signal lamp by the range, three
  waves in 60 to 90 s, to break the town's talk stretch (W6, W9 6).
- Landmarks framing the next opening at every fork of the Salt Road,
  the pen and the Narrows, and rails on dangerous ledges (W10).
- Con colours as a hue scale, and grey or yellow "!" givers by level
  (M2 6).
- A day and night clock; moods are set per chapter (M11 6).
- A character sheet with stat totals and a model view (U8 5).
- Box houses with black-slab windows, the empty Glass Flats, the boxy
  Marrow Spire base and the flat Cantor room (G1, G2, P1, P2).
- Wagon state and visible smoke from town in the caravan defence (W6,
  W11).
- The Singer as a dark smear up close, and its steering cues (A8, W12).
- Caches and tablets blending into pale sand; no hinted secret off the
  road (W8 7).
- Lightning over the Glass Flats barely reads (G6 6).
- Auto-equip takes the gear choice away (M5 7).

## 5. Where the drafts differed

- **Fair fights and the camera:** opus made them borrows 1 and 2; codex
  put the attack cap, the tells, the teaching and the play camera in
  its fix-first list. Kept as borrows: each is a new system with a
  source and an amount, and the review's verdict names them as the two
  biggest lifts. The specific deaths (spawn, first road, Singer ride)
  and the two scripted shots stay in fix-first, from both drafts.
- **Lastwater at work:** opus had it as borrow 5; codex folded job
  silhouettes and job animations into its chat borrow for three
  outriders. Kept separate as borrow 5, since A is the weakest category
  and both drafts aimed at A6 and A7; codex's riding-distance shapes
  and its "one report per event" rule went into borrow 4.
- **The signal-post trial** (codex borrow 1): left out. It lifts W6
  and W9, in W, the room's strongest category (6.92); the attack cap
  and tells it carried are in borrow 1. Listed under Not this round.
- **Read the road from the saddle** (codex borrow 2): left out as a
  borrow. Its pin, pen and camera parts are in fix 7 and borrow 2; the
  fork landmarks and ledge rails, again W, are under Not this round.
- **Close the Long Signal** (codex borrow 5, P7): left out for borrow 5,
  which both drafts wanted. It is first under Not this round.
- **Fix-first additions from codex:** elites (Rusk's boundary, Old
  Clatter's wind-up), Uzur-Tor safe at range, the clipped desktop
  Chart, the bounty board's front, Imra's facing as a fix, and the
  ledge, cape and drop. Opus had Uzur-Tor and the ledge under Not this
  round; the union keeps them because the review supports them (top gap
  5; A2 and P4 notes). Opus's overprinting labels and both drafts' Old
  Clatter disappearance are joined into fixes 11 and 4.
- **Dropped:** codex's "keep the quest on its current step when
  dialogue is dismissed". The review names no such bug (its W3 note is
  that choices loop back or advance anyway, a writing point).
- **Details:** trot speed 7.5 m/s (codex) over 7 m/s (opus) to clear the
  6.4 m/s run with margin; the loading screen keeps opus's toy and
  named steps (the 8 bar) but codex's rule of no forced hold on a warm
  load; seven thumb buttons (opus) with codex's 44 pt, safe-area and
  fixed-position rules.
- **Projection:** opus 6.47, codex 6.61; merged 6.49, recomputed for
  this set (codex's higher W came from the trial and the road borrow,
  both left out).

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "merged",
 "review_sha": "5c253924807a27d7f932311493db604990b2aacf",
 "fix_first": ["No loading screen",
               "Start not safe (spawn and first road)",
               "Finback kills the rider in the Singer ride",
               "Elites by accident; Old Clatter vanishes",
               "Uzur-Tor safe at range and silent",
               "Scripted shots inside meshes",
               "Town approaches snag (Nettle, board, pen)",
               "Patience stalls, throws, trots slower than a run",
               "Dry Run offered early, restarts on foot",
               "Desktop right-click aim is a hold",
               "Stop tracking, overprinted labels, clipped Chart",
               "Speakers talk with their backs turned",
               "Floating feet, ledge snap, cape, free 25 m drop"],
 "borrows": [{"title":
              "A first fight that is taught, and fights that stay fair",
              "criteria": ["M7", "W1", "U11", "M12"],
              "source": "Cratefall R3"},
             {"title": "A camera that never hides the hero",
              "criteria": ["G4", "P3", "P4", "M12"],
              "source": "outside"},
             {"title": "A HUD that rests",
              "criteria": ["U3", "U5"],
              "source": "Mossgate R3"},
             {"title": "Other desert-folk, and a zone chat",
              "criteria": ["M1", "M4", "U10", "U5"],
              "source": "Driftwood R2"},
             {"title": "Lastwater at work",
              "criteria": ["A7", "A6", "M1"],
              "source": "Mossgate R3"}],
 "projected": {"G": 6.17, "W": 7.08, "M": 6.92, "A": 6.0, "U": 6.8,
               "P": 6.0}}
```
